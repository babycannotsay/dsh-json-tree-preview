import test, { afterEach, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { setupUi, createViewer } from './ui-setup.mjs';

const { React, rtl, createDshPlugin } = await setupUi();
const { render, screen, fireEvent, cleanup, within, waitFor } = rtl;

let disposeViewer = null;

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  if (disposeViewer) disposeViewer();
  disposeViewer = null;
  document.body.innerHTML = '';
});

function mount(content, props = {}) {
  const viewer = createViewer(createDshPlugin);
  disposeViewer = viewer.dispose;
  const View = viewer.SidebarJsonViewer;
  return render(React.createElement(View, {
    content: JSON.stringify(content),
    path: 'D:/tmp/sample.json',
    scope: { sessionId: 'ui-test' },
    mtimeMs: 1,
    onReload: () => {},
    ...props,
  }));
}

function remount(content, props = {}) {
  cleanup();
  if (disposeViewer) {
    disposeViewer();
    disposeViewer = null;
  }
  return mount(content, props);
}

async function openMoreTool(container, selector) {
  fireEvent.click(screen.getByRole('button', { name: 'More tools' }));
  const item = await waitFor(() => {
    const element = container.querySelector(selector);
    assert.ok(element, 'expected ' + selector + ' in the More tools menu');
    return element;
  });
  fireEvent.click(item);
  return item;
}

async function openKeyInfo(container) {
  await openMoreTool(container, '[data-key-summary-toggle]');
  return waitFor(() => {
    const card = container.querySelector('.json-tree-kit-ks');
    assert.ok(card);
    assert.equal(card.hidden, false, 'key info panel should be visible after opening it');
    return card;
  });
}

const KEY_SUMMARY_KEY = 'dsh-json-tree:key-summary:v3';

function stubPrompt(...answers) {
  const original = window.prompt;
  let index = 0;
  window.prompt = () => answers[Math.min(index++, answers.length - 1)];
  return () => {
    window.prompt = original;
  };
}

function stubConfirm(...answers) {
  const original = window.confirm;
  let index = 0;
  const calls = [];
  window.confirm = (message) => {
    calls.push(message);
    return answers[Math.min(index++, answers.length - 1)];
  };
  const restore = () => {
    window.confirm = original;
  };
  restore.calls = calls;
  return restore;
}

function ksTemplateMenu(card) {
  const toggle = card.querySelector('[data-ks-template-menu]');
  assert.ok(toggle, 'the template actions button should be rendered');
  if (toggle.getAttribute('aria-expanded') !== 'true') fireEvent.click(toggle);
  const menu = card.querySelector('[data-ks-template-menu-popup]');
  assert.ok(menu, 'the template actions menu should be open');
  return menu;
}

function ksNewTemplate(card) {
  const direct = card.querySelector('[data-ks-new-template]');
  if (direct) {
    fireEvent.click(direct);
    return;
  }
  fireEvent.click(ksTemplateMenu(card).querySelector('[data-ks-new-template]'));
}

function ksSetItem(card, index, label, path) {
  const row = card.querySelectorAll('[data-ks-item]')[index];
  assert.ok(row, 'item row ' + index + ' should exist');
  const labelInput = row.querySelector('[data-ks-label-input]');
  fireEvent.click(labelInput);
  fireEvent.change(labelInput, { target: { value: label } });
  const pathInput = card.querySelector('[data-ks-path-input]');
  assert.ok(pathInput, 'path editor should show the selected item');
  fireEvent.change(pathInput, { target: { value: path } });
}

function ksDetailText(card) {
  const detail = card.querySelector('[data-ks-detail]');
  return detail ? detail.textContent : '';
}

function ksLocatePaths(card) {
  return Array.from(card.querySelectorAll('[data-ks-detail] [data-locate-path]')).map((el) =>
    el.getAttribute('data-locate-path'),
  );
}

