/* query — bundled plugin: JSONPath-style structured query over the open document. */
import { evaluateJsonPath } from '../src/client/query-model.js';

const MESSAGES = {
  en: {
    qryLabel: 'Query',
    qryPlaceholder: 'JSONPath, e.g. $.items[?(@.price > 10)].name',
    qryTitle: 'JSONPath query',
    qryMatches: 'matches',
    qryNoMatch: 'No matches',
    qryError: 'Query error',
    qryTruncated: 'Only the first matches are shown',
    qryHint: 'Supports $.key, [*], [0:2], ..key, [?(...)], &&, || and !',
    qryClear: 'Clear query',
  },
  zh: {
    qryLabel: '查询',
    qryPlaceholder: 'JSONPath，例如 $.items[?(@.price > 10)].name',
    qryTitle: 'JSONPath 查询',
    qryMatches: '个匹配',
    qryNoMatch: '无匹配结果',
    qryError: '查询错误',
    qryTruncated: '仅显示前部分匹配',
    qryHint: '支持 $.key、[*]、[0:2]、..key、[?(@.x == 1)]、&&、||、!',
    qryClear: '清除查询',
  },
};

const DISPLAY_LIMIT = 200;

function previewValue(value) {
  let text;
  if (typeof value === 'string') text = JSON.stringify(value);
  else if (value === null) text = 'null';
  else if (typeof value === 'object') text = JSON.stringify(value);
  else text = String(value);
  return text.length > 80 ? text.slice(0, 77) + '…' : text;
}

