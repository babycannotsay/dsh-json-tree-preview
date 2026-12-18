(function () {
/* The client module loader serves a bundle under the id of the Loader row that
   owns it. A row can outlive a rename (for example while the host still holds
   the previous generation), so the id this file registers is taken from the
   request URL when it names a single bundle; the package name is the fallback
   for the combo URL and for test harnesses without a document. Re-executing the
   bundle in one page (HMR) must not register the same id twice, hence the
   module-local guard; the function scope keeps re-declaration impossible. */
const moduleId = (() => {
  try {
    const src = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || '';
    const at = src.indexOf('/plugins/??');
    if (at === -1) return null;
    const rest = src.slice(at + '/plugins/??'.length);
    if (rest.indexOf(',') !== -1) return null;
    const cut = rest.indexOf('/client.js');
    if (cut <= 0) return null;
    return decodeURIComponent(rest.slice(0, cut));
  } catch (error) {
    return null;
  }
})() || 'dsh-json-tree-preview';

window.__ModuleLoader__.load({
    id: moduleId,
    factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useCallback, useEffect, useMemo, useRef, useState } = React;
    const useLayoutEffect = typeof React.useLayoutEffect === 'function' ? React.useLayoutEffect : useEffect;

    const DEF_ID = 'dsh-json-tree-preview/json';
    const NS = 'jsonTreePreview';
    const C = 'dsh-json-tree';
    const ROW_H = 20;
    const OVERSCAN = 30;
    const FALLBACK_ROWS = 60;
    const EXTENSIONS = ['json', 'jsonc', 'json5'];
    const VERSION = '1.7.3';

    /* ------------------------------------------------------------------ style */

    const CSS = `
.${C}{--jt-key:#e45649;--jt-str:#50a14f;--jt-num:#986801;--jt-bool:#0184bc;--jt-null:#a626a4;--jt-punct:#383a42;position:relative;display:flex;flex-direction:column;height:100%;min-height:0;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);container-type:inline-size;font-family:ui-monospace,"SFMono-Regular","Cascadia Mono",Consolas,"Liberation Mono",monospace}
body[data-ds-dark-theme] .${C}{--jt-key:#e06c75;--jt-str:#98c379;--jt-num:#d19a66;--jt-bool:#61afef;--jt-null:#c678dd;--jt-punct:#abb2bf}
    .${C}-root{display:flex;flex-direction:column;height:100%;min-height:0;flex:1 1 auto}
.${C}-root>.${C}{flex:1 1 auto;height:auto;min-height:0}
.${C}-modebar{flex:none;display:flex;align-items:center;gap:4px;padding:5px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.${C}-modebtn{appearance:none;border:1px solid transparent;border-radius:5px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:1;padding:4px 9px;cursor:pointer}
.${C}-modebtn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
.${C}-modebtn[data-active="true"]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-active)}
.${C}-source{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.${C}-editor-state{flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:16px;color:var(--dsw-alias-label-tertiary);font-size:12px;text-align:center}
.${C}-editor-state-title{color:var(--dsw-alias-state-error-primary)}
.${C}-toolbar{flex:none;display:flex;align-items:center;flex-wrap:wrap;gap:4px 6px;padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.${C}-btn{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border:1px solid transparent;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:1;cursor:pointer;white-space:nowrap}
.${C}-btn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.${C}-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}
.${C}-btn svg{display:block;flex:none}
.${C}-search{display:flex;align-items:center;gap:4px;flex:1 1 140px;min-width:120px;max-width:260px;height:24px;padding:0 6px 0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-base)}
.${C}-search:focus-within{border-color:var(--dsw-alias-brand-primary)}
.${C}-search input{flex:1 1 auto;min-width:0;border:0;outline:0;background:transparent;color:inherit;font:inherit;font-size:12px}
.${C}-search input::placeholder{color:var(--dsw-alias-state-idle-primary)}
.${C}-level{flex:none;height:24px;max-width:84px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;padding:0 4px;outline:none}
.${C}-level:focus-visible{border-color:var(--dsw-alias-brand-primary)}
.${C}-scope{flex:none;height:24px;max-width:76px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;padding:0 4px;outline:none}
.${C}-toggle{flex:none;height:20px;min-width:22px;padding:0 4px;border:1px solid transparent;border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10px;line-height:1;cursor:pointer}
.${C}-toggle:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
.${C}-toggle[data-active="true"]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-active);border-color:var(--dsw-alias-border-l1)}
.${C}-clear{flex:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;padding:0 2px;font-size:14px;line-height:1;border-radius:4px}
.${C}-clear:hover{color:var(--dsw-alias-label-primary)}
.${C}-stat{flex:none;margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:11px;white-space:nowrap;font-variant-numeric:tabular-nums}
.${C}-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:6px 0 32px;outline:none}
.${C}-row{position:relative;display:flex;align-items:baseline;gap:4px;padding-right:12px;font-size:12.5px;line-height:20px;white-space:pre;outline:none}
.${C}-row[data-branch="true"]{cursor:pointer}
.${C}-row[data-branch="true"]:hover{background:var(--dsw-alias-bg-layer-1)}
.${C}-row:focus-visible{box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary);border-radius:4px}
.${C}-row[data-match="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent)}
.${C}-row[data-active="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}
.${C}-row[data-selected="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent)}
.${C}-guides{position:absolute;top:0;bottom:0;pointer-events:none;background-image:repeating-linear-gradient(to right,var(--dsw-alias-border-l1) 0 1px,transparent 1px 14px);background-position:6px 0;opacity:.85}
.${C}-chev{flex:none;width:14px;height:14px;display:inline-flex;align-items:center;justify-content:center;align-self:center;color:var(--dsw-alias-state-idle-primary)}
.${C}-chev svg{transition:transform .12s ease}
.${C}-row[data-open="true"]>.${C}-chev svg{transform:rotate(90deg)}
.${C}-key{cursor:pointer}
.${C}-index{cursor:pointer}
.${C}-value{cursor:pointer}
.${C}-key{color:var(--jt-key)}
.${C}-index{color:var(--dsw-alias-state-idle-primary);font-variant-numeric:tabular-nums}
.${C}-punct{color:var(--jt-punct)}
.${C}-brace{color:var(--jt-punct);font-weight:500}
.${C}-colon{color:var(--jt-punct);margin-right:2px}
.${C}-count{display:inline-block;align-self:center;margin:0 4px;padding:0 5px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:15px;font-variant-numeric:tabular-nums;vertical-align:baseline}
.${C}-preview{color:var(--dsw-alias-label-secondary);opacity:.72;margin-left:4px}
.${C}-value{flex:0 1 auto;min-width:0;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
.${C}-fill{flex:1 1 auto;min-width:0}
.${C}-copyv{flex:none;align-self:flex-start;margin-top:1px;display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;margin-left:2px;padding:0;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;opacity:0;transition:opacity .12s ease,background-color .12s ease,color .12s ease}
.${C}-row:hover .${C}-copyv,.${C}-row:focus-within .${C}-copyv,.${C}-row[data-copied="true"] .${C}-copyv{opacity:1}
.${C}-copyv:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.${C}-copyv:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-1px}
.${C}-status{flex:none;display:flex;align-items:center;gap:8px;padding:4px 10px;font-size:11px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary)}
.${C}-status[data-error="true"]{color:var(--dsw-alias-state-error-primary)}
.${C}-reload{flex:none;height:20px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:5px;background:var(--dsw-alias-bg-base);color:inherit;font:inherit;font-size:11px;cursor:pointer}
.${C}-prim[data-kind="string"]{color:var(--jt-str)}
.${C}-prim[data-kind="number"]{color:var(--jt-num);font-variant-numeric:tabular-nums}
.${C}-prim[data-kind="boolean"]{color:var(--jt-bool)}
.${C}-prim[data-kind="null"]{color:var(--jt-null)}
.${C}-state{flex:1 1 auto;min-height:0;overflow:auto;padding:24px 18px;display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.${C}-state-title{font-size:13px;font-weight:600;color:var(--dsw-alias-state-error-primary)}
.${C}-state-msg{font-size:12px;color:var(--dsw-alias-label-primary);word-break:break-word}
.${C}-state-at{font-size:11px;color:var(--dsw-alias-label-secondary)}
.${C}-state-code{margin:0;padding:8px 10px;border-radius:8px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);font:inherit;font-size:11.5px;line-height:1.5;overflow:auto;max-width:100%;white-space:pre}
.${C}-state-hint{font-size:11.5px;color:var(--dsw-alias-label-secondary)}
.${C}-empty{padding:24px 18px;color:var(--dsw-alias-label-secondary);font-size:12px}
.${C}-crumbs{flex:none;display:flex;align-items:center;gap:8px;padding:5px 10px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);font-size:11px;min-height:26px}
.${C}-path{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
.${C}-path{display:flex;align-items:center;gap:2px}
.${C}-crumb{flex:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:18px;padding:0 4px;border-radius:4px;cursor:pointer;white-space:nowrap}
.${C}-crumb:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
.${C}-sep{flex:none;color:var(--dsw-alias-label-tertiary);opacity:.7}
.${C}-version{flex:none;color:var(--dsw-alias-label-tertiary);font-size:10px;opacity:.75}
.${C}-path[title=""]{color:var(--dsw-alias-label-secondary);opacity:.8}
.${C}-copy{flex:none;height:20px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:5px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer}
.${C}-copy:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2)}
.${C}-count{flex:none;padding:0 4px;color:var(--dsw-alias-label-secondary);font-size:11px;font-variant-numeric:tabular-nums}
.${C}-results{flex:none;max-height:180px;overflow:auto;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:4px 6px}
.${C}-results-head{position:sticky;top:-4px;display:flex;align-items:center;gap:6px;padding:3px 6px;margin:0 -2px 2px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:10.5px}
.${C}-result{display:flex;align-items:baseline;gap:8px;width:100%;border:0;background:transparent;color:inherit;font:inherit;font-size:11px;padding:2px 6px;border-radius:4px;cursor:pointer;text-align:left}
.${C}-result:hover{background:var(--dsw-alias-bg-layer-2)}
.${C}-result[data-active="true"]{background:var(--dsw-alias-interactive-bg-active)}
.${C}-result-path{flex:none;max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-brand-primary)}
.${C}-result-val{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
.${C}-btn[data-active="true"]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-active)}
.${C}-table-panel{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.${C}-table-head{flex:none;display:flex;align-items:center;gap:8px;padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);min-width:0}
.${C}-table-path{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:11px}
.${C}-table-meta{flex:none;color:var(--dsw-alias-label-tertiary);font-size:10.5px;font-variant-numeric:tabular-nums;white-space:nowrap}
.${C}-table-wrap{flex:1 1 auto;min-height:0;overflow:auto}
.${C}-table{border-collapse:separate;border-spacing:0;width:max-content;min-width:100%;font-size:12px}
.${C}-th{position:sticky;top:0;z-index:2;background:var(--dsw-alias-bg-layer-1);border-bottom:1px solid var(--dsw-alias-border-l1);padding:0;white-space:nowrap}
.${C}-th-idx{position:sticky;left:0;z-index:3;width:44px;min-width:44px;color:var(--dsw-alias-label-tertiary);font-size:10px;font-weight:500;text-align:center;padding:6px 4px}
.${C}-th-btn{display:flex;align-items:center;gap:4px;width:100%;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;font-weight:600;padding:6px 10px;cursor:pointer;text-align:left;white-space:nowrap}
.${C}-th-btn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
.${C}-sort{color:var(--dsw-alias-brand-primary);font-size:9px}
.${C}-tr:hover .${C}-td{background:var(--dsw-alias-bg-layer-1)}
.${C}-td{padding:5px 10px;border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 55%,transparent);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle}
.${C}-td-idx{position:sticky;left:0;z-index:1;width:44px;min-width:44px;padding:2px 4px;background:var(--dsw-alias-bg-base);text-align:center}
.${C}-tr:hover .${C}-td-idx{background:var(--dsw-alias-bg-layer-1)}
.${C}-row-btn{display:inline-flex;align-items:center;justify-content:center;min-width:32px;height:20px;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:10.5px;font-variant-numeric:tabular-nums;cursor:pointer;padding:0 4px}
.${C}-row-btn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
.${C}-row-btn[data-copied="true"]{color:var(--dsw-alias-state-success-primary)}
.${C}-td .${C}-prim{display:inline-block;max-width:100%;overflow:hidden;text-overflow:ellipsis;vertical-align:bottom}
.${C}-table-container{color:var(--dsw-alias-label-secondary);font-size:11px}
.${C}-table-cell{display:flex;align-items:center;gap:5px;width:100%;min-width:0;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;text-align:left;cursor:pointer}
.${C}-table-cell:hover{color:var(--dsw-alias-label-primary)}
.${C}-table-cell-kind{flex:none;color:var(--dsw-alias-brand-primary);font-weight:600}
.${C}-table-cell-count{flex:none;color:var(--dsw-alias-label-secondary)}
.${C}-table-cell-preview{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.72}
.${C}-table-detail{position:absolute;inset:0;z-index:6;display:flex;justify-content:flex-end;background:color-mix(in srgb,var(--dsw-alias-bg-base) 35%,transparent)}
.${C}-detail-panel{display:flex;flex-direction:column;width:min(520px,94%);height:100%;min-height:0;background:var(--dsw-alias-bg-base);border-left:1px solid var(--dsw-alias-border-l1);box-shadow:-8px 0 24px rgba(0,0,0,.16)}
.${C}-detail-head{flex:none;display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);min-width:0}
.${C}-detail-title{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px;font-size:12px;font-weight:600}
.${C}-detail-path{font-weight:400;font-size:10.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${C}-detail-actions{flex:none;display:flex;align-items:center;gap:4px}
.${C}-detail-json{flex:1 1 auto;min-height:0;margin:0;padding:12px 14px;overflow:auto;font-family:inherit;font-size:12px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:2}
.${C}-table-empty{color:var(--dsw-alias-label-tertiary)}
.${C}-table-foot{flex:none;display:flex;align-items:center;gap:8px;padding:5px 10px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);font-size:11px;color:var(--dsw-alias-label-secondary)}
@container (max-width:340px){.${C}-stat{display:none}.${C}-btn-label{display:none}.${C}-count{display:none}}
    `;

    /* ---------------------------------------------------------------- locale */

    const EN = {
      title: 'JSON tree',
      expandAll: 'Expand all',
      collapseAll: 'Collapse all',
      filter: 'Filter keys and values',
      noMatch: 'No matching nodes',
      nodes: 'nodes',
      empty: 'Empty document',
      invalid: 'Invalid JSON',
      line: 'Line',
      column: 'Column',
      hint: 'Use the viewer menu above to switch to Code and read the raw text.',
      copy: 'Copy path',
      copied: 'Copied',
      copyValue: 'Copy value',
      pick: 'Click a key to see its path',
      editValue: 'Edit value',
      addChild: 'Add child',
      deleteNode: 'Delete',
      saved: 'Saved',
      saving: 'Saving…',
      invalidValue: 'Invalid JSON value',
      duplicateKey: 'Key already exists',
      saveFailed: 'Save failed',
      conflict: 'File changed on disk — reload to edit',
      reload: 'Reload',
      confirmDelete: 'Delete this node?',
      viewTree: 'Tree',
      viewSource: 'Source',
      expandTo: 'Expand to',
      levelUnit: 'level',
      scope: 'Search',
      scopeAll: 'All',
      scopeKeys: 'Keys',
      scopeValues: 'Values',
      scopePath: 'Paths',
      matchCase: 'Match case',
      useRegex: 'Regex',
      regexInvalid: 'Invalid regular expression',
      results: 'matches',
      locateSource: 'Locate in source',
      loadingEditor: 'Loading editor…',
      editorFailed: 'Editor failed to load',
      viewTable: 'Table',
      tableBack: 'Back to tree',
      tableRows: 'rows',
      tableCols: 'columns',
      tableMore: 'Show more',
      copyRow: 'Copy row',
      tableFields: 'fields',
      tableItems: 'items',
      tableCellDetails: 'Cell details',
      copyJson: 'Copy JSON',
      locateTree: 'Locate in tree',
      close: 'Close',
    };
    const ZH = {
      title: 'JSON 树',
      expandAll: '全部展开',
      collapseAll: '全部折叠',
      filter: '筛选键和值',
      noMatch: '没有匹配的节点',
      nodes: '个节点',
      empty: '空文档',
      invalid: 'JSON 解析失败',
      line: '行',
      column: '列',
      hint: '可在上方视图菜单切换为「代码」查看原文。',
      copy: '复制路径',
      copied: '已复制',
      copyValue: '复制值',
      pick: '点击键名查看路径',
      editValue: '编辑值',
      addChild: '添加子项',
      deleteNode: '删除',
      saved: '已保存',
      saving: '保存中…',
      invalidValue: 'JSON 值无效',
      duplicateKey: '键名已存在',
      saveFailed: '保存失败',
      conflict: '文件已被其他程序修改，请重新加载',
      reload: '重新加载',
      confirmDelete: '确认删除该节点？',
      viewTree: '树形',
      viewSource: '源码编辑',
      expandTo: '展开到',
      levelUnit: '层',
      scope: '搜索',
      scopeAll: '全部',
      scopeKeys: '键',
      scopeValues: '值',
      scopePath: '路径',
      matchCase: '区分大小写',
      useRegex: '正则',
      regexInvalid: '正则表达式无效',
      results: '条匹配',
      locateSource: '定位源码',
      loadingEditor: '正在加载编辑器…',
      editorFailed: '编辑器加载失败',
      viewTable: '表格',
      tableBack: '返回树形',
      tableRows: '行',
      tableCols: '列',
      tableMore: '显示更多',
      copyRow: '复制此行',
      tableFields: '个字段',
      tableItems: '项',
      tableCellDetails: '单元格详情',
      copyJson: '复制 JSON',
      locateTree: '在树形中定位',
      close: '关闭',
    };

    /* --------------------------------------------------------------- decoding */

    function decodeContent(content) {
      if (!content) return null;
      if (content.kind === 'text') return content.text;
      if (content.kind === 'bytes') {
        try {
          return new TextDecoder('utf-8').decode(content.data);
        } catch (error) {
          return null;
        }
      }
      return null;
    }

    function stripJsonc(text) {
      let out = '';
      let inString = false;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (inString) {
          out += ch;
          if (ch === '\\') { out += text[++i] ?? ''; continue; }
          if (ch === '"') inString = false;
          continue;
        }
        if (ch === '"') { inString = true; out += ch; continue; }
        if (ch === '/' && text[i + 1] === '/') {
          while (i < text.length && text[i] !== '\n') i++;
          out += '\n';
          continue;
        }
        if (ch === '/' && text[i + 1] === '*') {
          i += 2;
          while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i++;
          i += 1;
          continue;
        }
        out += ch;
      }
      let cleaned = '';
      inString = false;
      for (let i = 0; i < out.length; i++) {
        const ch = out[i];
        if (inString) {
          cleaned += ch;
          if (ch === '\\') { cleaned += out[++i] ?? ''; continue; }
          if (ch === '"') inString = false;
          continue;
        }
        if (ch === '"') { inString = true; cleaned += ch; continue; }
        if (ch === ',') {
          let k = i + 1;
          while (k < out.length && /\s/.test(out[k])) k++;
          if (out[k] === '}' || out[k] === ']') continue;
        }
        cleaned += ch;
      }
      return cleaned;
    }

    function locate(text, position) {
      let line = 1;
      let column = 1;
      const stop = Math.min(position, text.length);
      for (let i = 0; i < stop; i++) {
        if (text[i] === '\n') { line++; column = 1; } else column++;
      }
      return { line, column };
    }

    /* Best-effort source offset map (root path '' -> '$', children use the
       same path grammar as nodePath). Strict JSON plus JSONC comments/trailing
       commas are supported; on anything unexpected the map is just incomplete. */
    function buildSourceMap(text) {
      const map = new Map();
      let i = 0;
      const len = text.length;
      const isSpace = (ch) => ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === '\f' || ch === '\v';
      const ws = () => {
        while (i < len) {
          const ch = text[i];
          if (isSpace(ch)) { i++; continue; }
          if (ch === '/' && text[i + 1] === '/') {
            i += 2;
            while (i < len && text[i] !== '\n') i++;
            continue;
          }
          if (ch === '/' && text[i + 1] === '*') {
            i += 2;
            while (i < len && !(text[i] === '*' && text[i + 1] === '/')) i++;
            i += 2;
            continue;
          }
          break;
        }
      };
      const fail = () => { throw new Error('source scan'); };
      const str = () => {
        if (text[i] !== '"') fail();
        i++;
        while (i < len) {
          const ch = text[i];
          if (ch === '\\') { i += 2; continue; }
          if (ch === '"') { i++; return; }
          i++;
        }
        fail();
      };
      const value = (path, at) => {
        ws();
        if (i >= len) fail();
        map.set(path === '' ? '$' : path, at == null ? i : at);
        const ch = text[i];
        if (ch === '{') {
          i++;
          ws();
          if (text[i] === '}') { i++; return; }
          for (;;) {
            ws();
            const keyStart = i;
            str();
            let key;
            try { key = JSON.parse(text.slice(keyStart, i)); } catch (error) { fail(); }
            ws();
            if (text[i] !== ':') fail();
            i++;
            const keyText = String(key);
            const next = /^[A-Za-z_$][\w$]*$/.test(keyText)
              ? (path ? path + '.' + keyText : keyText)
              : path + '[' + JSON.stringify(keyText) + ']';
            value(next, keyStart);
            ws();
            if (text[i] === ',') {
              i++;
              ws();
              if (text[i] === '}') { i++; return; }
              continue;
            }
            if (text[i] === '}') { i++; return; }
            fail();
          }
        } else if (ch === '[') {
          i++;
          ws();
          if (text[i] === ']') { i++; return; }
          let index = 0;
          for (;;) {
            value(path + '[' + index + ']');
            index++;
            ws();
            if (text[i] === ',') {
              i++;
              ws();
              if (text[i] === ']') { i++; return; }
              continue;
            }
            if (text[i] === ']') { i++; return; }
            fail();
          }
        } else if (ch === '"') {
          str();
        } else {
          const start = i;
          while (i < len && !isSpace(text[i]) && text[i] !== ',' && text[i] !== ']' && text[i] !== '}') i++;
          if (i === start) fail();
        }
      };
      try {
        value('');
      } catch (error) {
        /* keep whatever offsets were collected before the failure */
      }
      return map;
    }

    /* V8 no longer reports an offset for every syntax error, so scan for one. */
    function findErrorIndex(text) {
      let i = 0;
      const fail = () => { throw { index: i }; };
      const ws = () => { while (i < text.length && ' \t\n\r'.indexOf(text[i]) >= 0) i++; };
      const str = () => {
        i++;
        while (i < text.length) {
          const ch = text[i];
          if (ch === '\\') { i += 2; continue; }
          if (ch === '"') { i++; return; }
          if (ch === '\n') fail();
          i++;
        }
        fail();
      };
      const num = () => {
        if (text[i] === '-') i++;
        while (i < text.length && text[i] >= '0' && text[i] <= '9') i++;
        if (text[i] === '.') { i++; while (i < text.length && text[i] >= '0' && text[i] <= '9') i++; }
        if (text[i] === 'e' || text[i] === 'E') { i++; if (text[i] === '+' || text[i] === '-') i++; while (i < text.length && text[i] >= '0' && text[i] <= '9') i++; }
      };
      const object = () => {
        i++; ws();
        if (text[i] === '}') { i++; return; }
        for (;;) {
          ws();
          if (text[i] !== '"') fail();
          str(); ws();
          if (text[i] !== ':') fail();
          i++; value(); ws();
          if (text[i] === ',') { i++; continue; }
          if (text[i] === '}') { i++; return; }
          fail();
        }
      };
      const array = () => {
        i++; ws();
        if (text[i] === ']') { i++; return; }
        for (;;) {
          value(); ws();
          if (text[i] === ',') { i++; continue; }
          if (text[i] === ']') { i++; return; }
          fail();
        }
      };
      const value = () => {
        ws();
        if (i >= text.length) fail();
        const ch = text[i];
        if (ch === '{') return object();
        if (ch === '[') return array();
        if (ch === '"') return str();
        if (ch === '-' || (ch >= '0' && ch <= '9')) return num();
        if (text.startsWith('true', i)) { i += 4; return; }
        if (text.startsWith('false', i)) { i += 5; return; }
        if (text.startsWith('null', i)) { i += 4; return; }
        fail();
      };
      try {
        value();
        ws();
        if (i < text.length) fail();
        return -1;
      } catch (failure) {
        return typeof failure.index === 'number' ? failure.index : -1;
      }
    }

    function parseDocument(text, tolerant) {
      const attempt = (source) => {
        try {
          return { ok: true, value: JSON.parse(source) };
        } catch (error) {
          return { ok: false, error };
        }
      };
      let result = attempt(text);
      if (!result.ok && tolerant) {
        const stripped = stripJsonc(text);
        if (stripped !== text) result = attempt(stripped);
      }
      if (result.ok) return result;
      const raw = String((result.error && result.error.message) || result.error);
      const named = /position (\d+)/.exec(raw);
      const position = named ? Number(named[1]) : findErrorIndex(text);
      const at = position >= 0 ? locate(text, position) : null;
      const message = raw
        .replace(/,\s*"[\s\S]*is not valid JSON"?\s*$/i, '')
        .replace(/\s*in JSON at position \d+.*$/i, '')
        .replace(/^JSON\.parse:\s*/, '')
        .replace(/\s+/g, ' ')
        .trim();
      return { ok: false, message, at, position };
    }

    /* ------------------------------------------------------------------ tree */

    function isContainer(node) {
      return node.kind === 'object' || node.kind === 'array';
    }

    function isObjectArray(tree, node) {
      if (!tree || !node || node.kind !== 'array') return false;
      const ids = node.childIds;
      if (!ids || ids.length === 0) return false;
      for (let i = 0; i < ids.length; i++) {
        const child = tree.nodes[ids[i]];
        if (!child || child.kind !== 'object') return false;
      }
      return true;
    }

    function buildTableInfo(tree, arrayNode) {
      const columns = [];
      const seen = new Set();
      const rows = [];
      const ids = arrayNode.childIds || [];
      for (let i = 0; i < ids.length; i++) {
        const child = tree.nodes[ids[i]];
        const cells = new Map();
        const keys = child.childIds || [];
        for (let j = 0; j < keys.length; j++) {
          const field = tree.nodes[keys[j]];
          const key = String(field.key);
          if (!seen.has(key)) {
            seen.add(key);
            columns.push(key);
          }
          cells.set(key, field);
        }
        rows.push({ index: i, id: child.id, value: child.value, cells });
      }
      return { columns, rows };
    }

    function tableCellText(node) {
      if (!node) return '';
      if (isContainer(node)) {
        try {
          const compact = JSON.stringify(node.value);
          return compact == null ? String(node.value) : compact;
        } catch (error) {
          return '';
        }
      }
      return primitiveText(node);
    }

    function tableCellTitle(node) {
      if (!node) return '';
      if (isContainer(node)) {
        try {
          const pretty = JSON.stringify(node.value, null, 2);
          return pretty == null ? String(node.value) : pretty;
        } catch (error) {
          return '';
        }
      }
      return node.kind === 'string' ? node.value : primitiveText(node);
    }

    function shortPrimitive(value) {
      if (value === null) return 'null';
      if (Array.isArray(value)) return '[… ' + value.length + ']';
      if (typeof value === 'object') return '{… ' + Object.keys(value).length + '}';
      if (typeof value === 'string') {
        return JSON.stringify(value.length > 16 ? value.slice(0, 16) + '…' : value);
      }
      return String(value);
    }

    function containerPreview(value, kind) {
      const parts = [];
      if (kind === 'array') {
        for (let i = 0; i < value.length && parts.length < 4; i++) parts.push(shortPrimitive(value[i]));
        if (value.length > 4) parts.push('…');
      } else {
        const keys = Object.keys(value);
        for (let i = 0; i < keys.length && parts.length < 3; i++) {
          parts.push(keys[i] + ': ' + shortPrimitive(value[keys[i]]));
        }
        if (keys.length > 3) parts.push('…');
      }
      return parts.join(', ');
    }

    function buildTree(rootValue) {
      const nodes = [];
      const visit = (key, value, depth, parentId, inArray) => {
        const id = nodes.length;
        const kind = value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;
        const node = {
          id, key, depth, parentId, inArray, kind, value,
          childIds: null, childCount: 0, preview: '',
        };
        nodes.push(node);
        if (kind === 'array' || kind === 'object') {
          const childIds = [];
          if (kind === 'array') {
            for (let i = 0; i < value.length; i++) childIds.push(visit(i, value[i], depth + 1, id, true));
          } else {
            const keys = Object.keys(value);
            for (let i = 0; i < keys.length; i++) {
              childIds.push(visit(keys[i], value[keys[i]], depth + 1, id, false));
            }
          }
          node.childIds = childIds;
          node.childCount = childIds.length;
          node.preview = containerPreview(value, kind);
        }
        return id;
      };
      const rootId = visit('', rootValue, 0, -1, false);
      return { nodes, rootId };
    }

    function computeRows(tree, expanded, openSet) {
      const rows = [];
      const walk = (id) => {
        const node = tree.nodes[id];
        rows.push(node);
        if (!isContainer(node)) return;
        const open = openSet ? openSet.has(id) : expanded.has(id);
        if (!open) return;
        const children = node.childIds;
        for (let i = 0; i < children.length; i++) walk(children[i]);
        if (children.length > 0) {
          const parent = node.parentId >= 0 ? tree.nodes[node.parentId] : null;
          const comma = !!parent && parent.childIds[parent.childIds.length - 1] !== node.id;
          rows.push({ id: 'close:' + node.id, isClose: true, closeOf: node, depth: node.depth, comma });
        }
      };
      walk(tree.rootId);
      return rows;
    }

    function defaultExpanded(tree) {
      if (!tree) return new Set();
      const next = new Set([tree.rootId]);
      if (tree.nodes.length <= 400) {
        for (let i = 0; i < tree.nodes.length; i++) {
          const node = tree.nodes[i];
          if (node.depth <= 1 && isContainer(node)) next.add(node.id);
        }
      }
      return next;
    }

    function primitiveText(node) {
      if (node.kind === 'string') return JSON.stringify(node.value);
      if (node.kind === 'null') return 'null';
      return String(node.value);
    }

    /* ----------------------------------------------------------------- glyphs */

    function chevron() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M4.5 2.5 8 6l-3.5 3.5',
          stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round',
        }));
    }

    function expandGlyph() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M2 4.5 6 8l4-3.5',
          stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round',
        }));
    }

    function collapseGlyph() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M2 7.5 6 4l4 3.5',
          stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round',
        }));
    }

    function tableGlyph() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 1.5, y: 2, width: 9, height: 8, rx: 1, stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', { d: 'M1.5 4.7h9M4.6 4.7v5.3', stroke: 'currentColor', strokeWidth: 1.2 }));
    }

    /* ------------------------------------------------------------------- rows */

    const STORE_PREFIX = 'dsh-json-tree:';
    const TREE_STATE = new Map();

    function readTreeState(key) {
      try {
        return TREE_STATE.get(key) || null;
      } catch (error) {
        return null;
      }
    }

    function writeTreeState(key, patch) {
      if (!key) return;
      const previous = TREE_STATE.get(key) || {};
      TREE_STATE.set(key, Object.assign({}, previous, patch));
      while (TREE_STATE.size > 64) {
        const first = TREE_STATE.keys().next().value;
        TREE_STATE.delete(first);
      }
    }

    function nodePath(tree, node) {
      const chain = [];
      let current = node;
      while (current && current.parentId >= 0) {
        chain.push(current);
        current = tree.nodes[current.parentId];
      }
      chain.reverse();
      let out = '';
      for (let i = 0; i < chain.length; i++) {
        const item = chain[i];
        if (item.inArray) {
          out += '[' + item.key + ']';
        } else {
          const key = String(item.key);
          if (/^[A-Za-z_$][\w$]*$/.test(key)) out += (out ? '.' : '') + key;
          else out += '[' + JSON.stringify(key) + ']';
        }
      }
      return out || '$';
    }

    function findNodeByPath(tree, path) {
      if (!tree || typeof path !== 'string' || !path) return -1;
      if (path === '$') return tree.rootId;
      for (let i = 0; i < tree.nodes.length; i++) {
        if (nodePath(tree, tree.nodes[i]) === path) return i;
      }
      return -1;
    }

    function readStored(key) {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return null;
        const raw = window.localStorage.getItem(key);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return null;
        return new Set(parsed.filter((id) => typeof id === 'number'));
      } catch (error) {
        return null;
      }
    }

    function writeStored(key, openIds) {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return;
        if (openIds.size > 5000) {
          window.localStorage.removeItem(key);
          return;
        }
        window.localStorage.setItem(key, JSON.stringify(Array.from(openIds)));
      } catch (error) { /* a full or blocked store must not break the viewer */ }
    }

    function copyText(text) {
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text);
          return true;
        }
      } catch (error) { /* fall through to the legacy path */ }
      try {
        if (typeof document === 'undefined' || !document.body) return false;
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', 'readonly');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        return ok;
      } catch (error) {
        return false;
      }
    }

    function copyGlyph() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
        h('rect', {
          x: 4.2, y: 4.2, width: 6, height: 6, rx: 1.2,
          stroke: 'currentColor', strokeWidth: 1.2,
        }),
        h('path', {
          d: 'M7.8 4.2V3.4A1.4 1.4 0 0 0 6.4 2H3.4A1.4 1.4 0 0 0 2 3.4v3A1.4 1.4 0 0 0 3.4 7.8h.8',
          stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round',
        }));
    }

    /* --------------------------------------------------------------- editing */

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

    function checkGlyph() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M2.5 6.4 5 8.9 9.5 3.4',
          stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
        }));
    }

    const Row = React.memo(function JsonTreeRow({
      node, open, matched, activeMatch, selected, onToggle, onSelect, copyLabel, comma,
    }) {
      const branch = isContainer(node);
      const expandable = branch && node.childCount > 0;
      const guides = node.depth > 0
        ? h('span', {
          className: C + '-guides',
          style: { left: '10px', width: node.depth * 14 + 'px' },
        })
        : null;
      const marker = h('span', { className: C + '-chev', 'aria-hidden': true }, expandable ? chevron() : null);
      const select = (event) => {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        const target = event && event.currentTarget;
        const rowEl = target && typeof target.closest === 'function' ? target.closest('[data-rid]') : null;
        if (rowEl && typeof rowEl.focus === 'function') rowEl.focus();
        if (typeof onSelect === 'function') onSelect(node.id);
      };
      const [valueCopied, setValueCopied] = useState(false);
      const copyValue = (event) => {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        const payload = branch
          ? JSON.stringify(node.value, null, 2)
          : (node.kind === 'string' ? node.value : String(node.value));
        if (!copyText(payload)) return;
        setValueCopied(true);
        setTimeout(() => setValueCopied(false), 1200);
      };
      const copyButton = h('button', {
        type: 'button',
        className: C + '-copyv',
        title: copyLabel,
        'aria-label': copyLabel,
        tabIndex: -1,
        onClick: copyValue,
      }, valueCopied ? checkGlyph() : copyGlyph());
      let label;
      if (node.parentId < 0) {
        label = null;
      } else if (node.inArray) {
        label = [
          h('span', { key: 'k', className: C + '-index', onClick: select }, String(node.key)),
          h('span', { key: 'c', className: C + '-colon' }, ':'),
        ];
      } else {
        label = [
          h('span', { key: 'k', className: C + '-key', onClick: select }, JSON.stringify(node.key)),
          h('span', { key: 'c', className: C + '-colon' }, ':'),
        ];
      }
      let body;
      const commaSpan = comma
        ? h('span', { key: 'm', className: C + '-punct' }, ',')
        : null;
      if (branch) {
        const bracket = node.kind === 'array' ? ['[', ']'] : ['{', '}'];
        if (!expandable) {
          body = [
            h('span', { key: 'b', className: C + '-punct ' + C + '-brace' }, bracket[0]),
            h('span', { key: 'e', className: C + '-punct ' + C + '-brace' }, bracket[1]),
            commaSpan,
          ];
        } else if (open) {
          body = [h('span', { key: 'b', className: C + '-punct ' + C + '-brace' }, bracket[0])];
        } else {
          body = [
            h('span', { key: 'b', className: C + '-punct ' + C + '-brace' }, bracket[0]),
            h('span', { key: 'd', className: C + '-punct' }, '…'),
            h('span', { key: 'e', className: C + '-punct ' + C + '-brace' }, bracket[1]),
            commaSpan,
            h('span', { key: 'n', className: C + '-count' }, String(node.childCount)),
            node.childCount > 0
              ? h('span', { key: 'p', className: C + '-preview' }, node.preview)
              : null,
          ];
        }
      } else {
        body = [
          h('span', {
            key: 'v',
            className: C + '-prim',
            'data-kind': node.kind,
            title: node.kind === 'string' ? node.value : undefined,
          }, primitiveText(node)),
          commaSpan,
        ];
      }
      return h('div', {
        className: C + '-row',
        'data-depth': node.depth,
        'data-branch': expandable ? 'true' : 'false',
        'data-open': expandable && open ? 'true' : 'false',
        'data-match': matched ? 'true' : 'false',
        'data-active': activeMatch ? 'true' : 'false',
        'data-selected': selected ? 'true' : 'false',
        'data-copied': valueCopied ? 'true' : 'false',
        'data-rid': node.id,
        role: 'treeitem',
        'aria-level': node.depth + 1,
        'aria-expanded': expandable ? (open ? 'true' : 'false') : undefined,
        tabIndex: selected ? 0 : -1,
        style: { paddingLeft: 10 + node.depth * 14 + 'px' },
        onFocus: () => { if (typeof onSelect === 'function') onSelect(node.id); },
        onClick: (event) => {
          const target = event && event.currentTarget;
          if (target && typeof target.focus === 'function') target.focus();
          if (expandable) { if (typeof onToggle === 'function') onToggle(node.id); }
          else if (typeof onSelect === 'function') onSelect(node.id);
        },
      }, guides, marker, label, h('span', { className: C + '-value', onClick: select }, body), copyButton, h('span', { className: C + '-fill' }));
    });

    const CloseRow = React.memo(function JsonTreeClose({ node }) {
      const guides = node.depth > 0
        ? h('span', {
          className: C + '-guides',
          style: { left: '10px', width: node.depth * 14 + 'px' },
        })
        : null;
      const bracket = (node.closeOf.kind === 'array' ? ']' : '}') + (node.comma ? ',' : '');
      return h('div', {
        className: C + '-row',
        'data-depth': node.depth,
        'data-branch': 'false',
        'data-close': 'true',
        'data-rid': node.id,
        'aria-hidden': 'true',
        role: 'presentation',
        style: { paddingLeft: 10 + node.depth * 14 + 18 + 'px' },
      }, guides, h('span', { className: C + '-punct ' + C + '-brace' }, bracket));
    });

    /* ------------------------------------------------------------------ table */

    function tableHeadButton(label, sortKey, sort, onToggle) {
      const active = sort.key === sortKey;
      const arrow = active ? (sort.dir === 1 ? '▲' : '▼') : '';
      return h('th', {
        key: sortKey,
        className: C + '-th',
        scope: 'col',
        'aria-sort': active ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none',
      }, h('button', {
        type: 'button',
        className: C + '-th-btn',
        title: label,
        onClick: () => onToggle(sortKey),
      }, label, arrow ? h('span', { className: C + '-sort' }, arrow) : null));
    }

    function tableSortValue(node) {
      if (!node) return { missing: true, type: 0, value: '' };
      if (node.kind === 'number') return { missing: false, type: 1, value: node.value };
      if (node.kind === 'boolean') return { missing: false, type: 2, value: node.value ? 1 : 0 };
      if (node.kind === 'null') return { missing: false, type: 3, value: '' };
      if (isContainer(node)) {
        const count = node.kind === 'array' ? node.value.length : Object.keys(node.value).length;
        return { missing: false, type: node.kind === 'array' ? 5 : 6, value: count };
      }
      return { missing: false, type: 4, value: tableCellText(node).toLowerCase() };
    }

    function compareTableRows(a, b, sortKey) {
      const av = tableSortValue(a.cells.get(sortKey));
      const bv = tableSortValue(b.cells.get(sortKey));
      if (av.missing && bv.missing) return 0;
      if (av.missing) return 1;
      if (bv.missing) return -1;
      if (av.type !== bv.type) return av.type - bv.type;
      if (av.type === 4) return String(av.value).localeCompare(String(bv.value), undefined, { numeric: true, sensitivity: 'base' });
      if (av.value < bv.value) return -1;
      if (av.value > bv.value) return 1;
      return 0;
    }

    function highlightJson(pretty) {
      const out = [];
      const re = /("(?:\\.|[^"\\])*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false)\b|\b(null)\b|([{}\[\],:])/g;
      let last = 0;
      let match;
      let index = 0;
      while ((match = re.exec(pretty))) {
        if (match.index > last) out.push(pretty.slice(last, match.index));
        if (match[1] != null) {
          if (match[2]) {
            out.push(h('span', { key: index++, className: C + '-key' }, match[1]));
            out.push(h('span', { key: index++, className: C + '-punct' }, match[2]));
          } else {
            out.push(h('span', { key: index++, className: C + '-prim', 'data-kind': 'string' }, match[1]));
          }
        } else if (match[3] != null) {
          out.push(h('span', { key: index++, className: C + '-prim', 'data-kind': 'number' }, match[3]));
        } else if (match[4] != null) {
          out.push(h('span', { key: index++, className: C + '-prim', 'data-kind': 'boolean' }, match[4]));
        } else if (match[5] != null) {
          out.push(h('span', { key: index++, className: C + '-prim', 'data-kind': 'null' }, match[5]));
        } else {
          out.push(h('span', { key: index++, className: C + '-punct' }, match[6]));
        }
        last = re.lastIndex;
      }
      if (last < pretty.length) out.push(pretty.slice(last));
      return out;
    }

    function TableView(props) {
      const { tree, node, t, onBack, onReveal } = props;
      const info = useMemo(() => buildTableInfo(tree, node), [tree, node]);
      const [sort, setSort] = useState({ key: null, dir: 1 });
      const [limit, setLimit] = useState(200);
      const [copiedRow, setCopiedRow] = useState(-1);
      const [detail, setDetail] = useState(null);
      const [copiedDetail, setCopiedDetail] = useState(false);
      useEffect(() => {
        setSort({ key: null, dir: 1 });
        setLimit(200);
        setCopiedRow(-1);
        setDetail(null);
      }, [node.id]);
      useEffect(() => {
        if (!detail) return undefined;
        const onKey = (event) => {
          if (event && event.key === 'Escape') setDetail(null);
        };
        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
          window.addEventListener('keydown', onKey);
          return () => window.removeEventListener('keydown', onKey);
        }
        return undefined;
      }, [detail]);
      useEffect(() => {
        if (copiedRow < 0) return undefined;
        const timer = setTimeout(() => setCopiedRow(-1), 1200);
        return () => clearTimeout(timer);
      }, [copiedRow]);
      useEffect(() => {
        if (!copiedDetail) return undefined;
        const timer = setTimeout(() => setCopiedDetail(false), 1400);
        return () => clearTimeout(timer);
      }, [copiedDetail]);
      const toggleSort = (key) => {
        setSort((previous) => {
          if (previous.key !== key) return { key, dir: 1 };
          if (previous.dir === 1) return { key, dir: -1 };
          return { key: null, dir: 1 };
        });
      };
      const sortedRows = useMemo(() => {
        if (!sort.key) return info.rows;
        const list = info.rows.slice();
        list.sort((a, b) => {
          const result = compareTableRows(a, b, sort.key);
          if (result !== 0) return result * sort.dir;
          return a.index - b.index;
        });
        return list;
      }, [info, sort]);
      const visible = sortedRows.slice(0, limit);
      const path = nodePath(tree, node);
      const head = h('div', { className: C + '-table-head' },
        h('button', {
          type: 'button',
          className: C + '-btn',
          onClick: onBack,
        }, '← ' + t('tableBack')),
        h('span', { className: C + '-table-path', title: path }, path),
        h('span', { className: C + '-table-meta' },
          info.rows.length + ' ' + t('tableRows') + ' · ' + info.columns.length + ' ' + t('tableCols')));
      const headRow = h('tr', null, [
        h('th', { key: '#', className: C + '-th ' + C + '-th-idx', scope: 'col' }, '#'),
        ...info.columns.map((column) => tableHeadButton(column, column, sort, toggleSort)),
      ]);
      const bodyRows = visible.map((row) => h('tr', {
        key: row.id,
        className: C + '-tr',
        'data-row': 'true',
      }, [
        h('td', { key: '#', className: C + '-td ' + C + '-td-idx' },
          h('button', {
            type: 'button',
            className: C + '-row-btn',
            title: t('copyRow'),
            'data-copied': copiedRow === row.id ? 'true' : 'false',
            onClick: () => {
              if (copyText(JSON.stringify(row.value, null, 2))) setCopiedRow(row.id);
            },
          }, copiedRow === row.id ? '✓' : String(row.index))),
        ...info.columns.map((column) => {
          const cell = row.cells.get(column);
          if (!cell) {
            return h('td', { key: column, className: C + '-td' },
              h('span', { className: C + '-table-empty' }, '—'));
          }
          const container = isContainer(cell);
          if (container) {
            const count = cell.kind === 'array' ? cell.value.length : Object.keys(cell.value).length;
            const preview = containerPreview(cell.value, cell.kind);
            return h('td', {
              key: column,
              className: C + '-td',
            }, h('button', {
              type: 'button',
              className: C + '-table-cell',
              title: t('tableCellDetails') + ' · ' + tableCellTitle(cell),
              'data-cell-container': cell.kind,
              onClick: (event) => {
                if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
                setCopiedDetail(false);
                setDetail({ node: cell, column, rowId: row.id });
              },
            },
              h('span', { className: C + '-table-cell-kind' }, cell.kind === 'array' ? '[…]' : '{…}'),
              h('span', { className: C + '-table-cell-count' }, count + ' ' + t(cell.kind === 'array' ? 'tableItems' : 'tableFields')),
              preview ? h('span', { className: C + '-table-cell-preview' }, preview) : null));
          }
          return h('td', {
            key: column,
            className: C + '-td',
            title: tableCellTitle(cell),
          }, h('span', {
            className: C + '-prim' + (container ? ' ' + C + '-table-container' : ''),
            'data-kind': cell.kind,
          }, tableCellText(cell)));
        }),
      ]));
      const table = h('div', { className: C + '-table-wrap' },
        h('table', { className: C + '-table' },
          h('thead', null, headRow),
          h('tbody', null, bodyRows)));
      const foot = h('div', { className: C + '-table-foot' },
        h('span', null, visible.length + ' / ' + info.rows.length + ' ' + t('tableRows')),
        sortedRows.length > visible.length
          ? h('button', {
            type: 'button',
            className: C + '-btn',
            onClick: () => setLimit((value) => value + 200),
          }, t('tableMore'))
          : null);
      const detailPath = detail ? nodePath(tree, detail.node) : '';
      const detailPretty = detail ? JSON.stringify(detail.node.value, null, 2) : '';
      const detailView = detail ? h('div', {
        className: C + '-table-detail',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': t('tableCellDetails'),
        'data-table-detail': 'true',
        onClick: () => setDetail(null),
      }, h('div', {
        className: C + '-detail-panel',
        onClick: (event) => {
          if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        },
      },
        h('div', { className: C + '-detail-head' },
          h('div', { className: C + '-detail-title' },
            h('span', null, t('tableCellDetails') + ' · ' + detail.column),
            h('span', { className: C + '-detail-path', title: detailPath }, detailPath)),
          h('div', { className: C + '-detail-actions' },
            h('button', {
              type: 'button',
              className: C + '-copy',
              title: t('copyJson'),
              'data-detail-copy': 'true',
              onClick: () => { if (copyText(detailPretty)) setCopiedDetail(true); },
            }, copiedDetail ? t('copied') : t('copyJson')),
            onReveal ? h('button', {
              type: 'button',
              className: C + '-copy',
              title: t('locateTree'),
              'data-detail-reveal': 'true',
              onClick: () => {
                const id = detail.node.id;
                setDetail(null);
                onReveal(id);
              },
            }, t('locateTree')) : null,
            h('button', {
              type: 'button',
              className: C + '-copy',
              title: t('close'),
              'aria-label': t('close'),
              'data-detail-close': 'true',
              onClick: () => setDetail(null),
            }, '×'))),
        h('pre', { className: C + '-detail-json' }, highlightJson(detailPretty)))) : null;
      return h('div', { className: C + '-table-panel', 'data-table': 'true' },
        head, table, foot, detailView);
    }

    /* ------------------------------------------------------------------- body */

    function JsonTreeBody(props) {
      const { resourceAddress, content, scrollportRef } = props;
      const direct = props.text;
      const rawT = props.t;
      const t = useCallback((key) => {
        if (typeof rawT === 'function') {
          const value = rawT(key);
          if (typeof value === 'string' && value !== key) return value;
        }
        return EN[key] || key;
      }, [rawT]);

      const sourceText = useMemo(
        () => (typeof direct === 'string' ? direct : decodeContent(content)),
        [direct, content],
      );
      const text = sourceText;
      const size = content && content.kind === 'bytes'
        ? content.data.byteLength
        : (typeof props.size === 'number' ? props.size : null);
      const tolerant = /\.(jsonc|json5)(?:[?#]|$)/i.test(typeof resourceAddress === 'string' ? resourceAddress : '')
        || /\.(jsonc|json5)$/i.test(typeof props.path === 'string' ? props.path : '');
      const parsed = useMemo(() => (text == null ? null : parseDocument(text, tolerant)), [text, tolerant]);
      const tree = useMemo(() => (parsed && parsed.ok ? buildTree(parsed.value) : null), [parsed]);

      const storageKey = STORE_PREFIX + (typeof props.path === 'string' && props.path
        ? props.path
        : (typeof resourceAddress === 'string' ? resourceAddress : 'untitled'));
      const savedState = readTreeState(storageKey);
      const [expanded, setExpanded] = useState(() => defaultExpanded(tree));
      const [query, setQuery] = useState(() => (savedState && typeof savedState.query === 'string' ? savedState.query : ''));
      const [scope, setScope] = useState(() => (savedState && (savedState.scope === 'keys' || savedState.scope === 'values' || savedState.scope === 'path') ? savedState.scope : 'all'));
      const [caseSensitive, setCaseSensitive] = useState(() => !!(savedState && savedState.caseSensitive));
      const [useRegex, setUseRegex] = useState(() => !!(savedState && savedState.useRegex));
      const [selected, setSelected] = useState(-1);
      const [activeMatch, setActiveMatch] = useState(() => (savedState && typeof savedState.activeMatch === 'number' && savedState.activeMatch >= 0 ? savedState.activeMatch : 0));
      const [forcedOpen, setForcedOpen] = useState(() => new Set(
        savedState && Array.isArray(savedState.forcedOpen) ? savedState.forcedOpen.filter((id) => typeof id === 'number') : [],
      ));
      const [closedOpen, setClosedOpen] = useState(() => new Set(
        savedState && Array.isArray(savedState.closedOpen) ? savedState.closedOpen.filter((id) => typeof id === 'number') : [],
      ));
      const [tableOpen, setTableOpen] = useState(false);
      const [tableId, setTableId] = useState(-1);
      const [copied, setCopied] = useState(false);
      const [range, setRange] = useState({ start: 0, end: FALLBACK_ROWS });
      const [heightsTick, setHeightsTick] = useState(0);
      const scrollEl = useRef(null);
      const rowsRef = useRef([]);
      const offsetsRef = useRef([0]);
      const heightsRef = useRef(new Map());
      const roRef = useRef(null);
      const frameRef = useRef(0);
      const searchRef = useRef(null);
      const restoreScrollRef = useRef(null);
      const focusSelectedRef = useRef(false);
      const pendingRevealRef = useRef(null);
      const sourceMapRef = useRef({ text: null, map: null });
      const stateKeyRef = useRef(storageKey);
      const filterOpenRef = useRef(null);
      const effectiveOpenRef = useRef(null);
      useEffect(() => {
        setExpanded(readStored(storageKey) || defaultExpanded(tree));
        const state = readTreeState(storageKey);
        const restored = tree && state && state.selectedPath ? findNodeByPath(tree, state.selectedPath) : -1;
        setSelected(restored);
        setQuery(state && typeof state.query === 'string' ? state.query : '');
        setScope(state && (state.scope === 'keys' || state.scope === 'values' || state.scope === 'path') ? state.scope : 'all');
        setCaseSensitive(!!(state && state.caseSensitive));
        setUseRegex(!!(state && state.useRegex));
        setActiveMatch(state && typeof state.activeMatch === 'number' && state.activeMatch >= 0 ? state.activeMatch : 0);
        setForcedOpen(new Set(state && Array.isArray(state.forcedOpen) ? state.forcedOpen.filter((id) => typeof id === 'number') : []));
        setClosedOpen(new Set(state && Array.isArray(state.closedOpen) ? state.closedOpen.filter((id) => typeof id === 'number') : []));
        lastNeedleRef.current = state && typeof state.query === 'string' ? state.query.trim() : '';
        heightsRef.current = new Map();
        setHeightsTick((current) => current + 1);
        restoreScrollRef.current = state && typeof state.scrollTop === 'number' ? state.scrollTop : 0;
      }, [tree, storageKey]);

      useEffect(() => {
        if (stateKeyRef.current !== storageKey) {
          stateKeyRef.current = storageKey;
          return;
        }
        writeTreeState(storageKey, {
          query,
          scope,
          caseSensitive,
          useRegex,
          activeMatch,
          forcedOpen: Array.from(forcedOpen),
          closedOpen: Array.from(closedOpen),
        });
      }, [query, scope, caseSensitive, useRegex, activeMatch, forcedOpen, closedOpen, storageKey]);

      useEffect(() => {
        if (!tree || selected < 0 || !tree.nodes[selected]) return;
        writeTreeState(storageKey, { selectedPath: nodePath(tree, tree.nodes[selected]) });
      }, [selected, tree, storageKey]);

      const pendingWrite = useRef(null);
      useEffect(() => {
        if (!tree) return undefined;
        pendingWrite.current = { key: storageKey, ids: expanded };
        const timer = setTimeout(() => {
          if (pendingWrite.current) {
            writeStored(pendingWrite.current.key, pendingWrite.current.ids);
            pendingWrite.current = null;
          }
        }, 250);
        return () => clearTimeout(timer);
      }, [tree, expanded, storageKey]);

      useEffect(() => () => {
        if (pendingWrite.current) {
          writeStored(pendingWrite.current.key, pendingWrite.current.ids);
          pendingWrite.current = null;
        }
      }, []);

      useEffect(() => () => {
        if (scrollEl.current) {
          writeTreeState(storageKey, { scrollTop: scrollEl.current.scrollTop });
        }
      }, [storageKey]);

      useEffect(() => {
        if (!copied) return undefined;
        const timer = setTimeout(() => setCopied(false), 1400);
        return () => clearTimeout(timer);
      }, [copied]);

      const toggle = useCallback((id) => {
        if (filterOpenRef.current) {
          const wasOpen = !!(effectiveOpenRef.current && effectiveOpenRef.current.has(id));
          if (wasOpen) {
            setClosedOpen((previous) => {
              if (previous.has(id)) return previous;
              const next = new Set(previous);
              next.add(id);
              return next;
            });
            setForcedOpen((previous) => {
              if (!previous.has(id)) return previous;
              const next = new Set(previous);
              next.delete(id);
              return next;
            });
          } else {
            setClosedOpen((previous) => {
              if (!previous.has(id)) return previous;
              const next = new Set(previous);
              next.delete(id);
              return next;
            });
            setForcedOpen((previous) => {
              if (previous.has(id)) return previous;
              const next = new Set(previous);
              next.add(id);
              return next;
            });
          }
          return;
        }
        setExpanded((previous) => {
          const next = new Set(previous);
          if (next.has(id)) next.delete(id); else next.add(id);
          return next;
        });
      }, []);

      const expandAll = useCallback(() => {
        if (!tree) return;
        const next = new Set();
        for (let i = 0; i < tree.nodes.length; i++) {
          if (isContainer(tree.nodes[i])) next.add(tree.nodes[i].id);
        }
        if (filterOpenRef.current) {
          setForcedOpen(next);
          setClosedOpen(new Set());
          return;
        }
        setExpanded(next);
      }, [tree]);

      const collapseAll = useCallback(() => {
        if (tree && filterOpenRef.current) {
          const next = new Set();
          for (let i = 0; i < tree.nodes.length; i++) {
            if (isContainer(tree.nodes[i])) next.add(tree.nodes[i].id);
          }
          setForcedOpen(new Set());
          setClosedOpen(next);
          return;
        }
        setExpanded(new Set());
      }, [tree]);

      const expandToLevel = useCallback((level) => {
        if (!tree) return;
        const next = new Set();
        for (let i = 0; i < tree.nodes.length; i++) {
          const node = tree.nodes[i];
          if (isContainer(node) && node.depth < level) next.add(node.id);
        }
        if (filterOpenRef.current) {
          const closed = new Set();
          for (let i = 0; i < tree.nodes.length; i++) {
            const node = tree.nodes[i];
            if (isContainer(node) && node.depth >= level) closed.add(node.id);
          }
          setForcedOpen(next);
          setClosedOpen(closed);
          return;
        }
        setExpanded(next);
      }, [tree]);

      const needle = query.trim();
      const search = useMemo(() => {
        if (!tree || !needle) return { set: null, error: false };
        let re = null;
        if (useRegex) {
          try {
            re = new RegExp(needle, caseSensitive ? '' : 'i');
          } catch (error) {
            return { set: new Set(), error: true };
          }
        }
        const lowerNeedle = caseSensitive ? needle : needle.toLowerCase();
        const test = (value) => {
          if (re) {
            re.lastIndex = 0;
            return re.test(value);
          }
          return (caseSensitive ? value : value.toLowerCase()).indexOf(lowerNeedle) >= 0;
        };
        const found = new Set();
        for (let i = 0; i < tree.nodes.length; i++) {
          const node = tree.nodes[i];
          if (node.parentId < 0) continue;
          const keyText = String(node.key);
          const valueText = isContainer(node) ? null : String(node.value);
          let hit = false;
          if (scope === 'keys') hit = test(keyText);
          else if (scope === 'values') hit = valueText !== null ? test(valueText) : false;
          else if (scope === 'path') hit = test(nodePath(tree, node));
          else hit = test(keyText) || (valueText !== null && test(valueText));
          if (hit) found.add(node.id);
        }
        return { set: found, error: false };
      }, [tree, needle, scope, caseSensitive, useRegex]);
      const matches = search.set;
      const searchError = search.error;

      const matchIds = useMemo(() => {
        if (!tree || !matches) return [];
        const ids = [];
        for (let i = 0; i < tree.nodes.length; i++) {
          if (matches.has(tree.nodes[i].id)) ids.push(tree.nodes[i].id);
        }
        return ids;
      }, [tree, matches]);

      const lastNeedleRef = useRef(needle);
      useEffect(() => {
        if (lastNeedleRef.current !== needle) {
          lastNeedleRef.current = needle;
          setActiveMatch(0);
          setForcedOpen(new Set());
          setClosedOpen(new Set());
        }
      }, [needle]);

      const filterOpen = useMemo(() => {
        if (!tree || !matches) return null;
        const open = new Set();
        matches.forEach((id) => {
          let parent = tree.nodes[id].parentId;
          while (parent >= 0 && !open.has(parent)) {
            open.add(parent);
            parent = tree.nodes[parent].parentId;
          }
        });
        return open;
      }, [tree, matches]);
      filterOpenRef.current = filterOpen;

      const effectiveOpen = useMemo(() => {
        if (!filterOpen) return null;
        if (forcedOpen.size === 0 && closedOpen.size === 0) return filterOpen;
        const next = new Set(filterOpen);
        forcedOpen.forEach((id) => next.add(id));
        closedOpen.forEach((id) => next.delete(id));
        return next;
      }, [filterOpen, forcedOpen, closedOpen]);
      effectiveOpenRef.current = effectiveOpen;

      const rows = useMemo(
        () => (tree ? computeRows(tree, expanded, effectiveOpen) : []),
        [tree, expanded, effectiveOpen],
      );

      const offsets = useMemo(() => {
        const list = [0];
        let total = 0;
        const heights = heightsRef.current;
        for (let i = 0; i < rows.length; i++) {
          total += heights.get(rows[i].id) || ROW_H;
          list.push(total);
        }
        return list;
      }, [rows, heightsTick]);

      offsetsRef.current = offsets;

      const noMatch = matches !== null && matches.size === 0;

      const computeRange = useCallback(() => {
        const el = scrollEl.current;
        const list = rowsRef.current;
        const total = list.length;
        if (total === 0) {
          setRange((previous) => (previous.start === 0 && previous.end === 0 ? previous : { start: 0, end: 0 }));
          return;
        }
        const offs = offsetsRef.current;
        const height = el && el.clientHeight ? el.clientHeight : FALLBACK_ROWS * ROW_H;
        const top = el ? el.scrollTop : 0;
        const findIndex = (y) => {
          let lo = 0;
          let hi = total - 1;
          while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (offs[mid + 1] <= y) lo = mid + 1;
            else hi = mid;
          }
          return lo;
        };
        const first = findIndex(top);
        const last = findIndex(top + height);
        const start = Math.max(0, first - OVERSCAN);
        const end = Math.min(total, last + 1 + OVERSCAN);
        setRange((previous) => (previous.start === start && previous.end === end ? previous : { start, end }));
      }, []);

      rowsRef.current = rows;

      const rememberScroll = useCallback(() => {
        if (scrollEl.current) {
          writeTreeState(storageKey, { scrollTop: scrollEl.current.scrollTop });
        }
      }, [storageKey]);

      const centerRenderedRow = useCallback((id) => {
        const el = scrollEl.current;
        if (!el || typeof el.querySelector !== 'function') return false;
        const rowEl = el.querySelector('[data-rid="' + id + '"]');
        if (!rowEl || typeof rowEl.getBoundingClientRect !== 'function'
          || typeof el.getBoundingClientRect !== 'function') {
          return !!rowEl;
        }
        const viewRect = el.getBoundingClientRect();
        const rect = rowEl.getBoundingClientRect();
        const delta = rect.top - viewRect.top - (el.clientHeight - rect.height) / 2;
        if (Math.abs(delta) > 2) {
          el.scrollTop = Math.max(0, el.scrollTop + delta);
          computeRange();
        }
        return true;
      }, [computeRange]);

      const scrollToRowId = useCallback((id) => {
        const index = rowsRef.current.findIndex((row) => row.id === id);
        if (index < 0) return false;
        const el = scrollEl.current;
        if (el) {
          const offs = offsetsRef.current;
          const height = el.clientHeight || FALLBACK_ROWS * ROW_H;
          const rowTop = offs[index] != null ? offs[index] : index * ROW_H;
          el.scrollTop = Math.max(0, rowTop - height / 2);
          computeRange();
        }
        return true;
      }, [computeRange]);

      const selectRow = useCallback((id, focus) => {
        if (id == null || id < 0) return;
        if (focus) focusSelectedRef.current = true;
        setSelected(id);
        scrollToRowId(id);
      }, [scrollToRowId]);

      const revealNode = useCallback((id, focus, openSelf) => {
        if (!tree || !tree.nodes[id]) return;
        const target = tree.nodes[id];
        if (!filterOpen) {
          setExpanded((previous) => {
            const next = new Set(previous);
            let current = tree.nodes[id];
            while (current && current.parentId >= 0) {
              next.add(current.parentId);
              current = tree.nodes[current.parentId];
            }
            if (openSelf && target && isContainer(target) && target.childCount > 0) next.add(id);
            return next;
          });
        } else {
          setClosedOpen((previous) => {
            if (previous.size === 0) return previous;
            const next = new Set(previous);
            let changed = false;
            let current = tree.nodes[id];
            while (current && current.parentId >= 0) {
              if (next.delete(current.parentId)) changed = true;
              current = tree.nodes[current.parentId];
            }
            if (openSelf && target && isContainer(target) && target.childCount > 0 && next.delete(id)) changed = true;
            return changed ? next : previous;
          });
          if (openSelf && target && isContainer(target) && target.childCount > 0) {
            setForcedOpen((previous) => {
              if (previous.has(id)) return previous;
              const next = new Set(previous);
              next.add(id);
              return next;
            });
          }
        }
        const matchIndex = matchIds.indexOf(id);
        if (matchIndex >= 0) setActiveMatch(matchIndex);
        if (focus) focusSelectedRef.current = true;
        setSelected(id);
        pendingRevealRef.current = id;
        scrollToRowId(id);
      }, [tree, filterOpen, matchIds, scrollToRowId]);

      useEffect(() => {
        const id = pendingRevealRef.current;
        if (id == null) return;
        if (!rows.some((row) => row.id === id)) return;
        if (centerRenderedRow(id)) {
          pendingRevealRef.current = null;
        } else {
          scrollToRowId(id);
        }
      }, [rows, range.start, range.end, centerRenderedRow, scrollToRowId]);

      useEffect(() => {
        if (restoreScrollRef.current == null) return undefined;
        const top = restoreScrollRef.current;
        const timer = setTimeout(() => {
          restoreScrollRef.current = null;
          const el = scrollEl.current;
          if (el) {
            el.scrollTop = top;
            computeRange();
          }
        }, 0);
        return () => clearTimeout(timer);
      }, [tree, storageKey, computeRange]);

      useEffect(() => {
        if (!focusSelectedRef.current || selected < 0) return;
        const el = scrollEl.current;
        if (!el || typeof el.querySelector !== 'function') return;
        const row = el.querySelector('[data-rid="' + selected + '"]');
        if (row && typeof row.focus === 'function') {
          focusSelectedRef.current = false;
          row.focus();
        }
      }, [selected, rows, range.start, range.end]);

      const onTreeKeyDown = useCallback((event) => {
        if (!tree || !event || event.defaultPrevented) return;
        const target = event.target;
        const tag = target && typeof target.tagName === 'string' ? target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || (target && target.isContentEditable)) return;
        if (target && typeof target.closest === 'function' && target.closest('button')) return;
        const visible = rowsRef.current.filter((row) => !row.isClose);
        if (visible.length === 0) return;
        const index = visible.findIndex((row) => row.id === selected);
        const openOf = (id) => (effectiveOpen ? effectiveOpen.has(id) : expanded.has(id));
        const current = selected >= 0 && tree.nodes[selected] ? tree.nodes[selected] : null;
        const key = event.key;
        if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
          event.preventDefault();
          let next;
          if (key === 'Home') next = 0;
          else if (key === 'End') next = visible.length - 1;
          else if (key === 'ArrowDown') next = index < 0 ? 0 : Math.min(visible.length - 1, index + 1);
          else next = index < 0 ? visible.length - 1 : Math.max(0, index - 1);
          selectRow(visible[next].id, true);
          return;
        }
        if (!current) return;
        if (key === 'ArrowRight') {
          if (!isContainer(current) || current.childCount === 0) return;
          event.preventDefault();
          if (!openOf(current.id)) {
            toggle(current.id);
          } else {
            const child = current.childIds[0];
            if (child != null) selectRow(child, true);
          }
        } else if (key === 'ArrowLeft') {
          event.preventDefault();
          if (isContainer(current) && current.childCount > 0 && openOf(current.id)) {
            toggle(current.id);
          } else if (current.parentId >= 0) {
            selectRow(current.parentId, true);
          }
        } else if (key === 'Enter' || key === ' ') {
          if (isContainer(current) && current.childCount > 0) {
            event.preventDefault();
            const id = current.id;
            toggle(id);
          }
        }
      }, [tree, selected, expanded, effectiveOpen, toggle, selectRow]);

      const measureRendered = useCallback(() => {
        const el = scrollEl.current;
        if (!el || typeof el.querySelectorAll !== 'function') return;
        const heights = heightsRef.current;
        let changed = false;
        const nodes = el.querySelectorAll('[data-rid]');
        for (let i = 0; i < nodes.length; i++) {
          const nodeEl = nodes[i];
          const raw = typeof nodeEl.getAttribute === 'function' ? nodeEl.getAttribute('data-rid') : null;
          if (raw == null) continue;
          const id = raw.indexOf('close:') === 0 ? raw : Number(raw);
          const measured = typeof nodeEl.getBoundingClientRect === 'function'
            ? nodeEl.getBoundingClientRect().height
            : nodeEl.offsetHeight;
          if (!(measured > 0)) continue;
          const previous = heights.get(id);
          if (previous === undefined || Math.abs(previous - measured) > 0.5) {
            heights.set(id, measured);
            changed = true;
          }
        }
        if (changed) setHeightsTick((current) => current + 1);
      }, []);

      const attachScroll = useCallback((el) => {
        scrollEl.current = el;
        if (roRef.current) {
          roRef.current.disconnect();
          roRef.current = null;
        }
        if (el && typeof ResizeObserver === 'function') {
          roRef.current = new ResizeObserver(() => {
            measureRendered();
            computeRange();
          });
          roRef.current.observe(el);
        }
        if (typeof scrollportRef === 'function') scrollportRef(el);
      }, [scrollportRef, measureRendered, computeRange]);

      const scheduleScroll = useCallback(() => {
        if (typeof requestAnimationFrame !== 'function') {
          computeRange();
          rememberScroll();
          return;
        }
        if (frameRef.current) return;
        frameRef.current = requestAnimationFrame(() => {
          frameRef.current = 0;
          computeRange();
          rememberScroll();
        });
      }, [computeRange, rememberScroll]);

      useEffect(() => () => {
        if (frameRef.current && typeof cancelAnimationFrame === 'function') {
          cancelAnimationFrame(frameRef.current);
        }
        if (roRef.current) {
          roRef.current.disconnect();
          roRef.current = null;
        }
      }, []);

      useLayoutEffect(() => {
        computeRange();
        measureRendered();
      }, [rows, range.start, range.end, computeRange, measureRendered]);

      useLayoutEffect(() => {
        computeRange();
      }, [offsets, computeRange]);

      useEffect(() => {
        if (matchIds.length === 0) return;
        const id = matchIds[Math.min(activeMatch, matchIds.length - 1)];
        const currentRows = rowsRef.current;
        const index = currentRows.findIndex((node) => node.id === id);
        if (index < 0) return;
        const el = scrollEl.current;
        if (el) {
          const height = el.clientHeight || FALLBACK_ROWS * ROW_H;
          const offs = offsetsRef.current;
          const rowTop = offs[index] != null ? offs[index] : index * ROW_H;
          el.scrollTop = Math.max(0, rowTop - height / 2);
          computeRange();
          pendingRevealRef.current = id;
        } else {
          setRange({ start: Math.max(0, index - OVERSCAN), end: index + FALLBACK_ROWS });
        }
      }, [matchIds, activeMatch, computeRange]);

      const step = useCallback((delta) => {
        setActiveMatch((current) => {
          const total = matchIds.length;
          if (total === 0) return 0;
          return (current + delta + total) % total;
        });
      }, [matchIds.length]);

      const chosen = tree && selected >= 0 && selected < tree.nodes.length ? tree.nodes[selected] : null;
      const chosenPath = chosen ? nodePath(tree, chosen) : '';
      const rootNode = tree ? tree.nodes[tree.rootId] : null;
      const tableCandidate = chosen && isObjectArray(tree, chosen)
        ? chosen
        : (rootNode && isObjectArray(tree, rootNode) ? rootNode : null);
      const tableNode = tableOpen && tree && tableId >= 0 && tree.nodes[tableId]
        && isObjectArray(tree, tree.nodes[tableId]) ? tree.nodes[tableId] : null;
      const toggleTable = useCallback(() => {
        if (tableOpen) {
          setTableOpen(false);
          return;
        }
        if (!tableCandidate) return;
        setTableId(tableCandidate.id);
        setTableOpen(true);
        if (tableCandidate.id !== selected) setSelected(tableCandidate.id);
      }, [tableOpen, tableCandidate, selected]);
      useEffect(() => {
        if (tableOpen && !tableNode) setTableOpen(false);
      }, [tableOpen, tableNode]);

      const chain = useMemo(() => {
        if (!tree || !chosen) return [];
        const out = [];
        let current = chosen;
        while (current) {
          out.push(current);
          if (current.parentId < 0) break;
          current = tree.nodes[current.parentId];
        }
        return out.reverse();
      }, [tree, chosen]);

      const locateChosenSource = useCallback(() => {
        if (!tree || !chosen || text == null || typeof props.onLocateSource !== 'function') return;
        let cache = sourceMapRef.current;
        if (cache.text !== text) {
          cache = { text, map: buildSourceMap(text) };
          sourceMapRef.current = cache;
        }
        const offset = cache.map.get(chosenPath);
        if (offset == null) return;
        const at = locate(text, offset);
        try { props.onLocateSource(at.line, at.column); } catch (error) { /* ignore */ }
      }, [tree, chosen, chosenPath, text, props.onLocateSource]);

      const crumbs = tableNode ? null : h('div', { className: C + '-crumbs' },
        h('div', { className: C + '-path', title: chosenPath },
          chain.length === 0
            ? h('span', null, t('pick'))
            : chain.map((node, index) => {
              const label = node.parentId < 0 ? '$' : (node.inArray ? '[' + node.key + ']' : String(node.key));
              return h(React.Fragment, { key: node.id },
                index > 0 ? h('span', { className: C + '-sep' }, '›') : null,
                h('button', {
                  type: 'button',
                  className: C + '-crumb',
                  onClick: (event) => {
                    if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
                    revealNode(node.id, true);
                  },
                }, label));
            })),
        chosen
          ? h('button', {
            type: 'button',
            className: C + '-copy',
            onClick: () => { setCopied(copyText(chosenPath)); },
          }, copied ? t('copied') : t('copy'))
          : null,
        chosen
          ? h('button', {
            type: 'button',
            className: C + '-copy',
            title: t('locateSource'),
            onClick: locateChosenSource,
          }, t('locateSource'))
          : null,
        h('span', { className: C + '-version', title: 'dsh-json-tree-preview' }, 'v' + VERSION));

      const tableToggle = tableCandidate
        ? h('button', {
          type: 'button',
          className: C + '-btn',
          title: t('viewTable'),
          'aria-label': t('viewTable'),
          'data-active': tableOpen ? 'true' : 'false',
          onClick: toggleTable,
        }, tableGlyph(), h('span', { className: C + '-btn-label' }, t('viewTable')))
        : null;
      const toolbar = tableNode ? null : h('div', { className: C + '-toolbar' },
        h('button', {
          type: 'button', className: C + '-btn', onClick: expandAll, title: t('expandAll'), 'aria-label': t('expandAll'),
        }, expandGlyph(), h('span', { className: C + '-btn-label' }, t('expandAll'))),
        h('button', {
          type: 'button', className: C + '-btn', onClick: collapseAll, title: t('collapseAll'), 'aria-label': t('collapseAll'),
        }, collapseGlyph(), h('span', { className: C + '-btn-label' }, t('collapseAll'))),
        h('select', {
          className: C + '-level',
          defaultValue: '1',
          title: t('expandTo'),
          'aria-label': t('expandTo'),
          onChange: (event) => {
            const value = event.target.value;
            if (value === 'all') expandAll();
            else expandToLevel(Number(value));
          },
        },
          h('option', { value: 'all' }, t('expandAll')),
          [1, 2, 3, 4].map((level) => h('option', { key: level, value: String(level) }, level + ' ' + t('levelUnit'))),
        ),
        tableToggle,
        h('div', { className: C + '-search' },
          h('input', {
            ref: searchRef,
            value: query,
            spellCheck: false,
            placeholder: t('filter'),
            'aria-label': t('filter'),
            onChange: (event) => { setQuery(event.target.value); if (scrollEl.current) scrollEl.current.scrollTop = 0; },
            onKeyDown: (event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                step(event.shiftKey ? -1 : 1);
              } else if (event.key === 'Escape') {
                event.preventDefault();
                setQuery('');
                if (scrollEl.current) scrollEl.current.scrollTop = 0;
              }
            },
          }),
          h('button', {
            type: 'button',
            className: C + '-toggle',
            title: t('matchCase'),
            'aria-label': t('matchCase'),
            'aria-pressed': caseSensitive ? 'true' : 'false',
            'data-active': caseSensitive ? 'true' : 'false',
            onClick: () => setCaseSensitive((value) => !value),
          }, 'Aa'),
          h('button', {
            type: 'button',
            className: C + '-toggle',
            title: t('useRegex'),
            'aria-label': t('useRegex'),
            'aria-pressed': useRegex ? 'true' : 'false',
            'data-active': useRegex ? 'true' : 'false',
            onClick: () => setUseRegex((value) => !value),
          }, '.*'),
          h('select', {
            className: C + '-scope',
            value: scope,
            title: t('scope'),
            'aria-label': t('scope'),
            onChange: (event) => setScope(event.target.value),
          },
            h('option', { value: 'all' }, t('scopeAll')),
            h('option', { value: 'keys' }, t('scopeKeys')),
            h('option', { value: 'values' }, t('scopeValues')),
            h('option', { value: 'path' }, t('scopePath')),
          ),
          matchIds.length > 0
            ? h('span', { className: C + '-count' }, (Math.min(activeMatch, matchIds.length - 1) + 1) + '/' + matchIds.length)
            : null,
          query
            ? h('button', {
              type: 'button',
              className: C + '-clear',
              'aria-label': 'clear',
              onClick: () => { setQuery(''); if (scrollEl.current) scrollEl.current.scrollTop = 0; },
            }, '×')
            : null),
        tree
          ? h('span', { className: C + '-stat' },
            tree.nodes.length + ' ' + t('nodes') + (size == null ? '' : ' · ' + (size / 1024).toFixed(1) + ' KB'))
          : null);

      const resultRows = useMemo(() => {
        if (!tree || !matches || matches.size === 0) return [];
        const list = [];
        for (let i = 0; i < tree.nodes.length && list.length < 200; i++) {
          const node = tree.nodes[i];
          if (!matches.has(node.id)) continue;
          list.push({
            id: node.id,
            path: nodePath(tree, node),
            value: isContainer(node) ? (node.preview || (node.kind === 'array' ? '[]' : '{}')) : primitiveText(node),
          });
        }
        return list;
      }, [tree, matches]);
      const currentMatchId = matchIds.length > 0 ? matchIds[Math.min(activeMatch, matchIds.length - 1)] : -1;
      const results = !tableNode && needle && (searchError || resultRows.length > 0)
        ? h('div', { className: C + '-results' },
          searchError
            ? h('div', { className: C + '-empty' }, t('regexInvalid'))
            : [
              h('div', { key: 'head', className: C + '-results-head' },
                (matches ? matches.size : resultRows.length) + ' ' + t('results')),
              resultRows.map((item) => h('button', {
                key: item.id,
                type: 'button',
                className: C + '-result',
                'data-active': item.id === currentMatchId ? 'true' : 'false',
                onClick: () => revealNode(item.id, true, true),
              },
                h('span', { className: C + '-result-path' }, item.path),
                h('span', { className: C + '-result-val' }, item.value))),
            ])
        : null;

      let panel;
      if (text == null || !text.trim()) {
        panel = h('div', { className: C + '-empty' }, t('empty'));
      } else if (parsed && !parsed.ok) {
        let excerpt = null;
        if (parsed.at) {
          const lines = text.split('\n');
          const lineText = lines[parsed.at.line - 1] || '';
          const indent = Math.max(0, parsed.at.column - 1);
          const shown = lineText.length > 160 ? lineText.slice(0, 160) + '…' : lineText;
          excerpt = h('pre', { className: C + '-state-code' }, shown + '\n' + ' '.repeat(Math.min(indent, shown.length)) + '^');
        }
        panel = h('div', { className: C + '-state' },
          h('div', { className: C + '-state-title' }, t('invalid')),
          h('div', { className: C + '-state-msg' }, parsed.message),
          parsed.at
            ? h('div', { className: C + '-state-at' },
              t('line') + ' ' + parsed.at.line + ' · ' + t('column') + ' ' + parsed.at.column)
            : null,
          excerpt,
          h('div', { className: C + '-state-hint' }, t('hint')));
      } else if (!tree) {
        panel = h('div', { className: C + '-empty' }, t('empty'));
      } else if (tableNode) {
        panel = h(TableView, {
          tree,
          node: tableNode,
          t,
          onBack: () => setTableOpen(false),
          onReveal: (id) => {
            setTableOpen(false);
            revealNode(id, true, true);
          },
        });
      } else {
        const total = rows.length;
        const start = Math.max(0, Math.min(range.start, Math.max(0, total - 1)));
        const end = Math.max(start, Math.min(range.end, total));
        const shown = rows.slice(start, end);
        const children = shown.map((node) => (node.isClose
          ? h(CloseRow, { key: node.id, node })
          : h(Row, {
            key: node.id,
            node,
            open: effectiveOpen ? effectiveOpen.has(node.id) : expanded.has(node.id),
            matched: matches ? matches.has(node.id) : false,
            activeMatch: matchIds.length > 0 && node.id === matchIds[Math.min(activeMatch, matchIds.length - 1)],
            selected: node.id === selected,
            onToggle: toggle,
            onSelect: setSelected,
            copyLabel: t('copyValue'),
            comma: node.parentId >= 0 && tree.nodes[node.parentId]
              ? tree.nodes[node.parentId].childIds[tree.nodes[node.parentId].childIds.length - 1] !== node.id
              : false,
          })));
        panel = h('div', {
          className: C + '-scroll',
          ref: attachScroll,
          role: 'tree',
          'aria-label': t('title'),
          tabIndex: 0,
          onScroll: scheduleScroll,
          onKeyDown: onTreeKeyDown,
        }, noMatch
          ? h('div', { className: C + '-empty' }, t(searchError ? 'regexInvalid' : 'noMatch'))
          : [
            start > 0
              ? h('div', { key: 'pad-top', className: C + '-pad', style: { height: offsets[start] + 'px' } })
              : null,
            children,
            end < total
              ? h('div', { key: 'pad-bottom', className: C + '-pad', style: { height: (offsets[total] - offsets[end]) + 'px' } })
              : null,
          ]);
      }

      return h('div', {
        className: C,
        'data-json-tree': 'true',
        onKeyDown: (event) => {
          if ((event.ctrlKey || event.metaKey) && (event.key === 'f' || event.key === 'F')) {
            event.preventDefault();
            if (searchRef.current && typeof searchRef.current.focus === 'function') searchRef.current.focus();
          }
        },
      }, toolbar, results, panel, crumbs);
    }

    /* -------------------------------------------------------------- sidebar */

    let translate = null;
    const titleText = () => {
      if (typeof translate === 'function') {
        const value = translate('title');
        if (typeof value === 'string' && value !== 'title') return value;
      }
      return EN.title;
    };

    let hostEditorPromise = null;
    const MODE_STORE = new Map();
    const modeKeyOf = (props) => {
      const scope = props && props.scope ? props.scope : {};
      return String(scope.sessionId || '') + '\u0000' + String((props && props.path) || '');
    };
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

    function SourceEditorPane(props) {
      const t = props.t;
      const ctx = props.ctx;
      const [state, setState] = useState({ status: 'loading' });
      const lastSaveState = useRef(null);
      useEffect(() => {
        let cancelled = false;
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
      if (state.status === 'loading') {
        return h('div', { className: C + '-editor-state' }, h('div', null, t('loadingEditor')));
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
          /* Our host editor is the code-capable TextEditor with its own
             preview/edit toggle disabled; it still reports mode "preview".
             The surrounding sidebar treats "preview" as a markdown-style
             preview and reloads the whole file after a save (or a fs.write op),
             which unmounts this viewer and flashes. Report "edit" to the host
             so its save/file-op reload guards skip that destructive reload. */
          const forwarded = next && typeof next === 'object' ? Object.assign({}, next, { mode: 'edit' }) : next;
          if (typeof props.onToolbarState === 'function') props.onToolbarState(forwarded);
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
      return h('div', { className: C + '-source' }, h(Editor, editorProps));
    }

    function SidebarJsonViewer(props) {
      const t = useCallback((key) => {
        if (typeof translate === 'function') {
          const value = translate(key);
          if (typeof value === 'string' && value !== key) return value;
        }
        return EN[key] || key;
      }, []);
      const modeKey = modeKeyOf(props);
      const [mode, setModeState] = useState(() => MODE_STORE.get(modeKey) || 'tree');
      const [sourceLine, setSourceLine] = useState(undefined);
      const setMode = useCallback((next) => {
        if (next !== 'tree' && next !== 'source') return;
        MODE_STORE.set(modeKey, next);
        setModeState(next);
      }, [modeKey]);
      useEffect(() => {
        const stored = MODE_STORE.get(modeKey);
        setModeState(stored === 'source' ? 'source' : 'tree');
        setSourceLine(undefined);
      }, [modeKey]);
      const [saved, setSaved] = useState({ key: null, text: null, mtime: undefined });
      const prevContent = useRef(props.content);
      useEffect(() => {
        if (prevContent.current !== props.content) {
          prevContent.current = props.content;
          setSaved((current) => (current.key === modeKey && current.text === props.content ? current : { key: null, text: null, mtime: undefined }));
        }
      }, [props.content, modeKey]);
      const hasSaved = saved.key === modeKey && typeof saved.text === 'string';
      const onSourceSaved = useCallback((text, mtimeMs) => {
        setSaved({ key: modeKey, text, mtime: mtimeMs });
      }, [modeKey]);
      const effectiveText = hasSaved ? saved.text : (typeof props.content === 'string' ? props.content : null);
      const effectiveMtime = hasSaved && saved.mtime !== undefined ? saved.mtime : props.mtimeMs;
      const onLocateSource = useCallback((line, column) => {
        setSourceLine({ line, column });
        setMode('source');
      }, [setMode]);
      const treeView = h(JsonTreeBody, {
        text: effectiveText,
        path: props.path,
        size: props.size,
        scope: props.scope,
        mtimeMs: effectiveMtime,
        onReload: props.onReload,
        onLocateSource,
        t,
      });
      /* The host's props.content only refreshes when the sidebar itself
         reloads; after an in-place save we keep the saved text here, so a
         remounted source editor (after switching to tree and back) must be
         seeded with the saved content instead of the stale host snapshot. */
      const sourceView = h(SourceEditorPane, Object.assign({}, props, {
        t,
        onSourceSaved,
        content: effectiveText,
        mtimeMs: effectiveMtime,
        line: sourceLine ? sourceLine.line : undefined,
        onLineConsumed: () => setSourceLine(undefined),
      }));
      return h('div', { className: C + '-root', 'data-json-tree-root': 'true' },
        h('style', null, CSS),
        h('div', { className: C + '-modebar' },
          h('button', {
            type: 'button',
            className: C + '-modebtn',
            'data-mode': 'tree',
            'data-active': mode === 'tree' ? 'true' : 'false',
            onClick: () => setMode('tree'),
          }, t('viewTree')),
          h('button', {
            type: 'button',
            className: C + '-modebtn',
            'data-mode': 'source',
            'data-active': mode === 'source' ? 'true' : 'false',
            onClick: () => { setSourceLine(undefined); setMode('source'); },
          }, t('viewSource'))),
        mode === 'tree' ? treeView : sourceView);
    }

    /* ------------------------------------------------------------------ apply */

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        /* No once-only guard here: an HMR reload disposes this generation's
           registrations and then runs apply() again, so a guard would leave the
           sidebar without a viewer. Every registration below is idempotent. */

        /* A previous generation of this module (an HMR reload) can still own the
           locale namespace; the viewer must register even then. */
        try {
          ctx.effect(() => ctx.locale.register(NS, 'en', EN));
          ctx.effect(() => ctx.locale.register(NS, 'zh', ZH));
        } catch (error) { /* the labels fall back to their keys */ }
        try {
          translate = ctx.locale.bind(NS);
        } catch (error) { /* keep the key fallback */ }

        let previewsDone = false;
        let sidebarDone = false;
        const owned = [];

        const registerPreviews = (service) => {
          try {
            owned.push(service.register({
              id: DEF_ID,
              extensions: EXTENSIONS,
              priority: 'extension',
              title: titleText,
              loading: 'bytes-complete',
            }));
          } catch (error) { /* a live generation already owns this id */ }
          try {
            owned.push(ctx.slots.inject('sidebar.right.tab.document', () => ctx.slots.register({
              name: 'sidebar.right.tab.document',
              key: DEF_ID,
              locale: NS,
            }, JsonTreeBody)));
          } catch (error) { /* the slot is already taken by this generation */ }
          previewsDone = true;
        };

        const registerSidebar = (service) => {
          let present = false;
          try {
            const list = service.getFileViewers ? service.getFileViewers() : [];
            present = Array.isArray(list) && list.some((viewer) => viewer && viewer.id === DEF_ID);
          } catch (error) { present = false; }
          if (present) {
            sidebarDone = true;
            return;
          }
          try {
            owned.push(service.registerFileViewer({
              id: DEF_ID,
              title: titleText,
              exts: EXTENSIONS,
              priority: 50,
              fetchStrategy: 'fsRead',
              component: SidebarJsonViewer,
            }));
          } catch (error) { /* already registered by a live generation */ }
          sidebarDone = true;
        };

        ctx.effect(() => {
          let ticks = 0;
          let timer = null;
          const stop = () => {
            if (timer !== null) {
              clearInterval(timer);
              timer = null;
            }
          };
          const tick = () => {
            if (!previewsDone) {
              const service = ctx.get('documentPreviews');
              if (service && typeof service.register === 'function') {
                try {
                  registerPreviews(service);
                } catch (error) {
                  previewsDone = true;
                }
              }
            }
            if (!sidebarDone) {
              const service = ctx.get('betterSidebar');
              if (service && typeof service.registerFileViewer === 'function') {
                try {
                  registerSidebar(service);
                } catch (error) {
                  sidebarDone = true;
                }
              }
            }
            ticks += 1;
            if ((previewsDone && sidebarDone) || ticks >= 60) stop();
          };
          tick();
          if (!previewsDone || !sidebarDone) timer = setInterval(tick, 200);
          return () => {
            stop();
            for (let i = 0; i < owned.length; i++) {
              try {
                const dispose = owned[i];
                if (typeof dispose === 'function') dispose();
              } catch (error) { /* ignore */ }
            }
            owned.length = 0;
          };
        });

        /* Self-healing watch: closing a tab, an HMR teardown or a plugin reload
           can drop the viewer while this page stays open. When the service no
           longer lists us, install again — the registration is idempotent. */
        let stale = false;
        ctx.effect(() => {
          const timer = setInterval(() => {
            if (stale) return;
            const service = ctx.get('betterSidebar');
            if (!service || typeof service.registerFileViewer !== 'function') return;
            let known = true;
            try {
              const list = service.getFileViewers ? service.getFileViewers() : null;
              if (Array.isArray(list)) {
                known = list.some((viewer) => viewer && viewer.id === DEF_ID);
              }
            } catch (error) { known = true; }
            if (known) return;
            try {
              owned.push(service.registerFileViewer({
                id: DEF_ID,
                title: titleText,
                exts: EXTENSIONS,
                priority: 50,
                fetchStrategy: 'fsRead',
                component: SidebarJsonViewer,
              }));
            } catch (error) { /* another generation won the race */ }
          }, 2000);
          return () => {
            stale = true;
            clearInterval(timer);
          };
        });
      },
    };
  },
  });
})();