test('renders the tree, expands a branch and selects a scalar', async () => {
  mount({ alpha: 1, nested: { beta: 2 } });
  const tree = await screen.findByRole('tree');
  assert.equal(Boolean(within(tree).queryByText('"alpha"')), true);
  assert.equal(Boolean(within(tree).queryByText('"beta"')), true);

  const nestedRow = within(tree).getByText('"nested"').closest('[role="treeitem"]');
  assert.ok(nestedRow, 'nested branch row should be rendered');
  fireEvent.click(nestedRow);
  await waitFor(() => assert.equal(Boolean(within(screen.getByRole('tree')).queryByText('"beta"')), false));
  fireEvent.click(nestedRow);
  const betaLabel = await waitFor(() => within(screen.getByRole('tree')).getByText('"beta"'));
  fireEvent.click(betaLabel);
  const crumbs = Array.from(document.querySelectorAll('.json-tree-kit-crumb')).map((el) => el.textContent);
  assert.deepEqual(crumbs, ['$', 'nested', 'beta']);
});

test('filters the tree from the search box and jumps to a result', async () => {
  const { container } = mount({ alpha: 1, beta: { needle: 'found' }, gamma: 3 });
  const tree = await screen.findByRole('tree');
  assert.ok(within(tree).getByText('"alpha"'));

  const input = screen.getByPlaceholderText('Filter keys and values');
  fireEvent.change(input, { target: { value: 'needle' } });

  await waitFor(() => {
    const panel = container.querySelector('[data-json-tree-search-results="true"]');
    assert.ok(panel);
    assert.match(panel.querySelector('[data-search-result-count]').textContent, /1 matches/);
  });
  const keyButton = (key) => within(screen.getByRole('tree')).queryByText('"' + key + '"');
  const rowOf = (key) => keyButton(key).closest('[role="treeitem"]');
  await waitFor(() => assert.equal(rowOf('needle').getAttribute('data-match'), 'true'));
  assert.equal(rowOf('alpha').getAttribute('data-match'), 'false');
  assert.equal(rowOf('gamma').getAttribute('data-match'), 'false');

  const result = container.querySelector('.json-tree-kit-result');
  assert.ok(result, 'search result item should render');
  assert.match(result.textContent, /beta\.needle/);
  fireEvent.click(result);

  await waitFor(() => {
    const crumbs = Array.from(document.querySelectorAll('.json-tree-kit-crumb')).map((el) => el.textContent);
    assert.deepEqual(crumbs, ['$', 'beta', 'needle']);
  });
  const activeMatch = screen.getByRole('tree').querySelector('[data-match="true"][data-active="true"]');
  assert.equal(Boolean(activeMatch), true, 'selected search match should be highlighted in the tree');

  fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' });
  await waitFor(() => {
    assert.equal(input.value, '');
    assert.equal(Boolean(container.querySelector('.json-tree-kit-results')), false);
  });
  assert.equal(Boolean(within(screen.getByRole('tree')).queryByText('"alpha"')), true);
  assert.equal(Boolean(within(screen.getByRole('tree')).queryByText('"gamma"')), true);
});

test('opens table view from the array-of-objects row icon and returns to the tree', async () => {
  const { container } = mount({
    items: [
      { name: 'beta', score: 2, meta: { ok: true }, links: [{ label: 'x' }, { label: 'y' }] },
      { name: 'alpha', score: 1, meta: { ok: false }, links: [{ label: 'z' }] },
    ],
    other: 1,
  });
  const tree = await screen.findByRole('tree');
  const itemsRow = within(tree).getByText('"items"').closest('[role="treeitem"]');
  assert.ok(itemsRow, 'items row should exist');
  const rowIcon = within(itemsRow).getByRole('button', { name: 'Table' });
  assert.equal(Boolean(rowIcon), true);

  fireEvent.click(rowIcon);
  await waitFor(() => {
    assert.equal(Boolean(container.querySelector('.json-tree-kit-table-panel')), true, 'table panel should open');
    assert.equal(Boolean(screen.queryByRole('tree')), false, 'tree should be replaced by table view');
  });

  const table = container.querySelector('.json-tree-kit-table');
  assert.ok(table, 'table element should render');
  const headers = () =>
    Array.from(table.querySelectorAll('th')).map((th) => {
      const label = th.querySelector('.json-tree-kit-th-label');
      return label ? label.textContent.trim() : th.textContent.trim();
    });
  assert.deepEqual(headers(), ['#', 'name', 'score', 'meta', 'links']);
  const metaHeader = Array.from(table.querySelectorAll('th')).find(
    (th) => th.querySelector('.json-tree-kit-th-label')?.textContent === 'meta',
  );
  assert.ok(metaHeader, 'object column header should render');
  fireEvent.click(metaHeader.querySelector('[data-col-expand]'));
  await waitFor(() => assert.deepEqual(headers(), ['#', 'name', 'score', 'meta.ok', 'links']));
  const rows = Array.from(table.querySelectorAll('tbody tr')).map((tr) => tr.textContent);
  assert.equal(rows.length, 2);
  assert.match(rows[0], /beta/);
  assert.match(rows[0], /2/);

  const back = within(container.querySelector('.json-tree-kit-table-head')).getByRole('button', { name: /Back to tree/ });
  fireEvent.click(back);
  await waitFor(() => assert.equal(Boolean(screen.queryByRole('tree')), true));
  assert.equal(Boolean(container.querySelector('.json-tree-kit-table-panel')), false);
});

