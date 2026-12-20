import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = readFileSync(join(root, 'lib/client.js'), 'utf8');

test('generated client bundle boots through the host module loader', () => {
  let registration;
  const sandbox = {
    window: { __ModuleLoader__: { load(entry) { registration = entry; } } },
    setTimeout,
    clearTimeout,
  };
  vm.runInNewContext(source, sandbox, { filename: 'lib/client.js' });
  assert.ok(registration, 'module registered');
  assert.equal(registration.id, 'dsh-json-tree-preview');
  assert.equal(typeof registration.factory, 'function');

  const requested = [];
  const react = {
    createElement() {},
    memo: (component) => component,
    Fragment: 'Fragment',
    useEffect() {},
    useLayoutEffect() {},
    useCallback: (fn) => fn,
    useMemo: (fn) => fn(),
    useRef: (value) => ({ current: value }),
    useState: (value) => [typeof value === 'function' ? value() : value, () => {}],
  };
  const app = registration.factory((id) => {
    requested.push(id);
    assert.equal(id, 'react');
    return react;
  });
  assert.ok(requested.length > 0 && requested.every((id) => id === 'react'), 'only host React is required');
  assert.equal(typeof app.apply, 'function');
  assert.deepEqual(Array.from(app.inject), ['slots', 'locale']);

  const registered = [];
  const previews = [];
  const fileViewers = [];
  const tabs = [];
  const slots = [];
  const betterSidebar = {
    getFileViewers: () => fileViewers,
    registerFileViewer(definition) { fileViewers.push(definition); return () => {}; },
    registerTab(definition) { tabs.push(definition); return () => {}; },
  };
  const documentPreviews = {
    register(definition) { previews.push(definition); return () => {}; },
  };
  const locale = {
    register(namespace, lang, messages) {
      registered.push([namespace, lang, messages]);
      return () => {};
    },
    bind() { return (key) => key; },
    getLocale() { return { active: 'en' }; },
  };
  const effect = (fn) => {
    const dispose = fn();
    return dispose;
  };
  const ctx = {
    locale,
    slots: {
      inject(name, fn) { return fn(); },
      register(definition, component) { slots.push([definition, component]); return () => {}; },
    },
    effect,
    inject(deps, callback) {
      callback({
        betterSidebar,
        documentPreviews,
        effect,
        get(name) {
          if (name === 'betterSidebar') return betterSidebar;
          if (name === 'documentPreviews') return documentPreviews;
          return undefined;
        },
      });
    },
  };
  app.apply(ctx);

  assert.equal(registered.length, 2);
  assert.deepEqual(registered.map((entry) => entry[1]).sort(), ['en', 'zh']);
  assert.ok(registered.every((entry) => entry[0] === 'jsonTreeKit'));

  assert.equal(previews.length, 1);
  assert.equal(previews[0].id, 'json-tree-kit/json');
  assert.deepEqual(Array.from(previews[0].extensions), ['json', 'jsonc', 'json5', 'jsonl', 'ndjson']);
  assert.equal(typeof previews[0].title, 'function');

  assert.equal(slots.length, 1);
  assert.equal(slots[0][0].name, 'sidebar.right.tab.document');
  assert.equal(slots[0][0].key, 'json-tree-kit/json');
  assert.equal(typeof slots[0][1], 'function');

  assert.equal(fileViewers.length, 1);
  assert.equal(fileViewers[0].id, 'json-tree-kit/json');
  assert.equal(fileViewers[0].fetchStrategy, 'fsRead');
  assert.equal(typeof fileViewers[0].component, 'function');
  assert.equal(tabs.length, 1);
  assert.equal(tabs[0].id, 'json-tree-kit/json:paste');
  assert.equal(typeof tabs[0].component, 'function');
});
