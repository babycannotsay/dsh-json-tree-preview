# dsh-json-tree-preview

[中文说明](README.zh-CN.md)

Open a `.json`, `.jsonc`, `.json5`, `.jsonl` or `.ndjson` file in the DeepSeek Harness right sidebar and read it as a **collapsible tree** instead of a wall of text. Files that cannot be parsed show a parse-error card with the parser message, line/column and the offending line with a caret. JSON Lines files render one node per non-empty line. **JSON files larger than 5 MiB can be opened too**: the adapter pages the whole file through the host's paging endpoint before handing it to the viewer (see [Large files](#large-files)).

> Something awkward, or a feature you wish existed? [Share feedback or an idea](https://github.com/babycannotsay/json-tree-kit/issues/new/choose) in the viewer's main repo — or drop by [Discussions](https://github.com/babycannotsay/json-tree-kit/discussions) if you're not sure it's a bug. That repo also has the full feature notes and a no-install [live demo](https://babycannotsay.github.io/json-tree-kit/).

## Screenshots

| Tree view | JSONPath query |
| --- | --- |
| ![Tree view](assets/screenshot-tree.png) | ![JSONPath query](assets/screenshot-jsonpath.png) |

| Table view | JSON diff |
| --- | --- |
| ![Table view](assets/screenshot-table.png) | ![JSON diff](assets/screenshot-diff.png) |

| Source editor | Plugins panel |
| --- | --- |
| ![Source editor](assets/screenshot-source.png) | ![Plugins panel](assets/screenshot-plugins.png) |

## Features

This package is the DSH adapter around the upstream [json-tree-kit](https://github.com/babycannotsay/json-tree-kit) viewer. The highlights are below; the full feature reference (every view option, tool and limit) is in [docs/features.md](docs/features.md), and the platform-level plugin docs live in `json-tree-kit`'s README.

- **Views**: a read-only tree view with virtual scrolling, rainbow brackets, expand controls and key sorting; a table view for arrays of objects; a JSON diff in text and tree mode; and a source editor when the host provides one.
- **Search and query**: filter across keys / values / paths (case sensitivity, regex), and JSONPath queries with filters, functions, merged results and table output.
- **Inspect and validate**: selected-value analysis (escapes, HTML entities, Base64, JWT, timestamps, embedded JSON), JSON Schema validation, key-info templates and type generation.
- **Export**: pretty or compact JSON, JSONL, NDJSON, YAML, plus CSV / TSV for array and table output; copy or download.
- **DSH-specific**: the host-native DSH source editor, the JSON Paste sidebar tab, large-file paging through `dsh-better-sidebar`, and 18 toggleable built-in plugins alongside trusted local plugin scripts.

## Large files

In `dsh-better-sidebar`'s sidebar file preview, **JSON / JSONC / JSON5 / JSONL / NDJSON files larger than 5 MiB or with an overlong line can be opened as well**. The host marks these files as `largeFile` and withholds the body; the adapter then pages them sequentially from offset 0 through `POST sidebar/api/fs.readPage` until `eof`, joins every page verbatim into the complete text and hands it to the same parsing, tree-building and viewing pipeline as an ordinary file. Tree view, search, table view, JSONPath and export therefore work for large files too.

- Paging starts only while the tab is `visible`; hiding the tab aborts an in-flight request and the read restarts when the tab becomes visible again. While loading, progress shows loaded / total size; on failure an error message and a **Retry** button are shown.
- This is “page through everything first, then parse the whole document”, **not streaming view**; all text and the parsed tree live in memory. The larger the file, the higher the open time and memory use, so very deep or very large documents can still be slow. The practical limit depends on the host and available machine memory.
- Files at or below the threshold that are not marked `largeFile` keep using the host's regular `fsRead` content path and never call the paging endpoint.
- This paging path applies to the `dsh-better-sidebar` integration that provides the `largeFile` preview metadata described above; other hosts (for example a document-preview-only integration) that only pass content are bound by their own size limits.

## Install

```bash
npm install -g dsh-json-tree-preview      # or install it through the DSH plugin manager
```

Then enable `dsh-json-tree-preview` in the plugin manager and refresh the GUI.

## How it plugs in

The client module registers itself with whichever preview extension points exist in the running app:

- `dsh-better-sidebar` — `ctx.betterSidebar.registerFileViewer({ exts: EXTENSIONS, priority: 50, fetchStrategy: 'fsRead' })`, where `EXTENSIONS` is `['json','jsonc','json5','jsonl','ndjson']`. This is what renders the tree in the right sidebar file preview. Files up to better-sidebar's editable limit arrive as `content`; larger files (reported as `largeFile`, over 5 MiB or with an overlong line) are paged by the adapter through `POST sidebar/api/fs.readPage` until `eof`, joined into the full text and handed to the same viewer, so large JSON/JSONL files render instead of an empty document (see [Large files](#large-files)). When the service also exposes `registerTab`, the plugin registers a **JSON Paste** custom sidebar tab for viewing pasted JSON without opening a file.
- `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` — `ctx.documentPreviews.register(...)` plus a `sidebar.right.tab.document` slot body, so the tree also works in hosts that use the built-in document preview.

Each integration is declared with Cordis optional dependency injection (`ctx.inject(['documentPreviews'], ...)` and `ctx.inject(['betterSidebar'], ...)`). Its callback runs only while that service is available, registers the viewer idempotently, and releases every registration through `scope.effect(...)` when the service or plugin unloads; there is no polling timer, so the plugin also activates when only one of them is present.

## Local plugin scripts

Open any JSON or JSONL file in the viewer and use **More tools → Plugins**. Click **Add plugin script…**, confirm the trust prompt, and choose a local `.js` file. The file text is stored in `localStorage` under `dsh-json-tree:plugins:v1`; enabled scripts are injected once per page when the first JSON viewer mounts and re-activated with a fresh `core` for every JSON view. Pick a file with the same name again to replace its saved text (its enabled/disabled state is kept), toggle it with the checkbox or remove it with `×`. Load, runtime and activation errors are shown next to the script name, and a browser-storage write failure is reported in the panel. Local scripts run with full page privileges — only load trusted code.

All built-in features are plugins too. The 18 of them live in the standalone npm package `json-tree-kit` (declared as `^0.1.8`) as separate ES modules under `plugins/*.js`, and activate through the same plugin kernel and `core` API as local scripts. This adapter imports `createJsonTree` from `json-tree-kit` and passes `excludePlugins: ['source-editor']` plus `extraPlugins: [dshSourceEditor]`, so the core textarea source editor is replaced by the host-native DSH TextEditor implementation in `src/client/dsh-source-editor.js`. It also sets `storageKeyPrefix: 'dsh-json-tree:'` and `globalName: 'DshJsonTree'`, so local plugin scripts still call `window.DshJsonTree.register(...)` and plugin state/templates remain under `dsh-json-tree:` keys in `localStorage`. The plugin list, the shared result dock (`core.results`), the `core.setFindMode('filter' | 'query')` helper, the `window.DshJsonTree.register(...)` interface and the concrete plugin ids are documented in the `json-tree-kit` README and type declarations.

## Syntax tolerance

Strict `JSON.parse` first. If that fails and the file is `.jsonc` / `.json5`, `jsonc-parser` accepts comments and trailing commas, and `json5` (if the JSONC parse still fails) accepts JSON5 syntax such as unquoted keys, single-quoted strings, hex numbers, and `Infinity` / `NaN`. Files that still fail show the parser message, line/column, and the offending line with a caret.

`.jsonl` / `.ndjson` files are parsed as JSON Lines: each non-empty line is one JSON document (using the same tolerant parser, so JSONC/JSON5-style comments and trailing commas also work per line), and the result is an array of those line values. Blank lines are skipped. If a line fails to parse, the error card names that line (`Line N: …`) with the original file line and column and caret position.

## Limitations

- **Format and parsing**: parsing, tree building and table sorting / filtering happen in memory without streaming; virtual scrolling only optimizes rendering, so very large or deeply nested documents can still be slow or memory-heavy. Large files are paged first and then parsed in full (see [Large files](#large-files)).
- **Interface language**: only Chinese and English are built in; other language tags fall back to English.
- **JSONPath**: a supported subset — no arithmetic, date functions or arbitrary scripts, and per-query limits apply; custom functions come only from the host (`jsonPathFunctions` / `core.jsonpath`).
- **JSON diff**: text mode is a line diff; very large documents fall back to changes-only hunks, and large patches show a summary.
- **JSON Schema**: JSON Schema only (no YAML), local `$ref` only, and `unevaluatedProperties` / `unevaluatedItems` are ignored with a warning.
- **Export and type generation**: CSV / TSV, YAML and TypeScript / JSON Schema type generation are simplified built-in implementations; type generation describes only the current sample.
- **Plugin scripts**: local plugin scripts and `extraPlugins` run with full page privileges; only load trusted code.

Exact thresholds, workarounds and the full list of limitations are in [docs/features.md](docs/features.md#limitations).

## Files

| File | Purpose |
| --- | --- |
| `src/client/dsh-plugin.js` | DSH adapter: creates `json-tree-kit` via `createJsonTree(...)` and registers document previews, sidebar file viewer, JSON Paste tab, locale service and optional `betterSidebar`/`documentPreviews` integrations. |
| `src/client/dsh-source-editor.js` | Host-native source editor injected as an extra plugin; keeps DSH TextEditor loading, `sidebar/api/fs.read` and `onSourceSaved` integration. |
| `src/client/react-dom-client-stub.js` | Build-time alias for `react-dom/client`; the adapter never calls standalone `mount()`, so the bundle only requires host React. |
| `src/client/index.js` | ES-module entrypoint exporting `createClient`; the build wrapper registers it with the host module loader. |
| `lib/client.js` | Generated esbuild bundle (React external, host module loader wrapper) containing the adapter, DSH source editor and `json-tree-kit`; this is the `./client` export. |
| `scripts/build-plugins.mjs` | esbuild build script for `lib/client.js`; `--check` compares the generated output without writing. |
| `types/api.d.ts` | TypeScript declarations for local plugin scripts: the `Window.DshJsonTree` global API, `PluginFeature` and `PluginCore`. Exported through the package `types` field; `engines.dsh` declares the supported DSH range, and no `@types/react` is required. |
| `tests/*.test.mjs` | Node test-runner tests: adapter invariants, generated-bundle module-loader smoke test, and jsdom + React Testing Library component tests for tree, search, table view, plugin panel, source mode, paste/JSON Paste tab, schema warnings, column resizing, JSONPath query / generator, key info templates and variables, feature pack and large-file paging. Core model/kernel tests live in `json-tree-kit`. |
| `tests/ui-setup.mjs` | jsdom + React Testing Library bootstrap and mock host registrations used to mount the adapter-registered components. |
| `index.js` | Host half (no services yet). |
| `cordis.patch.yml` | Bundle patch that inserts this plugin. |
| `locale/en.json`, `locale/zh.json` | Plugin catalog title and description. |
| `icon.svg` | Plugin icon. |
| `assets/screenshot-*.png`, `screenshots.json` | Feature screenshots and the screenshot gallery manifest. |
| `examples/orbit-coffee*.json` | Demo data used in the screenshots: `orbit-coffee.json`, and `orbit-coffee-next.json` for the JSON diff. |
| `examples/sample-plugin.js` | Example local plugin to pick from the Plugins panel (toolbar, row action and keybinding). |

The dependency in `package.json` points at the published `json-tree-kit` npm version (`^0.1.8`). After changing `json-tree-kit`, publish a new version, update the dependency in this directory and rebuild the adapter bundle so it uses the updated core. For local debugging you can temporarily use `pnpm link` against a checkout, but keep a registry version specifier in commits.

## Publishing

```bash
cd .dsh-plugins/json-tree-preview
npm publish --access public
```