test('sorts table rows and opens/closes a nested subtable', async () => {
  const { container } = mount({
    items: [
      { name: 'beta', score: 2, links: [{ label: 'x' }, { label: 'y' }] },
      { name: 'alpha', score: 1, links: [{ label: 'z' }] },
    ],
  });
  const tree = await screen.findByRole('tree');
  fireEvent.click(within(tree).getByRole('button', { name: 'Table' }));
  await waitFor(() => assert.equal(Boolean(container.querySelector('.json-tree-kit-table-panel')), true));

  const table = container.querySelector('.json-tree-kit-table');
  const nameHeader = Array.from(table.querySelectorAll('th')).find((th) => th.textContent.includes('name'));
  assert.ok(nameHeader, 'name column header should exist');
  const nameSortButton = nameHeader.querySelector('.json-tree-kit-th-btn');
  assert.ok(nameSortButton, 'name sort button should exist');
  fireEvent.click(nameSortButton);
  await waitFor(() => assert.equal(nameHeader.getAttribute('aria-sort'), 'ascending'));
  let rows = Array.from(table.querySelectorAll('tbody tr')).map((tr) => tr.textContent);
  assert.ok(rows[0].includes('alpha') && rows[1].includes('beta'), 'ascending sort should put alpha first');

  fireEvent.click(nameSortButton);
  await waitFor(() => assert.equal(nameHeader.getAttribute('aria-sort'), 'descending'));
  rows = Array.from(table.querySelectorAll('tbody tr')).map((tr) => tr.textContent);
  assert.ok(rows[0].includes('beta') && rows[1].includes('alpha'), 'descending sort should put beta first');

  const subtableButton = container.querySelector('button[data-subtable="true"]');
  assert.ok(subtableButton, 'object-array cell should expose a subtable button');
  fireEvent.click(subtableButton);
  await waitFor(() => {
    assert.equal(container.querySelectorAll('.json-tree-kit-table-pane').length, 2);
    const activePane = container.querySelector('.json-tree-kit-table-pane[data-active="true"]');
    assert.ok(activePane, 'nested pane should become active');
    const nestedRows = Array.from(activePane.querySelectorAll('tbody tr')).map((tr) => tr.textContent);
    assert.equal(nestedRows.length, 2);
    assert.ok(nestedRows[0].includes('"x"') || nestedRows[0].includes('x'));
  });

  const activePane = container.querySelector('.json-tree-kit-table-pane[data-active="true"]');
  fireEvent.click(within(activePane).getByRole('button', { name: /Back to parent/ }));
  await waitFor(() => assert.equal(container.querySelectorAll('.json-tree-kit-table-pane').length, 1));
});

