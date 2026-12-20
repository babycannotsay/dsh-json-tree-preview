import * as React from 'react';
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

const FILE_VIEWER_STATUS_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  justifyContent: 'center',
  gap: '8px',
  boxSizing: 'border-box',
  minHeight: '120px',
  padding: '16px',
  color: 'var(--dsw-alias-label-secondary, #666)',
  fontSize: '12px',
  lineHeight: 1.5,
};
const FILE_VIEWER_BUTTON_STYLE = {
  font: 'inherit',
  padding: '3px 10px',
  border: '1px solid var(--dsw-alias-border-l2, #ccc)',
  borderRadius: '6px',
  background: 'transparent',
  color: 'inherit',
  cursor: 'pointer',
};
const FS_PAGE_LOOP_LIMIT = 100000;

function fsBaseDirectory() {
  let base = '';
  try {
    base = typeof document !== 'undefined' && typeof document.baseURI === 'string' ? document.baseURI : '';
  } catch (error) {
    base = '';
  }
  try {
    const url = new URL(base || 'http://localhost/', 'http://localhost/');
    url.search = '';
    url.hash = '';
    if (!url.pathname.endsWith('/')) url.pathname += '/';
    return url.href;
  } catch (error) {
    return 'http://localhost/';
  }
}

/* Same route resolution as better-sidebar's hostRouteUrl: the page origin and
   any reverse-proxy directory prefix are preserved, query/hash are dropped. */
export function fsReadPageUrl() {
  return new URL('sidebar/api/fs.readPage', fsBaseDirectory()).href;
}

function pageScopePayload(scope, extra) {
  const source = scope && typeof scope === 'object' ? scope : {};
  const payload = { sessionId: source.sessionId };
  if (typeof source.cwd === 'string' && source.cwd) payload.cwd = source.cwd;
  if (typeof source.repoRoot === 'string' && source.repoRoot) payload.repoRoot = source.repoRoot;
  return Object.assign(payload, extra);
}

async function fetchReadPage(scope, path, offset, signal) {
  if (typeof fetch !== 'function') throw new Error('fetch unavailable');
  const response = await fetch(fsReadPageUrl(), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(pageScopePayload(scope, { path, offset })),
    signal,
  });
  const parsed = await response.json().catch(() => null);
  if (!response.ok || !parsed || parsed.ok !== true || parsed.value === undefined) {
    const info = parsed && parsed.error && typeof parsed.error === 'object' ? parsed.error : {};
    const error = new Error(info.message || 'HTTP ' + response.status);
    error.code = info.code || 'http-' + response.status;
    error.status = response.status;
    throw error;
  }
  return parsed.value;
}

/* Read a file larger than better-sidebar's 5 MiB editable cap. The host's
   fs.readPage trims every page to a newline boundary (or one whole line when
   a single line exceeds the page), so pages must be fetched sequentially
   until eof and then joined with no separator. */
export async function readAllPages(scope, path, signal, onProgress) {
  let offset = 0;
  let size = 0;
  let mtimeMs;
  let pages = 0;
  const chunks = [];
  for (;;) {
    if (signal && signal.aborted) {
      const error = new Error('Aborted');
      error.name = 'AbortError';
      throw error;
    }
    if (pages >= FS_PAGE_LOOP_LIMIT) throw new Error('fs.readPage exceeded the page limit');
    const page = await fetchReadPage(scope, path, offset, signal);
    pages += 1;
    if (!page || typeof page !== 'object' || typeof page.text !== 'string') {
      throw new Error('Invalid fs.readPage response');
    }
    chunks.push(page.text);
    if (typeof page.size === 'number' && Number.isFinite(page.size)) size = page.size;
    if (typeof page.mtimeMs === 'number' && Number.isFinite(page.mtimeMs)) mtimeMs = page.mtimeMs;
    const next = typeof page.nextOffset === 'number' && Number.isFinite(page.nextOffset) ? page.nextOffset : null;
    if (typeof onProgress === 'function') {
      const loaded = page.eof === true && next === null ? size : next === null ? offset + page.text.length : next;
      onProgress({ loaded, total: size, pages });
    }
    if (page.eof === true) break;
    if (next === null || next <= offset) throw new Error('fs.readPage did not advance the offset');
    offset = next;
  }
  const result = { text: chunks.join(''), size };
  if (mtimeMs !== undefined) result.mtimeMs = mtimeMs;
  return result;
}

