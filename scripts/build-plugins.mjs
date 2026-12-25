#!/usr/bin/env node
/* Bundle src/client/*.js and its ES-module plugins into lib/client.js with
   esbuild. React stays external and is resolved from the host module loader.
   Usage: node scripts/build-plugins.mjs [--check] */
import { build } from 'esbuild';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const checkOnly = process.argv.includes('--check');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

const result = await build({
  entryPoints: [join(root, 'src', 'client', 'index.js')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['es2020'],
  external: ['react'],
  minify: true,
  alias: {
    'react-dom/client': join(root, 'src', 'client', 'react-dom-client-stub.js'),
  },
  charset: 'utf8',
  legalComments: 'none',
  define: {
    __DSH_JSON_TREE_VERSION__: JSON.stringify(String(pkg.version)),
  },
  logLevel: 'silent',
});

const code = result.outputFiles[0].text.replace(/\n$/, '');
const body = code.split('\n').map((line) => (line ? '      ' + line : '')).join('\n');
const output = `(function () {
  /* The client module loader serves a bundle under the id of the Loader row
     that owns it. A row can outlive a rename, so take the id from the request
     URL when it names one bundle; the package name is the fallback for combo
     URLs and test harnesses without a document. */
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
      var module = { exports: {} };
      var exports = module.exports;
${body}
      return module.exports.createClient();
    },
  });
})();
`;

try {
  new Function(output);
} catch (error) {
  throw new Error('Generated lib/client.js has a syntax error: ' + (error && error.message));
}

const target = join(root, 'lib', 'client.js');
if (checkOnly) {
  if (!existsSync(target)) throw new Error('lib/client.js is missing; run npm run build');
  const current = readFileSync(target, 'utf8');
  if (current !== output) {
    console.error('lib/client.js is out of date; run npm run build');
    process.exit(1);
  }
  console.log('lib/client.js is up to date');
} else {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, output);
  console.log('Built lib/client.js with esbuild (' + (output.length / 1024).toFixed(1) + ' KiB)');
}