test('disables and re-enables the table-view plugin from the plugin panel', async () => {
  const { container } = mount({ items: [{ id: 1 }, { id: 2 }] });
  const tree = await screen.findByRole('tree');
  const findRowTableIcon = () => (
    within(within(screen.getByRole('tree')).getByText('"items"').closest('[role="treeitem"]'))
      .queryByRole('button', { name: 'Table' })
  );
  assert.equal(Boolean(findRowTableIcon()), true);

  fireEvent.click(screen.getByRole('button', { name: 'More tools' }));
  fireEvent.click(await screen.findByRole('button', { name: 'Plugins' }));
  await waitFor(() => assert.equal(Boolean(container.querySelector('[data-json-tree-plugins="true"]')), true));

  const checkbox = screen.getByRole('checkbox', { name: 'Enable plugin: table-view' });
  assert.equal(checkbox.checked, true);
  fireEvent.click(checkbox);
  await waitFor(() => assert.equal(Boolean(findRowTableIcon()), false, 'table row icon should disappear after disabling'));
  assert.equal(checkbox.checked, false);
  fireEvent.click(screen.getByRole('button', { name: 'More tools' }));
  assert.equal(screen.getByRole('button', { name: 'Plugins' }).getAttribute('aria-expanded'), 'true');
  fireEvent.click(screen.getByRole('button', { name: 'More tools' }));

  fireEvent.click(checkbox);
  await waitFor(() => assert.equal(Boolean(findRowTableIcon()), true, 'table row icon should return after re-enabling'));
  assert.equal(checkbox.checked, true);

  const panel = container.querySelector('[data-json-tree-plugins="true"]');
  assert.ok(panel, 'plugin panel should stay open while toggling plugins');
  fireEvent.click(within(panel).getByRole('button', { name: 'Close' }));
  await waitFor(() => assert.equal(Boolean(container.querySelector('[data-json-tree-plugins="true"]')), false));
  assert.equal(Boolean(findRowTableIcon()), true);
});

test('switches between the tree and the source editor mode', async () => {
  globalThis.__dshJsonTreeEditorExports__ = {
    TextEditor: (props) => React.createElement('pre', { 'data-testid': 'mock-editor' }, props.content),
  };
  try {
    const { container } = mount({ alpha: 1 });
    const tree = await screen.findByRole('tree');
    assert.ok(tree, 'tree should render first');

    const sourceButton = screen.getByRole('button', { name: 'Source' });
    assert.ok(sourceButton.querySelector('svg'), 'source button should keep its icon in the compact toolbar');
    assert.equal(sourceButton.getAttribute('data-label-only'), null);
    const viewModes = Array.from(sourceButton.closest('.json-tree-kit-viewswitch').querySelectorAll('[data-mode]'))
      .map((button) => button.getAttribute('data-mode'));
    assert.deepEqual(viewModes, ['tree', 'table', 'source', 'diff']);
    fireEvent.click(sourceButton);
    await waitFor(() => {
      assert.equal(Boolean(screen.queryByTestId('mock-editor')), true, 'mock host editor should mount');
      assert.equal(Boolean(screen.queryByRole('tree')), false, 'tree should be hidden in source mode');
      assert.equal(sourceButton.getAttribute('data-active'), 'true');
    });
    assert.match(screen.getByTestId('mock-editor').textContent, /"alpha"\s*:\s*1/);

    const treeButton = screen.getByRole('button', { name: 'Tree' });
    fireEvent.click(treeButton);
    await waitFor(() => {
      assert.equal(Boolean(screen.queryByRole('tree')), true, 'tree should return');
      assert.equal(Boolean(screen.queryByTestId('mock-editor')), false);
    });
    assert.equal(Boolean(container.querySelector('.json-tree-kit-table-panel')), false);
  } finally {
    delete globalThis.__dshJsonTreeEditorExports__;
  }
});

