import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (rel) => readFileSync(join(root, rel), 'utf8');

test('adapter depends on json-tree-kit and ships no copied core modules', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.ok(pkg.dependencies && pkg.dependencies['json-tree-kit'], 'json-tree-kit dependency declared');
  assert.doesNotMatch(pkg.dependencies['json-tree-kit'], /^(?:file|link|workspace):/, 'dependency must be a published version, not a local path');
  assert.match(pkg.dependencies['json-tree-kit'], /^\^?\d+\.\d+\.\d+(?:[-+].*)?$/);
  assert.deepEqual(
    readdirSync(join(root, 'src/client')).sort(),
    ['dsh-plugin.js', 'dsh-source-editor.js', 'index.js', 'react-dom-client-stub.js']
  );
  assert.equal(existsSync(join(root, 'plugins')), false, 'core plugins live in json-tree-kit');
  assert.equal(existsSync(join(root, 'src/tree-model.js')), false, 'core models live in json-tree-kit');
  assert.equal(existsSync(join(root, 'src/client/app.js')), false, 'viewer implementation lives in json-tree-kit');
  for (const file of pkg.files) {
    if (file.includes('*')) continue;
    assert.ok(existsSync(join(root, file)), 'package file exists: ' + file);
  }
});

test('adapter wires json-tree-kit into DSH services', () => {
  const src = read('src/client/dsh-plugin.js');
  assert.match(src, /from\s+['"]json-tree-kit['"]/);
  for (const token of [
    'createJsonTree',
    "excludePlugins: ['source-editor']",
    'extraPlugins: [dshSourceEditor]',
    "storageKeyPrefix: 'dsh-json-tree:'",
    "globalName: 'DshJsonTree'",
    'setLocaleService',
    'documentPreviews',
    'betterSidebar',
    'sidebar.right.tab.document',
    'registerFileViewer',
    'registerTab',
    'app.JsonTreeBody',
    'app.SidebarJsonViewer',
    'app.JsonPasteTab',
    'largeFile',
    'sidebar/api/fs.readPage',
  ]) {
    assert.ok(src.includes(token), 'adapter wiring missing: ' + token);
  }
});

test('DSH source editor keeps host integration and core theme variables', () => {
  const src = read('src/client/dsh-source-editor.js');
  for (const token of [
    "id: 'source-editor'",
    '__dshJsonTreeEditorExports__',
    'sidebar/bundle/editor.js',
    'sidebar/api/fs.read',
    "viewerId: 'code'",
    '--jt-label-tertiary',
    '--jt-state-error-primary',
    'onSourceSaved',
  ]) {
    assert.ok(src.includes(token), 'DSH source editor missing: ' + token);
  }
  assert.doesNotMatch(src, /--dsw-alias-/);
});

test('built bundle contains the adapter and the standalone viewer', () => {
  const bundle = read('lib/client.js');
  for (const token of [
    'dsh-json-tree-preview',
    'json-tree-kit',
    '--jt-bg-base',
    '__dshJsonTreeEditorExports__',
    'sidebar/api/fs.read',
    'sidebar/api/fs.readPage',
    'data-json-tree-file-loading',
  ]) {
    assert.ok(bundle.includes(token), 'bundle missing: ' + token);
  }
  assert.doesNotMatch(bundle, /\.dsh-json-tree-/);
});
