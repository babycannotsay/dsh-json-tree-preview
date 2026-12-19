import {
  createJsonTree,
  DEF_ID, NS, EXTENSIONS, EN, ZH, setLocaleService, resolveText,
} from 'json-tree-kit';
import dshSourceEditor from './dsh-source-editor.js';

const LOG_PREFIX = '[dsh-json-tree-preview]';

/* Optional host registrations fall back gracefully, but a swallowed failure
   would hide a broken host contract; surface it on the console. */
function reportHostError(stage, error) {
  try {
    if (typeof console !== 'undefined' && typeof console.warn === 'function') {
      console.warn(LOG_PREFIX + ' ' + stage + ':', error);
    }
  } catch (ignored) { /* reporting must never break host registration */ }
}

let appInstance = null;

function getApp() {
  if (!appInstance) {
    appInstance = createJsonTree({
      storageKeyPrefix: 'dsh-json-tree:',
      globalName: 'DshJsonTree',
      logPrefix: LOG_PREFIX,
      extraPlugins: [dshSourceEditor],
      excludePlugins: ['source-editor'],
    });
  }
  return appInstance;
}

/* DeepSeek Harness adapter: the viewer itself lives in the standalone
   json-tree-kit package; this module only wires it into the host locale,
   document preview, sidebar slot and betterSidebar services. */
export function createDshPlugin() {
  const app = getApp();
  const titleText = () => resolveText(null, 'title');

  return {
    inject: ['slots', 'locale'],
    apply(ctx) {
      /* No once-only guard here: an HMR reload disposes this generation's
         registrations and then runs apply() again, so a guard would leave the
         sidebar without a viewer. Every registration below is idempotent. */
      try {
        ctx.effect(() => ctx.locale.register(NS, 'en', EN));
        ctx.effect(() => ctx.locale.register(NS, 'zh', ZH));
      } catch (error) { reportHostError('locale registration failed', error); }
      try {
        setLocaleService(ctx.locale);
      } catch (error) { reportHostError('locale service setup failed', error); }

      const registerPreviews = (service) => {
        const disposers = [];
        try {
          const dispose = service.register({
            id: DEF_ID,
            extensions: EXTENSIONS,
            priority: 'extension',
            title: titleText,
            loading: 'bytes-complete',
          });
          if (typeof dispose === 'function') disposers.push(dispose);
        } catch (error) { reportHostError('document preview registration skipped', error); }
        try {
          const dispose = ctx.slots.inject('sidebar.right.tab.document', () => ctx.slots.register({
            name: 'sidebar.right.tab.document',
            key: DEF_ID,
            locale: NS,
          }, app.JsonTreeBody));
          if (typeof dispose === 'function') disposers.push(dispose);
        } catch (error) { reportHostError('sidebar slot registration skipped', error); }
        return () => {
          for (let i = disposers.length - 1; i >= 0; i--) {
            try { disposers[i](); } catch (error) { reportHostError('document preview disposer failed', error); }
          }
        };
      };

      const registerSidebar = (service) => {
        const disposers = [];
        try {
          const list = service.getFileViewers ? service.getFileViewers() : [];
          if (Array.isArray(list) && list.some((viewer) => viewer && viewer.id === DEF_ID)) {
            // File viewer already registered (e.g. HMR); still ensure the paste tab exists.
          } else if (typeof service.registerFileViewer === 'function') {
            try {
              const dispose = service.registerFileViewer({
                id: DEF_ID,
                title: titleText,
                exts: EXTENSIONS,
                priority: 50,
                fetchStrategy: 'fsRead',
                component: app.SidebarJsonViewer,
              });
              if (typeof dispose === 'function') disposers.push(dispose);
            } catch (error) {
              reportHostError('file viewer registration failed', error);
            }
          }
        } catch (error) { reportHostError('file viewer listing failed', error); }
        if (typeof service.registerTab === 'function') {
          try {
            const disposeTab = service.registerTab({
              id: DEF_ID + ':paste',
              title: () => resolveText(null, 'pasteTabTitle'),
              description: () => resolveText(null, 'pasteTabDesc'),
              order: 120,
              single: true,
              component: app.JsonPasteTab,
            });
            if (typeof disposeTab === 'function') disposers.push(disposeTab);
          } catch (error) {
            reportHostError('paste tab registration failed', error);
          }
        }
        return () => {
          for (let i = disposers.length - 1; i >= 0; i--) {
            try { disposers[i](); } catch (error) { reportHostError('sidebar disposer failed', error); }
          }
        };
      };

      /* Optional services are declared through Cordis dependency injection:
         each callback runs only while its service is available and is torn
         down (with every registration) when the service or plugin unloads. */
      if (typeof ctx.inject === 'function') {
        ctx.inject(['documentPreviews'], (scope) => {
          const service = (scope && scope.documentPreviews)
            || (scope && scope.get && scope.get('documentPreviews'));
          if (!service || typeof service.register !== 'function') return;
          scope.effect(() => registerPreviews(service));
        });
        ctx.inject(['betterSidebar'], (scope) => {
          const service = (scope && scope.betterSidebar)
            || (scope && scope.get && scope.get('betterSidebar'));
          if (!service || (typeof service.registerFileViewer !== 'function' && typeof service.registerTab !== 'function')) return;
          scope.effect(() => registerSidebar(service));
        });
      }
    },
  };
}