test('keeps expanded branches and selection when returning from source mode', async () => {
  globalThis.__dshJsonTreeEditorExports__ = {
    TextEditor: (props) => React.createElement('pre', { 'data-testid': 'mock-editor' }, props.content),
  };
  try {
    mount({ alpha: { beta: 1 }, gamma: 2, delta: { epsilon: 3 } });
    let tree = await screen.findByRole('tree');
    const alphaRow = within(tree).getByText('"alpha"').closest('[role="treeitem"]');
    const deltaRowBefore = within(tree).getByText('"delta"').closest('[role="treeitem"]');
    const deltaExpandedBefore = deltaRowBefore.getAttribute('aria-expanded');
    assert.equal(alphaRow.getAttribute('aria-expanded'), 'true');
    fireEvent.click(alphaRow);
    await waitFor(() => assert.equal(Boolean(within(screen.getByRole('tree')).queryByText('"beta"')), false));
    fireEvent.click(alphaRow);
    const betaLabel = await waitFor(() => within(screen.getByRole('tree')).getByText('"beta"'));
    fireEvent.click(betaLabel);

    fireEvent.click(screen.getByRole('button', { name: 'Source' }));
    await waitFor(() => assert.equal(Boolean(screen.queryByTestId('mock-editor')), true));
    fireEvent.click(screen.getByRole('button', { name: 'Tree' }));

    tree = await screen.findByRole('tree');
    assert.ok(within(tree).getByText('"beta"'), 'expanded branch should still be open after returning');
    assert.equal(Boolean(within(tree).getByText('"delta"')), true, 'collapsed branch row should still be present');
    const deltaRowAfter = within(tree).getByText('"delta"').closest('[role="treeitem"]');
    assert.equal(deltaRowAfter.getAttribute('aria-expanded'), deltaExpandedBefore, 'delta expansion state should be unchanged');
    const selected = tree.querySelector('[data-rid][data-selected="true"]');
    assert.ok(selected, 'previous selection should be preserved');
    assert.match(selected.textContent, /"beta"/);
  } finally {
    delete globalThis.__dshJsonTreeEditorExports__;
  }
});

test('key info opens in the result dock, creates a template from the data and locates a path', async () => {
  const restorePrompt = stubPrompt('Orders');
  try {
    const { container } = mount({
      user: { name: 'Ann', id: 7 },
      items: [{ price: 10 }, { price: 20 }],
      secret: 'hidden',
    });
    await screen.findByRole('tree');
    assert.equal(
      Boolean(container.querySelector('.json-tree-kit-ks')),
      false,
      'closed key info should not mount or evaluate',
    );
    const card = await openKeyInfo(container);
    const dock = card.closest('[data-result-dock]');
    assert.ok(dock, 'key info should live in the shared result dock below the tree');
    assert.equal(dock.getAttribute('data-active-result'), 'key-summary');
    assert.ok(screen.getByRole('tree').isConnected, 'the JSON tree should remain mounted above the dock');
    assert.ok(card.querySelector('[data-ks-guide]'), 'no template yet: show the guide');

    ksNewTemplate(card);
    await waitFor(() => assert.ok(card.querySelector('[data-ks-editor]')));
    assert.equal(card.querySelector('[data-ks-template-name]').value, 'Orders');
    assert.equal(
      card.querySelector('[data-ks-signature]').textContent,
      '{"items":array,"secret":string,"user":object}',
    );
    let stored = JSON.parse(window.localStorage.getItem(KEY_SUMMARY_KEY));
    assert.equal(stored.templates.length, 1);
    assert.equal(stored.templates[0].name, 'Orders');
    assert.equal(stored.files['D:/tmp/sample.json'].templateId, stored.templates[0].id);

    fireEvent.click(card.querySelector('[data-ks-add]'));
    await waitFor(() => assert.equal(card.querySelectorAll('[data-ks-item]').length, 1));
    ksSetItem(card, 0, 'Name', '$.user.name');
    await waitFor(() => {
      assert.equal(card.querySelector('[data-ks-agg-path]').textContent, '$.user.name');
      assert.match(ksDetailText(card), /Ann/);
      assert.match(card.querySelector('[data-ks-count]').textContent, /Orders · 1 matches/);
    });

    fireEvent.click(card.querySelector('[data-key-summary-configure]'));
    await waitFor(() => assert.equal(card.querySelectorAll('[data-ks-result]').length, 1));
    fireEvent.click(card.querySelector('[data-ks-detail] [data-locate-path="$.user.name"]'));
    await waitFor(() => {
      const crumbs = Array.from(document.querySelectorAll('.json-tree-kit-crumb')).map((el) => el.textContent);
      assert.deepEqual(crumbs, ['$', 'user', 'name']);
    });
    stored = JSON.parse(window.localStorage.getItem(KEY_SUMMARY_KEY));
    assert.deepEqual(stored.templates[0].items[0].paths, ['$.user.name']);
  } finally {
    restorePrompt();
  }
});

