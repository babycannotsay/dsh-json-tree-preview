import test, { afterEach, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { setupUi, createViewer } from './ui-setup.mjs';

const { React, rtl, createApp } = await setupUi();
const { render, screen, fireEvent, cleanup, within, waitFor } = rtl;

let disposeViewer = null;
let mountSeq = 0;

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
  mountSeq += 1;
  const viewer = createViewer(createApp);
  disposeViewer = viewer.dispose;
  const View = viewer.SidebarJsonViewer;
  return render(React.createElement(View, {
    content: typeof content === 'string' ? content : JSON.stringify(content),
    path: `D:/tmp/sample-${mountSeq}.json`,
    scope: { sessionId: `ui-feature-pack-${mountSeq}` },
    mtimeMs: 1,
    onReload: () => {},
    ...props,
  }));
}

test('jsonl files render as an array of parsed lines', async () => {
  const { container } = mount('{"a":1}\n\n{"a":2}\n', { path: 'D:/tmp/sample.jsonl' });
  await screen.findByRole('tree');
  const labels = Array.from(container.querySelectorAll('.dsh-json-tree-index')).map((el) => el.textContent);
  assert.deepEqual(labels, ['0', '1']);
  assert.equal(container.querySelectorAll('.dsh-json-tree-state-msg').length, 0);
});

test('jsonl parse errors show the original file line number', async () => {
  const { container } = mount('{"a":1}\n{bad}\n', { path: 'D:/tmp/sample.jsonl' });
  await waitFor(() => assert.ok(container.querySelector('.dsh-json-tree-state-msg')));
  assert.match(container.querySelector('.dsh-json-tree-state-msg').textContent, /Line 2/);
  assert.match(container.querySelector('.dsh-json-tree-state-at').textContent, /2/);
});

test('query toolbar evaluates a JSONPath query and lists clickable matches', async () => {
  const { container } = mount({ items: [{ name: 'a', price: 5 }, { name: 'b', price: 20 }] });
  const input = await waitFor(() => container.querySelector('[data-json-tree-query-input]'));
  assert.ok(input);
  fireEvent.change(input, { target: { value: '$.items[?(@.price > 10)].name' } });
  await waitFor(() => {
    const panel = container.querySelector('[data-json-tree-query]');
    assert.ok(panel);
    assert.ok(panel.querySelector('[data-query-path="$.items[1].name"]'));
  });
  const row = container.querySelector('[data-query-path="$.items[1].name"]');
  fireEvent.click(row);
  await waitFor(() => {
    const crumbs = Array.from(container.querySelectorAll('.dsh-json-tree-crumb')).map((el) => el.textContent);
    assert.ok(crumbs.includes('name'));
  });
});

test('query panel shows a readable error for malformed expressions', async () => {
  const { container } = mount({ a: 1 });
  const input = await waitFor(() => container.querySelector('[data-json-tree-query-input]'));
  fireEvent.change(input, { target: { value: '$.a[' } });
  await waitFor(() => {
    const panel = container.querySelector('[data-json-tree-query]');
    assert.ok(panel);
    assert.ok(panel.querySelector('[data-error="true"]'));
  });
});

test('export bar offers JSON, CSV and YAML output', async () => {
  const { container } = mount({ a: 1, b: 'x' });
  const select = await waitFor(() => container.querySelector('[data-export-format]'));
  const options = Array.from(select.querySelectorAll('option')).map((el) => el.value);
  assert.deepEqual(options, ['json-pretty', 'json-min', 'csv', 'yaml']);
  assert.ok(container.querySelector('[data-export-copy]'));
  assert.ok(container.querySelector('[data-export-download]'));
});

test('selected Base64 strings are decoded in the strings panel', async () => {
  const { container } = mount({ token: '5L2g5aW9' });
  const tree = await screen.findByRole('tree');
  const row = within(tree).getByText('"token"').closest('[role="treeitem"]');
  fireEvent.click(row);
  await waitFor(() => {
    const panel = container.querySelector('[data-json-tree-strings]');
    assert.ok(panel);
    assert.match(panel.textContent, /Base64/);
    assert.match(panel.textContent, /你好/);
  });
});

test('embedded JSON in selected strings renders a complete expandable tree', async () => {
  const big = 'x'.repeat(600);
  const embedded = JSON.stringify({ long: big, nested: { deep: { tail: 'end-value' } } });
  const { container } = mount({ payload: embedded });
  const tree = await screen.findByRole('tree');
  const row = within(tree).getByText('"payload"').closest('[role="treeitem"]');
  fireEvent.click(row);
  await waitFor(() => {
    assert.ok(container.querySelector('[data-json-embedded-tree]'));
  });
  const panel = container.querySelector('[data-json-tree-strings]');
  assert.ok(panel.textContent.includes(big));
  assert.ok(!panel.textContent.includes('xxx…'));
  assert.equal(panel.querySelector('[data-json-embedded-node="$.nested.deep.tail"]'), null);
  assert.equal(panel.querySelector('[data-str-json-expand-all]'), null);
  assert.equal(panel.querySelector('[data-str-json-collapse-all]'), null);
  assert.equal(panel.querySelector('[data-str-json-copy-path]'), null);
  assert.equal(panel.querySelector('[data-str-json-copy-value]'), null);
  const deepToggle = panel.querySelector('[data-json-embedded-node="$.nested.deep"] [data-str-json-toggle]');
  assert.ok(deepToggle);
  fireEvent.click(deepToggle);
  await waitFor(() => {
    const tail = container.querySelector('[data-json-embedded-node="$.nested.deep.tail"]');
    assert.ok(tail);
    assert.match(tail.textContent, /end-value/);
  });
  fireEvent.click(panel.querySelector('[data-json-embedded-node="$.nested.deep"] [data-str-json-toggle]'));
  await waitFor(() => {
    assert.equal(container.querySelector('[data-json-embedded-node="$.nested.deep.tail"]'), null);
  });
});

