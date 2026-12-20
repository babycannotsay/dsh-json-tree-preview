/* source-editor — built-in JSON viewer feature, shipped as a bundled local plugin. */

export default {
    id: 'source-editor',
    title: { zh: '源码编辑', en: 'Source editor' },
    description: { zh: '在查看器中打开源码编辑器，可直接修改并保存 JSON 文件', en: 'Open a source editor in the viewer to edit and save the JSON file directly' },
    activate(core) {
      const h = core.h;
      const C = core.prefix;
      const { useState, useEffect, useRef } = core.React;
      let hostEditorPromise = null;

    function baseDirectory() {
      try {
        const raw = typeof document !== 'undefined' && document.baseURI ? document.baseURI : 'http://localhost/';
        const url = new URL(raw, 'http://localhost/');
        url.search = '';
        url.hash = '';
        if (!url.pathname.endsWith('/')) url.pathname = url.pathname.replace(/[^/]*$/, '');
        return url.href;
      } catch (error) {
        return 'http://localhost/';
      }
    }

    async function readFileText(scope, path) {
      if (typeof fetch !== 'function') return { ok: false, code: 'no-fetch', message: 'fetch unavailable' };
      const payload = { sessionId: scope.sessionId, path };
      if (scope.cwd) payload.cwd = scope.cwd;
      if (scope.repoRoot) payload.repoRoot = scope.repoRoot;
      let response;
      try {
        response = await fetch(new URL('sidebar/api/fs.read', baseDirectory()).href, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch (error) {
        return { ok: false, code: 'network', message: String((error && error.message) || error) };
      }
      const parsed = await response.json().catch(() => null);
      if (!response.ok || !parsed || parsed.ok !== true) {
        return {
          ok: false,
          code: (parsed && parsed.error && parsed.error.code) || ('http-' + response.status),
          message: (parsed && parsed.error && parsed.error.message) || ('HTTP ' + response.status),
        };
      }
      return { ok: true, value: parsed.value };
    }

    async function loadHostEditor(ctx) {
      if (hostEditorPromise) return hostEditorPromise;
      hostEditorPromise = (async () => {
        const g = typeof globalThis !== 'undefined' ? globalThis : {};
        const cachedEditor = g.__dshJsonTreeEditorExports__;
        if (cachedEditor && typeof cachedEditor.TextEditor === 'function') return cachedEditor.TextEditor;
        const registry = g.__dshChunks__ || (g.__dshChunks__ = {});
        if (typeof registry.editor !== 'function') {
          const url = new URL('sidebar/bundle/editor.js', baseDirectory()).href;
          await new Promise((resolve, reject) => {
            if (typeof document === 'undefined' || !document.head) {
              reject(new Error('no document available'));
              return;
            }
            const el = document.createElement('script');
            el.async = true;
            el.src = url;
            el.addEventListener('load', () => { el.remove(); resolve(); }, { once: true });
            el.addEventListener('error', () => { el.remove(); reject(new Error('failed to load editor chunk')); }, { once: true });
            document.head.append(el);
          });
        }
        const factory = registry.editor;
        if (typeof factory !== 'function') throw new Error('editor chunk not registered');
        let modules = ctx && ctx.modules;
        if (!modules && ctx && typeof ctx.get === 'function') {
          try { modules = ctx.get('modules'); } catch (error) { /* ignore */ }
        }
        if (!modules && g.__dshSidebarModuleSystem__) modules = g.__dshSidebarModuleSystem__;
        if (!modules || typeof modules.import !== 'function') throw new Error('module system unavailable');
        const specs = ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client', 'cordis', '@deepseek-ai/dsh-client-ui-slots/client', '@deepseek-ai/dsh-client-ui-primitives/client'];
        const table = new Map();
        await Promise.all(specs.map(async (spec) => {
          try { table.set(spec, await modules.import(spec)); } catch (error) { /* optional external */ }
        }));
        const externals = (spec) => {
          if (!table.has(spec)) throw new Error('missing host module: ' + spec);
          return table.get(spec);
        };
        const loaded = factory(externals);
        if (!loaded || typeof loaded.TextEditor !== 'function') throw new Error('editor chunk has no TextEditor');
        g.__dshJsonTreeEditorExports__ = loaded;
        return loaded.TextEditor;
      })();
      try {
        return await hostEditorPromise;
      } catch (error) {
        hostEditorPromise = null;
        throw error;
      }
    }

    /* Host editor adapter. The only supported integration is the host's
       existing chunk/module loader; it is feature-detected before the mode is
       offered and every failure degrades to a readable message in the pane. */
    function editorCapabilities() {
      const g = typeof globalThis !== 'undefined' ? globalThis : {};
      if (g.__dshJsonTreeEditorExports__ && typeof g.__dshJsonTreeEditorExports__.TextEditor === 'function') {
        return { ok: true, reason: '' };
      }
      if (typeof document === 'undefined' || !document.head || typeof document.createElement !== 'function') {
        return { ok: false, reason: 'no document available' };
      }
      const chunks = g.__dshChunks__;
      const modules = g.__dshSidebarModuleSystem__;
      const hasChunkFactory = !!(chunks && typeof chunks.editor === 'function');
      const hasModuleLoader = !!(modules && typeof modules.import === 'function');
      if (!hasChunkFactory && !hasModuleLoader) {
        return { ok: false, reason: 'host editor loader not exposed' };
      }
      return { ok: true, reason: '' };
    }

    /* The host editor owns its CodeMirror document and only lands on a line
       start. Read the live view from the editor DOM (the same root the host's
       own findFromDOM helper uses) so an exact JSON node offset can be
       selected and scrolled to, including columns on wrapped lines. This is
       feature-detected; an unknown host version falls back to the line
       landing the host already performed. */
    function findHostEditorView(host) {
      if (!host || typeof host.querySelector !== 'function') return null;
      const candidates = [host.querySelector('.cm-content'), host.querySelector('.cm-editor')];
      for (let i = 0; i < candidates.length; i++) {
        const el = candidates[i];
        if (!el) continue;
        const tile = el.cmTile;
        const view = tile && tile.root && tile.root.view;
        if (view && view.state && view.state.doc && typeof view.dispatch === 'function') return view;
        const contentView = el.cmView;
        const legacy = contentView && ((contentView.rootView && contentView.rootView.view) || contentView.view);
        if (legacy && legacy.state && legacy.state.doc && typeof legacy.dispatch === 'function') return legacy;
      }
      return null;
    }

    function refineEditorSelection(host, offset) {
      const view = findHostEditorView(host);
      if (!view) return false;
      const target = Math.max(0, Math.min(view.state.doc.length, Math.floor(offset)));
      try {
        view.dispatch({ selection: { anchor: target } });
        if (typeof view.focus === 'function') view.focus();
        if (typeof view.lineBlockAt === 'function' && view.scrollDOM) {
          const block = view.lineBlockAt(target);
          if (block && typeof block.top === 'number') {
            view.scrollDOM.scrollTop = Math.max(0, block.top - 8);
          }
        }
        return true;
      } catch (error) {
        return false;
      }
    }

    function SourceEditorPane(props) {
      const t = props.t;
      const ctx = props.ctx;
      const [state, setState] = useState({ status: 'loading' });
      const lastSaveState = useRef(null);
      const hostRef = useRef(null);
      useEffect(() => {
        let cancelled = false;
        const capabilities = editorCapabilities();
        if (!capabilities.ok) {
          setState({ status: 'unavailable', message: capabilities.reason });
          return () => { cancelled = true; };
        }
        setState({ status: 'loading' });
        loadHostEditor(ctx).then((Editor) => {
          if (!cancelled) setState({ status: 'ready', Editor });
        }).catch((error) => {
          if (!cancelled) setState({ status: 'error', message: String((error && error.message) || error) });
        });
        return () => { cancelled = true; };
      }, [ctx]);
      useEffect(() => () => {
        if (typeof props.onToolbarState === 'function') {
          try { props.onToolbarState(null); } catch (error) { /* ignore */ }
        }
      }, []);
      useEffect(() => {
        if (state.status !== 'ready' || typeof props.offset !== 'number' || !Number.isFinite(props.offset)) return undefined;
        const host = hostRef.current;
        if (!host) return undefined;
        const raf = typeof requestAnimationFrame === 'function'
          ? requestAnimationFrame
          : (fn) => setTimeout(fn, 16);
        const cancel = typeof cancelAnimationFrame === 'function'
          ? cancelAnimationFrame
          : (id) => clearTimeout(id);
        let cancelled = false;
        let frame = 0;
        const apply = () => {
          if (!cancelled) refineEditorSelection(host, props.offset);
        };
        apply();
        /* The host's own line landing scrolls inside two animation frames;
           re-apply after it so the exact position wins. */
        frame = raf(() => { frame = raf(() => { frame = raf(apply); }); });
        return () => {
          cancelled = true;
          cancel(frame);
        };
      }, [state.status, props.offset, props.path]);
      if (state.status === 'loading') {
        return h('div', { className: C + '-editor-state' }, h('div', null, t('loadingEditor')));
      }
      if (state.status === 'unavailable') {
        return h('div', { className: C + '-editor-state', role: 'status' },
          h('div', null, t('editorUnavailable')));
      }
      if (state.status === 'error') {
        return h('div', { className: C + '-editor-state' },
          h('div', { className: C + '-editor-state-title' }, t('editorFailed')),
          h('div', null, state.message));
      }
      const Editor = state.Editor;
      const editorProps = Object.assign({}, props, {
        viewerId: 'code',
        onToolbarState: (next) => {
          /* Forward the host toolbar state unchanged. The old code rewrote
             mode to "edit" to suppress the host's post-save reload; that is a
             private host workaround and is intentionally not done here. */
          if (typeof props.onToolbarState === 'function') props.onToolbarState(next);
          const saveState = next && next.saveState;
          const previous = lastSaveState.current;
          lastSaveState.current = saveState;
          if (saveState === 'saved' && previous !== 'saved' && typeof props.onSourceSaved === 'function') {
            readFileText(props.scope, props.path).then((result) => {
              if (result.ok && result.value && typeof result.value.content === 'string') {
                try { props.onSourceSaved(result.value.content, result.value.mtimeMs); } catch (error) { /* ignore */ }
              }
            }).catch(() => { /* ignore */ });
          }
        },
      });
      delete editorProps.t;
      return h('div', { className: C + '-source', ref: hostRef }, h(Editor, editorProps));
    }

      function featureCss(prefix) {
        return `
.${C}-source{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.${C}-editor-state{flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:16px;color:var(--jt-label-tertiary);font-size:12px;text-align:center}
.${C}-editor-state-title{color:var(--jt-state-error-primary)}
`;
      }

      core.styles.add(featureCss(C));

      const stopMode = core.modes.add({
        id: 'source',
        order: 30,
        label: (context) => context.t('viewSource'),
        title: (context) => context.t('viewSource'),
        icon: () => h('svg', { width: 12, height: 12, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
          h('path', {
            d: 'M5.5 3.5 1.8 8l3.7 4.5M10.5 3.5 14.2 8l-3.7 4.5M9.2 2.8 6.8 13.2',
            stroke: 'currentColor',
            strokeWidth: 1.35,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
          })),
        available: () => editorCapabilities().ok,
        onSelect: (context) => {
          if (typeof context.clearSourceLine === 'function') context.clearSourceLine();
        },
        render: (context) => h(SourceEditorPane, Object.assign({}, context.sidebarProps, {
          t: context.t,
          onSourceSaved: context.onSourceSaved,
          content: context.text,
          mtimeMs: context.mtimeMs,
          line: context.line,
          offset: context.offset,
          onLineConsumed: context.onLineConsumed,
        })),
      });
      return () => {
        try { stopMode(); } catch (error) { /* ignore */ }
      };
    },
};