test('key info auto-applies its structure template to later matching documents', async () => {
  const restorePrompt = stubPrompt('Profile');
  try {
    const first = mount({ profile: { name: 'Ada', role: 'dev' }, tags: ['x'] });
    await screen.findByRole('tree');
    const card = await openKeyInfo(first.container);
    ksNewTemplate(card);
    await waitFor(() => assert.ok(card.querySelector('[data-ks-editor]')));
    fireEvent.click(card.querySelector('[data-ks-add]'));
    await waitFor(() => assert.equal(card.querySelectorAll('[data-ks-item]').length, 1));
    ksSetItem(card, 0, 'Name', '$.profile.name');
    await waitFor(() => assert.match(ksDetailText(card), /Ada/));
    const stored = JSON.parse(window.localStorage.getItem(KEY_SUMMARY_KEY));
    const templateId = stored.templates[0].id;

    const second = remount({ profile: { name: 'Bob', role: 'ops' }, tags: ['y'] });
    await screen.findByRole('tree');
    const card2 = await openKeyInfo(second.container);
    await waitFor(() => {
      assert.match(ksDetailText(card2), /Bob/);
      assert.match(card2.querySelector('[data-ks-count]').textContent, /Profile · 1 matches/);
    });
    assert.equal(Boolean(card2.querySelector('[data-ks-editor]')), false);
    assert.equal(
      card2.querySelector('[data-ks-template-tab="' + templateId + '"]').getAttribute('data-ks-template-matched'),
      'true',
    );

    const third = remount({ unrelated: true });
    await screen.findByRole('tree');
    const card3 = await openKeyInfo(third.container);
    await waitFor(() => assert.ok(card3.querySelector('[data-ks-guide]')));
    assert.equal(Boolean(card3.querySelector('[data-ks-result]')), false);

    const fourth = remount(
      { profile: { name: 'Cara', role: 'qa' }, tags: [] },
      { path: 'D:/tmp/another.json' },
    );
    await screen.findByRole('tree');
    const card4 = await openKeyInfo(fourth.container);
    await waitFor(() => assert.match(ksDetailText(card4), /Cara/));
    assert.equal(Boolean(card4.querySelector('[data-ks-editor]')), false);
  } finally {
    restorePrompt();
  }
});

test('key info evaluates multiple JSONPath lines per label and isolates invalid paths', async () => {
  const restorePrompt = stubPrompt('Watch');
  try {
    const { container } = mount({
      user: { name: 'Ann' },
      items: [{ price: 10 }, { price: 20 }],
      secret: 'hidden',
    });
    await screen.findByRole('tree');
    const card = await openKeyInfo(container);
    ksNewTemplate(card);
    await waitFor(() => assert.ok(card.querySelector('[data-ks-editor]')));
    fireEvent.click(card.querySelector('[data-ks-add]'));
    await waitFor(() => assert.equal(card.querySelectorAll('[data-ks-item]').length, 1));
    ksSetItem(card, 0, 'Watch', '$.user.name\n$.items[*].price');
    await waitFor(() => {
      const rows = card.querySelectorAll('[data-ks-item]');
      assert.equal(rows.length, 1);
      assert.equal(rows[0].querySelector('[data-ks-label-count]').textContent, '3');
      assert.equal(card.querySelector('[data-ks-agg-path]').textContent, '$');
      assert.match(ksDetailText(card), /Ann/);
      assert.match(ksDetailText(card), /10/);
      assert.match(ksDetailText(card), /20/);
      assert.ok(ksLocatePaths(card).includes('$.items[1].price'));
      assert.match(card.querySelector('[data-ks-count]').textContent, /Watch · 3 matches/);
    });

    const textarea = () => card.querySelector('[data-ks-path-input]');
    assert.equal(textarea().tagName, 'TEXTAREA');
    fireEvent.change(textarea(), { target: { value: '$.user.name\n$.user[' } });
    await waitFor(() => {
      assert.match(card.querySelector('[data-ks-detail] [data-ks-error]').textContent, /Invalid JSONPath/);
      assert.match(ksDetailText(card), /Ann/);
      assert.equal(
        card.querySelector('[data-ks-item] [data-ks-label-count]').textContent,
        '1',
        'the label count should include the still-valid path only',
      );
      assert.match(card.querySelector('[data-ks-count]').textContent, /Watch · 1 matches/);
    });

    fireEvent.change(textarea(), { target: { value: '$.user.name\n$.items[*].price' } });
    await waitFor(() => assert.equal(card.querySelector('[data-ks-item] [data-ks-label-count]').textContent, '3'));
    const stored = JSON.parse(window.localStorage.getItem(KEY_SUMMARY_KEY));
    assert.deepEqual(stored.templates[0].items[0].paths, ['$.user.name', '$.items[*].price']);

    const second = remount({
      user: { name: 'Bob' },
      items: [{ price: 30 }],
      secret: 'still hidden',
    });
    await screen.findByRole('tree');
    const reloaded = await openKeyInfo(second.container);
    await waitFor(() => {
      assert.match(ksDetailText(reloaded), /Bob/);
      assert.match(ksDetailText(reloaded), /30/);
      assert.match(reloaded.querySelector('[data-ks-count]').textContent, /Watch · 2 matches/);
    });
  } finally {
    restorePrompt();
  }
});