test('embedded JSON keys can be sorted by character', async () => {
  const embedded = JSON.stringify({ beta: 1, A: 2, a: 3, nested: { z: 1, a: 2, '10': 3, '2': 4 } });
  const { container } = mount({ payload: embedded });
  const tree = await screen.findByRole('tree');
  const row = within(tree).getByText('"payload"').closest('[role="treeitem"]');
  fireEvent.click(row);
  let panel;
  await waitFor(() => {
    panel = container.querySelector('[data-json-tree-strings]');
    assert.ok(panel && panel.querySelector('[data-json-embedded-tree]'));
  });
  const keysAtDepth = (depth) => Array.from(panel.querySelectorAll(`[data-json-embedded-depth="${depth}"]`))
    .map((el) => el.getAttribute('data-json-embedded-key'));
  assert.deepEqual(keysAtDepth(1), ['beta', 'A', 'a', 'nested']);
  assert.deepEqual(keysAtDepth(2), ['2', '10', 'z', 'a']);
  const sortButton = panel.querySelector('[data-str-json-sort-keys]');
  assert.ok(sortButton);
  assert.equal(sortButton.getAttribute('aria-pressed'), 'false');
  fireEvent.click(sortButton);
  await waitFor(() => {
    assert.deepEqual(keysAtDepth(1), ['A', 'a', 'beta', 'nested']);
  });
  assert.equal(panel.querySelector('[data-str-json-sort-keys]').getAttribute('aria-pressed'), 'true');
  assert.deepEqual(keysAtDepth(2), ['10', '2', 'a', 'z']);
  fireEvent.click(panel.querySelector('[data-str-json-sort-keys]'));
  await waitFor(() => {
    assert.deepEqual(keysAtDepth(1), ['beta', 'A', 'a', 'nested']);
    assert.deepEqual(keysAtDepth(2), ['2', '10', 'z', 'a']);
  });
});

test('diff view compares against pasted JSON in git-style HTML', async () => {
  const { container } = mount({ a: 1 });
  const toggle = await waitFor(() => {
    const button = Array.from(container.querySelectorAll('button')).find((item) => /JSON diff|JSON 对比/.test(item.textContent || ''));
    assert.ok(button);
    return button;
  });
  fireEvent.click(toggle);
  const textarea = await waitFor(() => container.querySelector('[data-diff-input]'));
  fireEvent.change(textarea, { target: { value: '{"a":1,"b":2}' } });
  await waitFor(() => {
    const view = container.querySelector('[data-json-tree-diff]');
    assert.ok(view);
    const html = view.querySelector('[data-diff-html]');
    assert.ok(html);
    assert.ok(html.querySelector('.d2h-ins'));
    assert.match(html.textContent, /"b": 2/);
  });
  fireEvent.click(container.querySelector('[data-diff-layout="line"]'));
  await waitFor(() => {
    assert.ok(container.querySelector('[data-json-tree-diff] .d2h-file-diff'));
  });
  fireEvent.change(container.querySelector('[data-diff-input]'), { target: { value: '{bad' } });
  await waitFor(() => {
    assert.ok(container.querySelector('[data-diff-error]'));
  });
  fireEvent.change(container.querySelector('[data-diff-input]'), { target: { value: '{"a":1}' } });
  await waitFor(() => {
    assert.ok(container.querySelector('[data-diff-identical]'));
  });
});

test('diff view ignores object key order by default and can show reorderings', async () => {
  const { container } = mount({ a: 1, b: { x: 10, y: 20 } });
  const toggle = await waitFor(() => {
    const button = Array.from(container.querySelectorAll('button')).find((item) => /JSON diff|JSON 对比/.test(item.textContent || ''));
    assert.ok(button);
    return button;
  });
  fireEvent.click(toggle);
  const textarea = await waitFor(() => container.querySelector('[data-diff-input]'));
  fireEvent.change(textarea, { target: { value: '{"b":{"y":20,"x":10},"a":1}' } });
  await waitFor(() => {
    assert.ok(container.querySelector('[data-diff-identical]'));
  });
  assert.equal(container.querySelector('[data-diff-ignore-order]').getAttribute('data-diff-ignore-order'), 'true');
  fireEvent.click(container.querySelector('[data-diff-ignore-order]'));
  await waitFor(() => {
    const html = container.querySelector('[data-diff-html]');
    assert.ok(html);
    assert.ok(html.querySelector('.d2h-del'));
    assert.ok(html.querySelector('.d2h-ins'));
  });
  assert.equal(container.querySelector('[data-diff-ignore-order]').getAttribute('data-diff-ignore-order'), 'false');
});