export default {
  id: 'query',
  title: { zh: 'JSONPath 查询', en: 'JSONPath query' },
  description: { zh: '用 JSONPath 查询当前 JSON，列出匹配节点并点击定位', en: 'Query the current JSON with JSONPath, list matches and jump to them' },
  activate(core) {
    const h = core.h;
    const C = core.prefix;
    const React = core.React;
    const { useEffect, useMemo, useState } = React;

    const disposeLocale = core.locale.add(MESSAGES);
    const stopStyles = core.styles.add(`
.${C}-querybox{display:flex;align-items:center;gap:4px;flex:1 1 220px;min-width:160px;max-width:360px;height:24px;padding:0 6px 0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-base)}
.${C}-querybox:focus-within{border-color:var(--dsw-alias-brand-primary)}
.${C}-querybox input{flex:1 1 auto;min-width:0;border:0;outline:0;background:transparent;color:inherit;font:inherit;font-size:12px}
.${C}-querybox input::placeholder{color:var(--dsw-alias-state-idle-primary)}
.${C}-queryclear{flex:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;padding:0 2px;font-size:14px;line-height:1;border-radius:4px}
.${C}-queryclear:hover{color:var(--dsw-alias-label-primary)}
.${C}-querypanel{flex:none;max-height:220px;overflow:auto;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:4px 6px;font-size:11px}
.${C}-queryhead{position:sticky;top:-4px;display:flex;align-items:center;gap:6px;padding:3px 6px;margin:0 -2px 2px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:10.5px}
.${C}-queryrow{display:flex;align-items:baseline;gap:8px;width:100%;border:0;background:transparent;color:inherit;font:inherit;font-size:11px;padding:2px 6px;border-radius:4px;cursor:pointer;text-align:left}
.${C}-queryrow:hover{background:var(--dsw-alias-bg-layer-2)}
.${C}-querypath{flex:none;max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-brand-primary)}
.${C}-queryval{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
.${C}-querymsg{padding:4px 6px;color:var(--dsw-alias-label-secondary)}
.${C}-querymsg[data-error="true"]{color:var(--dsw-alias-state-error-primary)}
`);

    let envKey = null;
    const state = { query: '' };
    const listeners = new Set();
    const emit = () => {
      for (const listener of Array.from(listeners)) {
        try { listener(); } catch (error) { /* ignore listener errors */ }
      }
    };
    const store = {
      getQuery: () => state.query,
      setQuery(value) {
        if (state.query === value) return;
        state.query = value;
        emit();
        core.patchState({ query: value });
      },
      subscribe(listener) {
        listeners.add(listener);
        return () => { listeners.delete(listener); };
      },
      refresh() {
        const key = typeof core.getStorageKey() === 'string' ? core.getStorageKey() : '';
        if (key === envKey) return;
        envKey = key;
        const saved = core.getSavedState();
        const next = saved && typeof saved.query === 'string' ? saved.query : '';
        if (next !== state.query) {
          state.query = next;
          emit();
        }
      },
    };

    function useQuery() {
      const [query, setQuery] = useState(store.getQuery);
      useEffect(() => store.subscribe(() => setQuery(store.getQuery())), []);
      return query;
    }

    function QueryBox({ context }) {
      const query = useQuery();
      useEffect(() => store.refresh(), [context.storageKey]);
      return h('div', { className: C + '-querybox' },
        h('input', {
          type: 'text',
          'data-json-tree-query-input': 'true',
          value: query,
          spellCheck: false,
          placeholder: core.translate('qryPlaceholder'),
          'aria-label': core.translate('qryTitle'),
          onChange: (event) => store.setQuery(event.target.value),
          onKeyDown: (event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
              store.setQuery('');
            }
          },
        }),
        query
          ? h('button', {
            type: 'button',
            className: C + '-queryclear',
            title: core.translate('qryClear'),
            'aria-label': core.translate('qryClear'),
            onClick: () => store.setQuery(''),
          }, '×')
          : null);
    }

    function QueryPanel({ context }) {
      const query = useQuery();
      const tree = context.tree;
      const rootValue = tree && tree.nodes && tree.nodes[tree.rootId] ? tree.nodes[tree.rootId].value : undefined;
      const result = useMemo(() => {
        const expression = query.trim();
        if (!expression || !tree) return null;
        return evaluateJsonPath(rootValue, expression);
      }, [query, rootValue, tree]);
      if (!result) return null;
      if (!result.ok) {
        return h('div', { className: C + '-querypanel', 'data-json-tree-query': 'true' },
          h('div', { className: C + '-querymsg', 'data-error': 'true', role: 'alert' },
            core.translate('qryError') + ': ' + result.error));
      }
      const matches = result.matches;
      const shown = matches.slice(0, DISPLAY_LIMIT);
      const more = result.truncated || matches.length > DISPLAY_LIMIT;
      return h('div', { className: C + '-querypanel', 'data-json-tree-query': 'true' },
        h('div', { className: C + '-queryhead' },
          h('span', null, core.translate('qryTitle')),
          h('span', null, matches.length + ' ' + core.translate('qryMatches')),
          more ? h('span', null, core.translate('qryTruncated')) : null),
        matches.length === 0
          ? h('div', { className: C + '-querymsg', 'data-error': 'false' }, core.translate('qryNoMatch'))
          : shown.map((match) => h('button', {
            key: match.path,
            type: 'button',
            className: C + '-queryrow',
            'data-query-path': match.path,
            title: match.path,
            onClick: () => { core.selectPath(match.path); },
          },
            h('span', { className: C + '-querypath' }, match.path),
            h('span', { className: C + '-queryval' }, previewValue(match.value)))),
        h('div', { className: C + '-querymsg' }, core.translate('qryHint')));
    }

    const stopToolbar = core.toolbar.add({
      id: 'query-box',
      render: (context) => h(QueryBox, { key: context.storageKey || 'query', context }),
    });
    const stopPanel = core.panels.add({
      id: 'query-results',
      render: (context) => h(QueryPanel, { context }),
    });
    return () => {
      try { stopToolbar(); } catch (error) { /* ignore */ }
      try { stopPanel(); } catch (error) { /* ignore */ }
      try { stopStyles(); } catch (error) { /* ignore */ }
      try { disposeLocale(); } catch (error) { /* ignore */ }
    };
  },
};