test('key info lists templates as tabs and deletes the selected template after confirmation', async () => {
  const restorePrompt = stubPrompt('Orders', 'Copy');
  const restoreConfirm = stubConfirm(false, true);
  try {
    const { container } = mount({ data: { name: 'Ann' } });
    await screen.findByRole('tree');
    const card = await openKeyInfo(container);
    ksNewTemplate(card);
    await waitFor(() => assert.ok(card.querySelector('[data-ks-template-name]')));
    assert.equal(card.querySelector('[data-ks-template-name]').value, 'Orders');
    fireEvent.click(card.querySelector('[data-ks-add]'));
    await waitFor(() => assert.equal(card.querySelectorAll('[data-ks-item]').length, 1));
    ksSetItem(card, 0, 'Name', '$.data.name');
    await waitFor(() => assert.match(ksDetailText(card), /Ann/));
    let stored = JSON.parse(window.localStorage.getItem(KEY_SUMMARY_KEY));
    const orders = stored.templates[0];

    ksNewTemplate(card);
    await waitFor(() => {
      stored = JSON.parse(window.localStorage.getItem(KEY_SUMMARY_KEY));
      assert.equal(stored.templates.length, 2);
      assert.equal(stored.templates[1].name, 'Copy');
    });
    const copy = stored.templates[1];
    assert.equal(card.querySelector('[data-ks-template-tab="' + copy.id + '"]').getAttribute('aria-selected'), 'true');
    assert.equal(card.querySelectorAll('[data-ks-delete-template]').length, 1);

    fireEvent.click(card.querySelector('[data-ks-template-tab="' + orders.id + '"]'));
    await waitFor(() => {
      stored = JSON.parse(window.localStorage.getItem(KEY_SUMMARY_KEY));
      assert.equal(stored.files['D:/tmp/sample.json'].templateId, orders.id);
      assert.match(ksDetailText(card), /Ann/);
      assert.equal(card.querySelector('[data-ks-template-name]').value, 'Orders');
    });
    const deleteOrders = () =>
      card
        .querySelector('[data-ks-template-tab="' + orders.id + '"]')
        .parentElement.querySelector('[data-ks-delete-template]');
    assert.ok(deleteOrders());
    fireEvent.click(deleteOrders());
    await waitFor(() => {
      stored = JSON.parse(window.localStorage.getItem(KEY_SUMMARY_KEY));
      assert.deepEqual(stored.templates.map((template) => template.name), ['Orders', 'Copy']);
    });
    assert.equal(restoreConfirm.calls.length, 1);

    fireEvent.click(deleteOrders());
    await waitFor(() => {
      stored = JSON.parse(window.localStorage.getItem(KEY_SUMMARY_KEY));
      assert.deepEqual(stored.templates.map((template) => template.name), ['Copy']);
      assert.deepEqual(stored.files, {});
      assert.equal(card.querySelector('[data-ks-template-tab="' + copy.id + '"]').getAttribute('aria-selected'), 'true');
      assert.ok(card.querySelector('[data-ks-empty]'));
    });
    assert.equal(card.querySelector('[data-ks-status]').textContent, 'Template deleted');
  } finally {
    restorePrompt();
    restoreConfirm();
  }
});
