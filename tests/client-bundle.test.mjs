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
  const ctx = {
    locale: {
      register(namespace, lang, messages) {
        registered.push([namespace, lang, messages]);
        return () => {};
      },
      bind() { return (key) => key; },
    },
    slots: { inject() { return () => {}; }, register() { return () => {}; } },
    effect(run) { run(); },
  };
  app.apply(ctx);
  assert.equal(registered.length, 2);
  assert.deepEqual(registered.map((entry) => entry[1]).sort(), ['en', 'zh']);
});
