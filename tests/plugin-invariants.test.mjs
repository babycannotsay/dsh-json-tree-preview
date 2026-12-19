import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (name) => readFileSync(join(root, name), 'utf8');
const app = read('src/client/app.js');
const kernel = read('src/client/plugin-kernel.js');
const bundle = read('lib/client.js');
const pkg = JSON.parse(read('package.json'));

test('EN and ZH locale dictionaries expose the same keys', async () => {
  const { EN: en, ZH: zh } = await import(pathToFileURL(join(root, 'src/client/i18n.js')).href);
  assert.deepEqual(Object.keys(en).sort(), Object.keys(zh).sort());
  for (const key of [
    'pluginTrustConfirm', 'editorUnavailable', 'pluginsHint',
    'tableBackLevel', 'tableOpenSubtable', 'tablePin', 'tableUnpin', 'tableMoveColumn',
    'tableColumnsTruncated',
  ]) {
    assert.equal(typeof en[key], 'string');
    assert.equal(typeof zh[key], 'string');
  }
});

test('built-in plugins are self-contained ESM modules with localized metadata', async () => {
  const dir = join(root, 'plugins');
  const files = readdirSync(dir).filter((name) => name.endsWith('.js'));
  assert.ok(files.length >= 15, 'expected all bundled feature plugins to be present (got ' + files.length + ')');
  for (const required of ['query.js', 'export.js', 'strings.js', 'diff.js']) {
    assert.ok(files.includes(required), required + ' plugin missing');
  }
  for (const name of files) {
    const src = readFileSync(join(dir, name), 'utf8');
    assert.match(src, /export default\s*\{/, name + ' default export');
    assert.match(src, /title:\s*\{\s*zh:/, name + ' title');
    assert.match(src, /description:\s*\{\s*zh:/, name + ' description');
    assert.doesNotMatch(src, /\b(titleEn|descriptionEn)\b/, name + ' legacy metadata');
    const mod = await import(pathToFileURL(join(dir, name)).href);
    assert.equal(typeof mod.default.activate, 'function', name + ' activate');
    assert.equal(typeof mod.default.title.zh, 'string', name + ' localized title');
    assert.equal(typeof mod.default.description.zh, 'string', name + ' localized description');
  }
});

test('plugin features are bundled without runtime script injection or polling', () => {
  assert.doesNotMatch(bundle, /setInterval\(/);
  assert.match(app, /ctx\.inject\(\['documentPreviews'\]/);
  assert.match(app, /ctx\.inject\(\['betterSidebar'\]/);
  assert.match(bundle, /ctx\.inject\(\["documentPreviews"\]/);
  assert.match(bundle, /ctx\.inject\(\["betterSidebar"\]/);
  assert.match(bundle, /API_VERSION = 3/);
  assert.match(bundle, /core\.filters = \{/);
});

test('plugin styles are component-owned, not injected into document head', () => {
  for (const name of ['copy-value', 'search', 'source-editor', 'table-view']) {
    const src = read('plugins/' + name + '.js');
    assert.doesNotMatch(src, /document\.head\.appendChild\(style\)|STYLE_ID|createElement\('style'\)/, name);
    assert.match(src, /core\.styles\.add\(/, name);
  }
});

test('source editor forwards toolbar state without private mode rewrite', () => {
  const src = read('plugins/source-editor.js');
  assert.doesNotMatch(src, /mode:\s*'edit'/);
  assert.match(src, /available:\s*\(\)\s*=>\s*editorCapabilities\(\)\.ok/);
});

test('package version is compiled into the generated bundle', () => {
  assert.equal(pkg.version, '1.6.1');
  assert.match(bundle, new RegExp('VERSION = "' + pkg.version.replace(/\./g, '\\.') + '"'));
  assert.ok(existsSync(join(root, 'lib/client.js')));
  assert.equal(existsSync(join(root, 'client.js')), false, 'no hand-maintained root client bundle');
});

test('tree transforms are host-owned and survive sidebar remounts', () => {
  assert.match(kernel, /'treeTransforms'/);
  assert.match(kernel, /core\.treeTransforms\s*=\s*\{\s*add:\s*\(transform\)\s*=>\s*\{[\s\S]{0,240}registerEntry\('treeTransforms'/);
  assert.doesNotMatch(kernel, /core\.treeTransforms\s*=\s*\{\s*add:\s*\(transform\)\s*=>\s*\{[\s\S]{0,240}\blive\(\)/);
  assert.match(app, /pluginUi\.treeTransforms/);
});

test('rainbow brackets colours braces by nesting depth', () => {
  const src = read('plugins/rainbow-brackets.js');
  assert.match(src, /id:\s*'rainbow-brackets'/);
  assert.match(src, /core\.styles\.add\(/);
  assert.match(src, /data-depth/);
  assert.match(src, /data-bracket-depth/);
  assert.match(read('src/client/bundled-plugins.js'), /rainbow-brackets\.js/);
  const table = read('plugins/table-view.js');
  assert.match(table, /data-bracket-depth/);
});

test('expand controls are merged into one compact plugin menu', () => {
  const names = readdirSync(join(root, 'plugins'));
  assert.ok(names.includes('expand-controls.js'));
  assert.equal(names.includes('expand-collapse.js'), false);
  assert.equal(names.includes('expand-level.js'), false);
  const src = read('plugins/expand-controls.js');
  for (const label of ['全部展开', '全部折叠', '展开到']) assert.match(src, new RegExp(label));
  assert.match(src, /expandControls/);
});

test('table view expands object columns, opens nested subtables and supports pinned/reordered columns', () => {
  const src = read('plugins/table-view.js');
  assert.match(src, /buildTableModel/);
  assert.match(src, /onOpenChild/);
  assert.match(src, /toggleColumnPinned/);
  assert.match(src, /moveColumnWithinGroup/);
  assert.match(src, /tableMoveColumn/);
  assert.match(src, /data-subtable/);
  const model = read('src/table-model.js');
  assert.match(model, /export function buildTableModel/);
  assert.match(model, /export function toggleColumnPinned/);
});

test('table view exposes a row icon that enters table mode for object-array nodes', () => {
  const kernel = read('src/client/plugin-kernel.js');
  const src = read('plugins/table-view.js');
  assert.match(kernel, /enterView:\s*\(viewId,\s*targetNodeId\)/);
  assert.match(app, /enterView\(viewId,\s*targetNodeId\)/);
  assert.match(app, /setActiveViewId\(viewId\)/);
  assert.match(src, /id:\s*'table-view-row'/);
  assert.match(src, /isObjectArray\(tree,\s*node\)/);
  assert.match(src, /core\.enterView\('table',\s*node\.id\)/);
  assert.match(src, /table-rowbtn/);
});
