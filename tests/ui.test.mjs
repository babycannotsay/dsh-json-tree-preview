import test, { afterEach, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { setupUi, createViewer } from './ui-setup.mjs';

const { React, rtl, createApp } = await setupUi();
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
  const viewer = createViewer(createApp);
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
  const crumbs = Array.from(document.querySelectorAll('.dsh-json-tree-crumb')).map((el) => el.textContent);
  assert.deepEqual(crumbs, ['$', 'nested', 'beta']);
});

test('filters the tree from the search box and jumps to a result', async () => {
  const { container } = mount({ alpha: 1, beta: { needle: 'found' }, gamma: 3 });
  const tree = await screen.findByRole('tree');
  assert.ok(within(tree).getByText('"alpha"'));

  const input = screen.getByPlaceholderText('Filter keys and values');
  fireEvent.change(input, { target: { value: 'needle' } });

  await waitFor(() => {
    assert.ok(container.querySelector('.dsh-json-tree-results'));
    assert.match(container.querySelector('.dsh-json-tree-results-head').textContent, /1 matches/);
  });
  const keyButton = (key) => within(screen.getByRole('tree')).queryByText('"' + key + '"');
  const rowOf = (key) => keyButton(key).closest('[role="treeitem"]');
  await waitFor(() => assert.equal(rowOf('needle').getAttribute('data-match'), 'true'));
  assert.equal(rowOf('alpha').getAttribute('data-match'), 'false');
  assert.equal(rowOf('gamma').getAttribute('data-match'), 'false');

  const result = container.querySelector('.dsh-json-tree-result');
  assert.ok(result, 'search result item should render');
  assert.match(result.textContent, /beta\.needle/);
  fireEvent.click(result);

  await waitFor(() => {
    const crumbs = Array.from(document.querySelectorAll('.dsh-json-tree-crumb')).map((el) => el.textContent);
    assert.deepEqual(crumbs, ['$', 'beta', 'needle']);
  });
  const activeMatch = screen.getByRole('tree').querySelector('[data-match="true"][data-active="true"]');
  assert.equal(Boolean(activeMatch), true, 'selected search match should be highlighted in the tree');

  fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' });
  await waitFor(() => {
    assert.equal(input.value, '');
    assert.equal(Boolean(container.querySelector('.dsh-json-tree-results')), false);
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
    assert.equal(Boolean(container.querySelector('.dsh-json-tree-table-panel')), true, 'table panel should open');
    assert.equal(Boolean(screen.queryByRole('tree')), false, 'tree should be replaced by table view');
  });

  const table = container.querySelector('.dsh-json-tree-table');
  assert.ok(table, 'table element should render');
  const headers = Array.from(table.querySelectorAll('th')).map((th) => {
    const label = th.querySelector('.dsh-json-tree-th-label');
    return label ? label.textContent.trim() : th.textContent.trim();
  });
  assert.deepEqual(headers, ['#', 'name', 'score', 'meta.ok', 'links']);
  const rows = Array.from(table.querySelectorAll('tbody tr')).map((tr) => tr.textContent);
  assert.equal(rows.length, 2);
  assert.match(rows[0], /beta/);
  assert.match(rows[0], /2/);

  const back = within(container.querySelector('.dsh-json-tree-table-head')).getByRole('button', { name: /Back to tree/ });
  fireEvent.click(back);
  await waitFor(() => assert.equal(Boolean(screen.queryByRole('tree')), true));
  assert.equal(Boolean(container.querySelector('.dsh-json-tree-table-panel')), false);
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
  await waitFor(() => assert.equal(Boolean(container.querySelector('.dsh-json-tree-table-panel')), true));

  const table = container.querySelector('.dsh-json-tree-table');
  const nameHeader = Array.from(table.querySelectorAll('th')).find((th) => th.textContent.includes('name'));
  assert.ok(nameHeader, 'name column header should exist');
  const nameSortButton = nameHeader.querySelector('.dsh-json-tree-th-btn');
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
    assert.equal(container.querySelectorAll('.dsh-json-tree-table-pane').length, 2);
    const activePane = container.querySelector('.dsh-json-tree-table-pane[data-active="true"]');
    assert.ok(activePane, 'nested pane should become active');
    const nestedRows = Array.from(activePane.querySelectorAll('tbody tr')).map((tr) => tr.textContent);
    assert.equal(nestedRows.length, 2);
    assert.ok(nestedRows[0].includes('"x"') || nestedRows[0].includes('x'));
  });

  const activePane = container.querySelector('.dsh-json-tree-table-pane[data-active="true"]');
  fireEvent.click(within(activePane).getByRole('button', { name: /Back to parent/ }));
  await waitFor(() => assert.equal(container.querySelectorAll('.dsh-json-tree-table-pane').length, 1));
});

test('disables and re-enables the table-view plugin from the plugin panel', async () => {
  const { container } = mount({ items: [{ id: 1 }, { id: 2 }] });
  const tree = await screen.findByRole('tree');
  const findRowTableIcon = () => (
    within(within(screen.getByRole('tree')).getByText('"items"').closest('[role="treeitem"]'))
      .queryByRole('button', { name: 'Table' })
  );
  assert.equal(Boolean(findRowTableIcon()), true);

  fireEvent.click(screen.getByRole('button', { name: 'Plugins' }));
  await waitFor(() => assert.equal(Boolean(container.querySelector('[data-json-tree-plugins="true"]')), true));

  const checkbox = screen.getByRole('checkbox', { name: 'Enable plugin: table-view' });
  assert.equal(checkbox.checked, true);
  fireEvent.click(checkbox);
  await waitFor(() => assert.equal(Boolean(findRowTableIcon()), false, 'table row icon should disappear after disabling'));
  assert.equal(checkbox.checked, false);
  assert.equal(screen.getByRole('button', { name: 'Plugins' }).getAttribute('aria-expanded'), 'true');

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
    assert.equal(Boolean(container.querySelector('.dsh-json-tree-table-panel')), false);
  } finally {
    delete globalThis.__dshJsonTreeEditorExports__;
  }
});
