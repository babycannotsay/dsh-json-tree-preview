/* Sample local plugin for dsh-json-tree-preview.
   In the JSON viewer, open the "Plugins" button in the top bar, click
   "Add plugin script…" and pick this file. Enable/disable it there later. */
(function () {
  if (!window.DshJsonTree || typeof window.DshJsonTree.register !== 'function') return;

  function pathOf(tree, node) {
    if (!tree || !node) return '$';
    const parts = [];
    let current = node;
    while (current && current.parentId >= 0) {
      const parent = tree.nodes[current.parentId];
      if (parent && parent.kind === 'array') {
        parts.push('[' + current.key + ']');
      } else {
        const key = String(current.key);
        parts.push('.' + (/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)));
      }
      current = parent;
    }
    return parts.reverse().join('') || '$';
  }

  window.DshJsonTree.register({
    id: 'sample-copy-paths',
    title: { zh: '示例：复制路径', en: 'Sample: copy path' },
    description: {
      zh: '添加工具栏按钮、每行复制操作和一组复制路径快捷键',
      en: 'Adds a toolbar button, a row action and a shortcut that copy node paths',
    },
    activate(core) {
      const disposeToolbar = core.toolbar.add({
        id: 'sample-copy-selected-path',
        label: 'Copy selected path',
        title: 'Copy the selected node path',
        onClick() {
          const tree = core.getTree();
          const node = core.getSelectedNode();
          if (tree && node) core.copy(pathOf(tree, node));
        },
      });
      const disposeRow = core.rowActions.add({
        id: 'sample-row-path',
        label: 'P',
        title: 'Copy this node path',
        onClick(node) {
          const tree = core.getTree();
          if (tree && node) core.copy(pathOf(tree, node));
        },
      });
      const disposeKey = core.keybindings.add({
        id: 'sample-copy-selected-path-key',
        key: 'p',
        ctrl: true,
        shift: true,
        handler(core) {
          const tree = core.getTree();
          const node = core.getSelectedNode();
          if (tree && node) core.copy(pathOf(tree, node));
        },
      });
      return () => {
        disposeToolbar();
        disposeRow();
        disposeKey();
      };
    },
  });
})();