/* Sidebar file viewer wrapper. Small files arrive as `content` through
   fetchStrategy 'fsRead'. Files over the host's editable threshold arrive as
   `largeFile` with no content; pull their pages and hand json-tree-kit the
   complete text so its path/format handling (JSON, JSONC, JSON5, JSONL) keeps
   working unchanged. */
export function DshSidebarJsonFileViewer(props) {
  const app = getApp();
  const needsPages = !!props.largeFile && typeof props.content !== 'string';
  const path = typeof props.path === 'string' ? props.path : '';
  const scope = props.scope && typeof props.scope === 'object' ? props.scope : {};
  const scopeRef = React.useRef(scope);
  scopeRef.current = scope;
  const scopeKey = [scope.sessionId || '', scope.cwd || '', scope.repoRoot || ''].join('\u0000');
  const [attempt, setAttempt] = React.useState(0);
  const requestKey = path + '\u0000' + scopeKey + '\u0000' + attempt;
  const expectedSize =
    typeof props.size === 'number'
      ? props.size
      : props.largeFile && typeof props.largeFile.size === 'number'
        ? props.largeFile.size
        : 0;
  const visible = props.visible !== false;
  const doneRef = React.useRef('');
  const [state, setState] = React.useState({ key: '', status: 'idle', loaded: 0, total: 0 });

  React.useEffect(() => {
    if (!needsPages || !visible) return undefined;
    if (doneRef.current === requestKey) return undefined;
    const controller = new AbortController();
    let active = true;
    setState({ key: requestKey, status: 'loading', loaded: 0, total: expectedSize });
    readAllPages(scopeRef.current, path, controller.signal, (progress) => {
      if (!active) return;
      setState((previous) =>
        previous.key === requestKey
          ? Object.assign({}, previous, { loaded: progress.loaded, total: progress.total || previous.total })
          : previous,
      );
    })
      .then((result) => {
        if (!active) return;
        doneRef.current = requestKey;
        setState({ key: requestKey, status: 'ready', loaded: result.size || 0, total: result.size || 0, result });
      })
      .catch((error) => {
        if (!active) return;
        setState({
          key: requestKey,
          status: 'error',
          loaded: 0,
          total: expectedSize,
          message: String((error && error.message) || error),
        });
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [needsPages, visible, requestKey, path, expectedSize]);

  if (!needsPages) return React.createElement(app.SidebarJsonViewer, props);

  if (doneRef.current === requestKey && state.key === requestKey && state.status === 'ready' && state.result) {
    const result = state.result;
    return React.createElement(app.SidebarJsonViewer, {
      ...props,
      content: undefined,
      text: result.text,
      mtimeMs: typeof props.mtimeMs === 'number' ? props.mtimeMs : result.mtimeMs,
      size: result.size || props.size,
    });
  }

  if (state.key === requestKey && state.status === 'error') {
    return React.createElement(
      'div',
      { 'data-json-tree-file-error': 'true', role: 'alert', style: FILE_VIEWER_STATUS_STYLE },
      React.createElement('div', null, 'Failed to load full document: ' + (state.message || 'Unknown error')),
      React.createElement(
        'button',
        {
          type: 'button',
          'data-json-tree-file-retry': 'true',
          style: FILE_VIEWER_BUTTON_STYLE,
          onClick: () => {
            doneRef.current = '';
            setAttempt((value) => value + 1);
          },
        },
        'Retry',
      ),
    );
  }

  const total = expectedSize || state.total || 0;
  const loaded = state.key === requestKey ? state.loaded : 0;
  const progress =
    total > 0
      ? ' ' + (Math.min(loaded, total) / 1048576).toFixed(1) + ' / ' + (total / 1048576).toFixed(1) + ' MB'
      : '';
  return React.createElement(
    'div',
    { 'data-json-tree-file-loading': 'true', role: 'status', style: FILE_VIEWER_STATUS_STYLE },
    'Loading full document…' + progress,
  );
}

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
                component: DshSidebarJsonFileViewer,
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
