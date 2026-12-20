import test from 'node:test';
import assert from 'node:assert/strict';
import { setupUi, createViewer } from './ui-setup.mjs';

const { React, rtl, createDshPlugin } = await setupUi();
const { render, screen, fireEvent, cleanup, within, waitFor } = rtl;
const { readAllPages, fsReadPageUrl } = await import('../src/client/dsh-plugin.js');

const originalFetch = globalThis.fetch;

function jsonResponse(status, payload) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => payload,
  };
}

test('readAllPages stitches fs.readPage pages until eof and reports progress', async () => {
  const calls = [];
  const pages = {
    0: { kind: 'text', text: '{"a":1}\n{"a":2}\n', offset: 0, nextOffset: 16, eof: false, size: 24, mtimeMs: 1700000000000 },
    16: { kind: 'text', text: '{"a":3}\n', offset: 16, nextOffset: 24, eof: true, size: 24, mtimeMs: 1700000000000 },
  };
  globalThis.fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    calls.push({ url, method: init.method, headers: init.headers, body });
    return jsonResponse(200, { ok: true, value: pages[body.offset] });
  };
  try {
    const progress = [];
    const result = await readAllPages(
      { sessionId: 'session-1', cwd: 'D:/work', repoRoot: '' },
      'D:/work/big.jsonl',
      undefined,
      (item) => progress.push(item),
    );
    assert.equal(result.text, '{"a":1}\n{"a":2}\n{"a":3}\n');
    assert.equal(result.size, 24);
    assert.equal(result.mtimeMs, 1700000000000);
    assert.equal(fsReadPageUrl(), 'http://localhost/sidebar/api/fs.readPage');
    assert.deepEqual(
      calls.map((call) => call.body),
      [
        { sessionId: 'session-1', cwd: 'D:/work', path: 'D:/work/big.jsonl', offset: 0 },
        { sessionId: 'session-1', cwd: 'D:/work', path: 'D:/work/big.jsonl', offset: 16 },
      ],
    );
    assert.ok(
      calls.every(
        (call) =>
          call.url === 'http://localhost/sidebar/api/fs.readPage' &&
          call.method === 'POST' &&
          call.headers['content-type'] === 'application/json',
      ),
    );
    assert.deepEqual(
      progress.map((item) => [item.loaded, item.total, item.pages]),
      [
        [16, 24, 1],
        [24, 24, 2],
      ],
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('readAllPages surfaces host errors, rejects non-advancing pages and honours abort', async () => {
  let fetchCalls = 0;
  globalThis.fetch = async () => {
    fetchCalls += 1;
    return jsonResponse(413, { ok: false, error: { code: 'too-large', message: 'page limit reached' } });
  };
  try {
    await assert.rejects(
      () => readAllPages({ sessionId: 's' }, 'D:/work/big.json', undefined),
      (error) => error.code === 'too-large' && /page limit reached/.test(error.message),
    );
    assert.equal(fetchCalls, 1);

    globalThis.fetch = async () => jsonResponse(200, { ok: true, value: { text: 'x', nextOffset: 0, eof: false, size: 2 } });
    await assert.rejects(
      () => readAllPages({ sessionId: 's' }, 'D:/work/big.json', undefined),
      /did not advance/,
    );

    fetchCalls = 0;
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(
      () => readAllPages({ sessionId: 's' }, 'D:/work/big.json', controller.signal),
      (error) => error.name === 'AbortError',
    );
    assert.equal(fetchCalls, 0, 'an already aborted request must not fetch');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('small fsRead content renders through without calling fs.readPage', async () => {
  globalThis.fetch = async () => {
    throw new Error('fs.readPage must not be requested for a small file');
  };
  const viewer = createViewer(createDshPlugin);
  try {
    const View = viewer.SidebarJsonViewer;
    render(
      React.createElement(View, {
        content: '{"hello":1}',
        path: 'D:/tmp/small.json',
        scope: { sessionId: 'ui-small' },
        size: 11,
        mtimeMs: 1,
        visible: true,
        onReload: () => {},
      }),
    );
    await screen.findByRole('tree');
    assert.ok(screen.getByText('"hello"'));
  } finally {
    cleanup();
    viewer.dispose();
    globalThis.fetch = originalFetch;
  }
});

test('largeFile pages the whole document only while visible and then renders JSONL', async () => {
  const calls = [];
  const pages = {
    0: { kind: 'text', text: '{"a":1}\n{"a":2}\n', offset: 0, nextOffset: 16, eof: false, size: 24, mtimeMs: 1700000000000 },
    16: { kind: 'text', text: '{"a":3}\n', offset: 16, nextOffset: 24, eof: true, size: 24, mtimeMs: 1700000000000 },
  };
  globalThis.fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    calls.push({ url, body, signal: init.signal });
    await new Promise((resolve) => setTimeout(resolve, 0));
    return jsonResponse(200, { ok: true, value: pages[body.offset] });
  };
  const viewer = createViewer(createDshPlugin);
  try {
    const View = viewer.SidebarJsonViewer;
    const props = {
      content: undefined,
      largeFile: { size: 24, reason: 'size' },
      size: 24,
      path: 'D:/tmp/sample.jsonl',
      scope: { sessionId: 'ui-large', cwd: 'D:/tmp' },
      visible: false,
      onReload: () => {},
    };
    const { rerender } = render(React.createElement(View, props));
    assert.equal(calls.length, 0, 'parked tabs must not start paging');
    assert.ok(screen.getByRole('status'));

    rerender(React.createElement(View, { ...props, visible: true }));
    await waitFor(() => assert.ok(screen.getByRole('tree')));
    assert.deepEqual(
      calls.map((call) => call.body),
      [
        { sessionId: 'ui-large', cwd: 'D:/tmp', path: 'D:/tmp/sample.jsonl', offset: 0 },
        { sessionId: 'ui-large', cwd: 'D:/tmp', path: 'D:/tmp/sample.jsonl', offset: 16 },
      ],
    );
    assert.ok(calls.every((call) => call.url === 'http://localhost/sidebar/api/fs.readPage'));
    assert.ok(calls.every((call) => call.signal instanceof AbortSignal));
    assert.ok(screen.getByText(/7 nodes/));
    const tree = screen.getByRole('tree');
    assert.ok(within(tree).getAllByText('"a"').length > 0);

    rerender(React.createElement(View, { ...props, visible: false }));
    assert.equal(calls.length, 2, 're-rendering an already loaded document must not refetch');
    rerender(React.createElement(View, { ...props, visible: true }));
    assert.equal(calls.length, 2, 'showing a cached loaded document must not refetch');
  } finally {
    cleanup();
    viewer.dispose();
    globalThis.fetch = originalFetch;
  }
});

test('largeFile load failure shows an error with retry', async () => {
  let fail = true;
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push(JSON.parse(init.body));
    if (fail) return jsonResponse(500, { ok: false, error: { code: 'fs-error', message: 'disk offline' } });
    return jsonResponse(200, {
      ok: true,
      value: { kind: 'text', text: '{"ok":true}', offset: 0, nextOffset: 11, eof: true, size: 11, mtimeMs: 1 },
    });
  };
  const viewer = createViewer(createDshPlugin);
  try {
    const View = viewer.SidebarJsonViewer;
    render(
      React.createElement(View, {
        largeFile: { size: 11, reason: 'line' },
        size: 11,
        path: 'D:/tmp/broken.json',
        scope: { sessionId: 'ui-error' },
        visible: true,
        onReload: () => {},
      }),
    );
    const alert = await screen.findByRole('alert');
    assert.match(alert.textContent, /disk offline/);
    assert.equal(calls.length, 1);

    fail = false;
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    await screen.findByRole('tree');
    assert.ok(screen.getByText('"ok"'));
    assert.equal(calls.length, 2);
    assert.equal(calls[1].offset, 0);
  } finally {
    cleanup();
    viewer.dispose();
    globalThis.fetch = originalFetch;
  }
});
