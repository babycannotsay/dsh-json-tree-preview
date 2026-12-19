# dsh-json-tree-preview

[中文说明](README.zh-CN.md)

Open a `.json`, `.jsonc`, `.json5`, `.jsonl` or `.ndjson` file in the DeepSeek Harness right sidebar and read it as a **collapsible tree** instead of a wall of text. Files that cannot be parsed show a parse-error card with the parser message, line/column and the offending line with a caret. JSON Lines files render one node per non-empty line.

## Screenshots

| Tree view | Search and match highlighting |
| --- | --- |
| ![Tree view](assets/screenshot-1.png) | ![Search and match highlighting](assets/screenshot-search.png) |

| Expand controls and key sorting | Table view |
| --- | --- |
| ![Expand controls and key sorting](assets/screenshot-expand.png) | ![Table view](assets/screenshot-table.png) |

| Source editor | Plugins panel |
| --- | --- |
| ![Source editor](assets/screenshot-source.png) | ![Plugins panel](assets/screenshot-plugins.png) |

## Features

- **Tree view**: per-node expand / collapse, indentation guides and colour-coded values (string / number / boolean / null). **Rainbow brackets** colour `{}` / `[]` by nesting depth in the tree view and table details, with matching open/close pairs sharing a colour.
- **Toolbar**: an **Expand controls** menu with **Expand all**, **Collapse all** and **Expand to level** (1–4), a **Sort keys** toggle (original order / ascending / descending; display only, driven by a tree transform), plus a node count / file size indicator.
- **Search**: supports scope (All / Keys / Values / Paths), case sensitivity and regular expressions, with a result list (up to 200 matches) and match counter (`3/12`). While a query is active the tree is filtered to matching nodes (ancestors stay visible for context), and matches are walked with `Enter` / `Shift+Enter`; `Ctrl`/`Cmd`+`F` focuses the search box, `Esc` clears it. The same search filter also filters table rows and JSON diff lines in the current view. The query, scope and search options are remembered per file.
- **Selection and breadcrumb**: click a key or a value to select the node. A bottom bar shows a clickable breadcrumb path (`$ › nested › deep › items › [2]`) and a **Copy path** button.
- **Keyboard navigation**: in the tree, `↑`/`↓` move selection, `Home`/`End` jump to ends, `→` expands or enters the first child, `←` collapses or jumps to the parent, `Enter`/`Space` toggle.
- **Locate in source**: the bottom bar has a button that switches to Source mode and scrolls the editor to the selected node's line.
- **State persistence**: selection, expansion state, scroll position and search state are remembered per file while the page is open; the Tree / Source mode choice is remembered too. Expansion state additionally survives reloads in `localStorage` (schema `version: 2`, up to 5000 container ids; a `truncated` flag records when a very large view had to be capped). Legacy array values written by older versions are still readable.
- **Copy value**: hover any row to reveal a copy button on the right; it copies the primitive without quotes, or the whole subtree as pretty-printed JSON for objects and arrays.
- **Virtual scrolling**: only the visible window of rows is rendered, so a 10 MB / 100k-node file scrolls smoothly.
- **Long string wrapping**: long string values wrap onto multiple lines instead of being truncated with an ellipsis; row heights are measured so virtual scrolling stays accurate.
- **Source editor mode (optional)**: when the running host exposes its editor chunk/module loader, switch the header between **Tree** and **Source** to open the JSON in the sidebar's code editor (syntax highlighting, line numbers, find, undo, `Ctrl`/`Cmd`+`S`, conflict detection). If the host does not expose that loader, the Source mode is hidden and opening it shows a localized explanation instead of breaking the viewer; tree, search, table, copy and locate features keep working. The source editor forwards the host toolbar state unchanged (it no longer rewrites the mode to `edit`) and still depends on the host's legacy editor chunk contract until a public host editor API exists.
- **Read-only tree**: the tree view is for inspection only; edits go through the host/source editor.
- **Table view for arrays of objects**: when the selected node (or root) is a non-empty array whose elements are all objects, the toolbar shows a **Table** button; the same array-of-object nodes also show a small table icon beside the node value, and clicking it selects that node and enters table view directly with the same effect as the toolbar button. Columns are the union of object keys in first-seen order, missing cells show `—`, and the table includes sticky headers, click-to-sort columns (ascending / descending / off), a row limit that can be expanded, and one-click copy of each row as pretty JSON. Object-valued columns expand recursively into dotted path columns (up to 4 levels and 100 columns; mixed object/primitive columns keep the parent value and append child columns). An object-array cell shows a small table glyph and opens a nested subtable with a back-to-parent breadcrumb while preserving the parent table state. Columns can be pinned to the left (with measured sticky offsets) and reordered by dragging the header grip, or with `Alt+←/→` on the grip; order and pinning reset when the table closes. Column widths can be dragged from the separator on each header edge (double-click to reset, or `←`/`→` on the focused separator). Other nested objects and arrays are shown as compact summaries (`{…} N fields` / `[…] N items`) with a short preview; click one to open a detail panel with syntax-highlighted pretty JSON, copy JSON, locate the node in the tree, and close with `Esc` or the backdrop.
- **JSONPath query**: the toolbar's query box evaluates a JSONPath-style expression over the current document and lists the matching nodes (path and value preview; up to the first 200 matches) in a panel. Expressions support `$.key` / bracket keys, array indexes including negative indexes, wildcards `[*]`, slices `[0:2]`, recursive descent `..key`, and filter predicates such as `[?(@.price > 10)]` with comparison operators plus `&&`, `||` and `!`. Click a result to select and reveal that node in the tree. The query is remembered per file, and syntax errors are shown inline.
- **Export / convert**: a panel under the toolbar exports the whole document as formatted or minified JSON, CSV or YAML. CSV exports arrays of objects as columns (union of keys, with quoting), arrays of arrays / arrays of values as rows, and a plain object as a two-row column/value table; JSON-only values such as nested objects are serialized into the cell. Use **Copy** or **Download**; if a browser download is unavailable the text is copied to the clipboard with a notice.
- **Selected value helpers**: when the selected node is a string or number, a panel decodes recognizable content: Base64 (UTF-8, including URL-safe and JSON payloads), URL-encoded text, embedded JSON, JWTs (header/payload with expiration state), Unix timestamps in seconds or milliseconds, and ISO dates, each with a one-click copy button. Embedded JSON (including Base64-decoded JSON and JWT payloads) is shown as a full expandable tree reusing the viewer's tree model, with sort-keys-by-character and copy full JSON buttons instead of a truncated preview.
- **Paste JSON to view**: the toolbar has a **Paste JSON** button that opens a dialog for pasting JSON text; invalid input shows the parse error inline, and valid input opens in the same viewer with **Back to file** and **Edit text** actions. While a pasted document is shown, the original file's **Source** mode is hidden until you return to the file. When the host sidebar supports custom tabs (`betterSidebar.registerTab`), a **JSON Paste** tab is also registered in the sidebar "+" menu, so JSON can be pasted and viewed directly without opening a file first; it supports editing, clearing and pasting again.
- **JSON Schema validation**: the **Schema** toolbar plugin validates the open document against a pasted or loaded JSON Schema (draft-07 / 2020-12 subset, including `dependencies` and `dependentSchemas`) and lists errors with paths; click an error to select and reveal the offending node. Schema text is remembered per file. Malformed schema definitions are rejected with a clear error, and schemas that use unsupported keywords or contain no validation constraints surface amber warnings instead of silently passing.
- **JSON diff**: the **JSON diff** view mode compares the open document with another JSON document pasted into the comparison box (formatting-insensitive). Object key order is ignored by default, so objects with the same fields in a different order compare as identical; toggle **Ignore key order** off to compare keys in their original order. Comparison is debounced while typing, and the state (comparison text, layout, scope, key-order option) is remembered per file. Results are rendered with `diff` + `diff2html` in side-by-side or unified (line) layout, full or changes-only scope, with added/removed line counts, a localized parse-error state and an identical state. Very large documents fall back to a changes-only hunk view with a notice, and extremely large patches show a summary message instead of the rendered diff. A local JSON file can be chosen or dropped onto the comparison box, and the unified patch can be copied with **Copy patch** (the tooltip explains that it is a git-style unified diff to save as `.patch` and apply with `git apply`).
- **Key info summary**: a dedicated panel extracts key fields with regular expressions (matched against normalized full paths or key names) or path expressions such as `analysis.[exact_five_arms_present|all_context_contracts_passed]` or `items[*].[price|size]` (relative root or `$`-prefixed, bracket alternatives joined with `|`, array index/wildcard selectors). Matched fields are merged upward to their lowest common ancestor and displayed as structured JSON, preserving path-expression field order, keeping full values for matched objects/arrays and omitting missing fields. The summary JSON is rendered as a compact interactive tree (expand/collapse, syntax colours and indent guides built from the main tree model and styles), and clicking a path reveals its node in the tree. The panel and each rule section start collapsed; rules can be edited per file and grouped into templates that auto-match by file name glob, root keys or root type. User templates can be created manually, saved from current rules, exported/imported as JSON and deleted; built-in templates can also be deleted (recorded in `deletedBuiltins`) and restored with one click. The active template's match conditions are displayed in the panel, with built-in conditions shown read-only as fully wrapped text; invalid expressions are flagged and skipped, and configuration is stored in `dsh-json-tree:key-summary:v1`.
- **Bundled feature plugins**: the table view for arrays of objects, search, the **Key info summary** panel, copy path / value, locate in source, the source editor, tree keyboard shortcuts, the toolbar's **Expand controls** menu, **Sort keys** and **Rainbow brackets** are all separate ES-module plugins in `plugins/*.js`, bundled into the distributed client at build time and activated through the same plugin kernel and `core` API that local scripts use. The same plugin mechanism also provides the JSONPath query box, the export/convert panel, the selected-value helpers, the git-style JSON diff view mode and JSON Schema validation. Built-in plugins can be toggled from the **Plugins** panel, which shows each plugin's localized name and description and persists only the on/off state. The Key info summary panel's rules, aggregation, interactive JSON and templates are described in its feature entry above.
- **Local plugin scripts**: the top bar has a **Plugins** entry for adding local `.js` files. Adding asks for confirmation because local scripts run with full page privileges (they can read `localStorage` and change the page), are saved in `localStorage` and run again whenever a JSON viewer opens; toggle them on or off, remove them, and see load/runtime errors in the panel. See [Local plugin scripts](#local-plugin-scripts).

## Install

```bash
npm install -g dsh-json-tree-preview      # or install it through the DSH plugin manager
```

Then enable `dsh-json-tree-preview` in the plugin manager and refresh the GUI.

## How it plugs in

The client module registers itself with whichever preview extension points exist in the running app:

- `dsh-better-sidebar` — `ctx.betterSidebar.registerFileViewer({ exts: EXTENSIONS, priority: 50, fetchStrategy: 'fsRead' })`, where `EXTENSIONS` is `['json','jsonc','json5','jsonl','ndjson']`. This is what renders the tree in the right sidebar file preview. When the service also exposes `registerTab`, the plugin registers a **JSON Paste** custom sidebar tab for viewing pasted JSON without opening a file.
- `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` — `ctx.documentPreviews.register(...)` plus a `sidebar.right.tab.document` slot body, so the tree also works in hosts that use the built-in document preview.

Each integration is declared with Cordis optional dependency injection (`ctx.inject(['documentPreviews'], ...)` and `ctx.inject(['betterSidebar'], ...)`). Its callback runs only while that service is available, registers the viewer idempotently, and releases every registration through `scope.effect(...)` when the service or plugin unloads; there is no polling timer, so the plugin also activates when only one of them is present.

## Local plugin scripts

Open any JSON or JSONL file in the viewer and click **Plugins** at the right side of the top bar (the tree toolbar and table view offer the same entry in hosts without the sidebar wrapper). Click **Add plugin script…**, confirm the trust prompt, and choose a local `.js` file. The file text is stored in `localStorage` under `dsh-json-tree:plugins:v1`; enabled scripts are injected once per page when the first JSON viewer mounts, and every JSON view activates their features with a fresh `core` when it opens. Pick a file with the same name again to replace its saved text (its enabled/disabled state is kept); toggle it with the checkbox or remove it with `×`. Load, runtime and activation errors are shown next to the script name, and a browser-storage write failure is reported in the panel so you know the plugin will not survive a refresh.

The table view, search, key info summary, copy actions, locate-in-source, source editor, tree navigation shortcuts, expand controls, key sorting and rainbow brackets are themselves plugin features: the table registers a `viewModes` entry (`table`) and a `rowActions` entry (`table-view-row`) that calls `core.enterView('table', node.id)`; search registers `toolbar` + `panels` entries (`search`), drives filtering through `core.filters.add`, and registers the `search-focus` keybinding (`Ctrl`/`Cmd`+`F`); the key info summary registers a `panels` entry (`key-summary`) and reveals a node with `core.selectPath` when a hit is clicked; copy path / value register `footer` / `rowActions` entries (`copy-path` / `copy-value`); locate-in-source registers a `footer` entry (`locate-source`); the source editor registers a `modes` entry (`source`, with `available` capability detection); shortcuts register `keybindings` entries for tree navigation (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End`/`Enter`/`Space`); expand controls register one `toolbar` entry (`expand-controls`) with a compact menu for expand all, collapse all and expand to level; key sorting registers a `toolbar` entry plus a `core.treeTransforms` transform (`sort-keys`), and rainbow brackets only registers CSS through `core.styles.add` to colour brackets by nesting depth (`rainbow-brackets`). The JSONPath query registers `toolbar` (`query-box`) + `panels` (`query-results`), clicking a match calls `core.selectPath`; export/convert registers `panels` (`export-bar`), selected-value helpers register `panels` (`strings-panel`), and JSON diff registers a `viewModes` entry (`diff`) using `context.exit()`. Local scripts register their own features through the same `window.DshJsonTree.register(...)` interface.

### Bundled feature plugins

Each built-in feature lives in its own ES module under `plugins/*.js`, imported by `src/client/bundled-plugins.js` (for example `plugins/table-view.js` and `plugins/search.js`). No built-in feature injects a `<script>` tag or polls for the host mount; plugins register their CSS through `core.styles.add(...)`, so the viewer owns the styles in its React tree and removes them when the plugin is disabled. The client itself is split into ES modules under `src/client/` (UI in `app.js`, constants, CSS, locale dictionaries, utilities and the plugin import list), with pure tree logic in `src/tree-model.js`, the table column/sort/order model in `src/table-model.js`, the key summary rule/template/evaluation model in `src/key-summary-model.js` (built-in templates in `src/key-summary-templates.js`), the query/export/strings/diff pure models in `src/client/query-model.js`, `export-model.js`, `strings-model.js` and `diff-model.js`, and the expansion reducer in `src/expansion-state.js`. `scripts/build-plugins.mjs` bundles `src/client/index.js` with esbuild (React stays external and is required from the host module loader), wraps the result for `__ModuleLoader__`, and writes the single self-contained `lib/client.js`, which is the package's `./client` export. Built-in plugins are listed in the **Plugins** panel with a **Built-in** badge and can be enabled or disabled; each declares localized metadata as objects such as `title: { zh: '搜索', en: 'Search' }` and `description: { zh: '…', en: '…' }`, which the panel registers in the active locale (legacy string `title` / `titleEn` metadata from local scripts is still accepted). Only their on/off state is stored, in `localStorage` under `dsh-json-tree:bundled-plugins:v1`. The Key info summary panel keeps its user templates, per-file rules and deleted-built-in records in `dsh-json-tree:key-summary:v1`. Local scripts added from the panel are stored separately, with their source code, under `dsh-json-tree:plugins:v1`, and can still be removed. Edit a source or plugin module, then run `npm run build` to regenerate `lib/client.js`; `npm run verify` checks that the bundle is current and runs the tests. Component-level UI tests run in jsdom with React Testing Library (`tests/ui.test.mjs`, bootstrapped by `tests/ui-setup.mjs`) and cover tree expansion/selection, search, table view, the plugin panel, key info summary and source-mode switching; `tests/feature-pack-ui.test.mjs` covers the JSONL parse error card, JSONPath query, export bar, string decoder and diff view; run just those with `npm run test:ui`.

The script calls `window.DshJsonTree.register(...)` synchronously (at top level, not inside a timer or `activate`). It receives a per-viewer `core` object:

```js
window.DshJsonTree.register({
  id: 'my-plugin',
  title: { zh: '我的插件', en: 'My plugin' },
  description: { zh: '在工具栏添加复制路径按钮', en: 'Adds a copy-path button to the toolbar' },
  activate(core) {
    const offButton = core.toolbar.add({
      id: 'copy-selected-path',
      label: 'Copy path',
      title: 'Copy the selected node path',
      onClick(core) { core.copy(core.getSelectedPath() || '$'); },
    });
    core.rowActions.add({
      id: 'row-copy-value',
      label: 'V',
      title: 'Copy this value',
      onClick(node, core) { core.copy(node.kind === 'string' ? node.value : JSON.stringify(node.value)); },
    });
    const stopSelection = core.onSelection(({ tree, node, path, selected, text }) => {
      /* react to selection changes */
    });
    return () => { offButton(); stopSelection(); };
  },
});
```

`core` exposes:

- Data and metadata: `apiVersion` (currently `3`), `version`, `owner`, `translate(key)`, `getText()`, `getTree()`, `getSelectedNode()`, `getSelectedPath()`, `selectPath(path)` (reveals and selects a path such as `items[0]`; root is `$`, and a leading `$.` is also accepted), `getVisibleNodeIds()` (ids of the rows currently visible in tree order), `isNodeOpen(id)`, `selectNode(id, focus?)` (selects a node and scrolls it into view; pass `focus = false` to avoid focusing it), `toggleNode(id)`, `enterView(viewId, targetNodeId?)` (selects an optional node and switches to the plugin's view mode, for example `core.enterView('table', node.id)`), `expandAll()`, `collapseAll()`, `expandToLevel(level)` (expand to level 1–4), `refreshTree()` (re-applies tree transforms and refreshes the display), `copy(text)`, `scrollToTop()`, `getStorageKey()`, `getSavedState()`, `patchState(patch)` (persists state for the current file, for example the search query), `canLocateSource()`, `locateSource()`, `reportError(error)` (reports an error under the plugin's owner).
- Events: `onSelection(handler)` calls `handler({ tree, node, path, selected, text })` when selection or the tree changes and returns an unsubscribe function.
- UI registration: `toolbar`, `rowActions`, `footer`, `panels`, `viewModes`, `modes` and `keybindings` each provide `.add(item)` and return a disposer. `core.styles.add(css)` keeps a component-owned style rule for the current activation. `core.treeTransforms.add(transform)` registers a display transform: `transform(tree)` returns a new tree (for example with sorted `nodes[i].childIds`) and returns a disposer. Return a cleanup function from `activate` (or collect the disposers) to remove what you added when the plugin is disabled or reloaded; registration entries are also disposed automatically on deactivation.
- Filtering (API v3 stack): `core.filters.add({ matches, activeId?, emptyText?, onReveal? })` adds a filter layer (`matches` is a `Set` of node ids, or an array converted to a `Set`) and returns an idempotent disposer. Multiple plugins compose by set intersection: if no layer remains active the filter clears, otherwise `activeId` and `onReveal` come from the newest layer that supplies them, and `emptyText` is the first non-empty value in layer order. Invalid filters and option conflicts report an error attributed to the owning plugin instead of throwing.
- Filtering (legacy compatibility): `core.filter.set(filter)` still works for single-layer plugins; pass `null`, call `core.filter.clear()`, or call `core.filter.resetOpen()` to reset manual expand/collapse overrides. A second plugin cannot overwrite a filter slot already owned by another activation; it gets an error attributed to its own owner.
- Localization and errors: `core.locale.add({ en: {...}, zh: {...} })` registers messages for the current activation and returns a disposer. Plugin errors are isolated per owner; the Plugins panel shows built-in and local-script errors next to the responsible entry, and `window.DshJsonTree.__reportError(owner, error)` reports from injected local scripts.

Extension item shapes:

- Toolbar / footer: `{ id, label, title, icon, onClick, render, when }`. `onClick(core, event)`; `when(core, node?)` decides visibility; `render(context)` returns a custom React node and receives `{ t, tree, text, storageKey, selected, selectedNode, selectedPath, core, item }`. `icon` may be a string, a React node or a function `icon(core)`.
- Row actions: `{ id, label, title, icon, onClick(node, core, event), render, when }`; `when(core, node)` decides visibility, `render({ node, t, core, item, rowAction: true })` may return a button node directly, and `icon` may be a function `icon(node)`.
- Panels: `panels.add({ id, render(context), when?(core, node?) })`; `render` receives `{ t, tree, text, storageKey, selected, selectedNode, selectedPath, core }` and the panel is rendered below the toolbar.
- View modes: `viewModes.add({ id, label, title?, icon?, available?(core), enter?(core), render(context) })`. When available, the toolbar shows a button for it and clicking replaces the whole content area with that view. `context` is `{ t, tree, text, storageKey, selected, selectedNode, selectedPath, core, exit }`; call `context.exit()` to return to the tree view. The button is hidden while `available` returns `false`.
- Top-level modes: `modes.add({ id, label, title?, icon?, available?(core), onSelect?(context), render(context) })` adds a button to the sidebar mode bar and remembers the choice per file. `context` is `{ t, core, sidebarProps, text, mtimeMs, onSourceSaved, line, onLineConsumed, clearSourceLine, exit }`. A mode button is hidden while `available` returns false; if a stored mode is unavailable the viewer falls back to tree view, and exceptions in `available`/`render` are reported under the plugin owner. See the built-in `source` mode (source editor).
- Keybindings: `keybindings.add({ id, key, ctrl?, alt?, shift?, handler(core, event) })`; keys are matched only while focus is inside the tree view root and no view mode is active. `Ctrl` and `Cmd` both map to `ctrl`. Returning `false` from the handler leaves the key's default browser action unprevented.

`core.h`, `core.React`, `core.prefix` and `core.classOf(name)` are exposed for custom UI.

Tree nodes follow the viewer's internal model (`id`, `key`, `kind`, `value`, `parentId`, `childIds`, `childCount`, `depth`), and `getTree()` returns `{ nodes, rootId }`. Plugin scripts execute in the page with normal page privileges and may also access the DOM or `window` directly; they are meant for your own local scripts. See [`examples/sample-plugin.js`](examples/sample-plugin.js) for a working example that adds a toolbar button, a per-row copy-path action and a `Ctrl`/`Cmd`+`Shift`+`P` copy-path shortcut.

## Syntax tolerance

Strict `JSON.parse` first. If that fails and the file is `.jsonc` / `.json5`, `jsonc-parser` accepts comments and trailing commas, and `json5` (if the JSONC parse still fails) accepts JSON5 syntax such as unquoted keys, single-quoted strings, hex numbers, and `Infinity` / `NaN`. Files that still fail show the parser message, line/column, and the offending line with a caret.

`.jsonl` / `.ndjson` files are parsed as JSON Lines: each non-empty line is one JSON document (using the same tolerant parser, so JSONC/JSON5-style comments and trailing commas also work per line), and the result is an array of those line values. Blank lines are skipped. If a line fails to parse, the error card names that line (`Line N: …`) with the original file line and column and caret position.

## Files

| File | Purpose |
| --- | --- |
| `src/client/app.js` | Core UI: parser recovery, virtual scrolling, Sidebar/plugin panel wrapper, host registrations (delegating to the plugin kernel). |
| `src/client/plugin-kernel.js` | React-free plugin kernel (API v3): persisted store, local-script injection, feature activation and rollback, filter composition, error channels and view sessions; directly testable in Node. |
| `src/client/index.js` | ES-module entrypoint exporting `createClient`; the build wrapper registers it with the host module loader. |
| `src/client/constants.js`, `style.js`, `i18n.js`, `utils.js` | Shared constants, component-owned CSS, EN/ZH message dictionaries and storage/DOM helpers. |
| `src/client/bundled-plugins.js` | Static ES-module imports of the built-in plugins. |
| `src/tree-model.js` | Pure tree/parse/storage logic, unit-tested directly by Node. |
| `src/client/query-model.js` | Pure JSONPath-style query tokenizer/parser/evaluator and loose document parser (used by query, diff and JSONL). |
| `src/client/export-model.js` | Pure export converters: formatted/minified JSON, CSV and YAML. |
| `src/client/strings-model.js` | Pure selected-string analyzer: Base64, URL, JWT, timestamps, ISO dates and embedded JSON. |
| `src/client/diff-model.js` | Pure JSON diff helpers: line formatting, Myers line ops, inline changed ranges. |
| `src/schema-model.js` | Pure JSON Schema inspection and validation model: schema-definition checks, unsupported/no-constraint warnings, `$ref` resolution and keyword validation. |
| `src/client/diff2html-css.js` | Bundled diff2html stylesheet string for the diff view. |
| `src/table-model.js` | Pure table model: flattened object columns, row cells, sorting, pinned-column and column-order state. |
| `src/key-summary-model.js`, `src/key-summary-templates.js` | Pure key-summary rules, built-in templates, matching, evaluation and JSON import/export. |
| `src/expansion-state.js` | Pure expansion reducer (plain and filter modes), unit-tested directly by Node. |
| `plugins/*.js` | Bundled ES-module feature plugins: `table-view`, `search`, `key-summary`, `copy-value`, `copy-path`, `locate-source`, `source-editor`, `shortcuts`, `expand-controls`, `sort-keys`, `rainbow-brackets`, `query`, `export`, `strings`, `diff`, `schema`. |
| `lib/client.js` | Generated esbuild bundle (React external, host module loader wrapper) with the built-in plugins embedded; this is the `./client` export. |
| `scripts/build-plugins.mjs` | esbuild build script for `lib/client.js`; `--check` compares the generated output without writing. |
| `types/api.d.ts` | TypeScript declarations for local plugin scripts: the `Window.DshJsonTree` global API, `PluginFeature` and `PluginCore`. Exported through the package `types` field; `engines.dsh` declares the supported DSH range, and no `@types/react` is required. |
| `tests/*.test.mjs` | Node test-runner tests: tree model/JSONL, expansion reducers, persistence, plugin-kernel behaviour, plugin invariants, generated-bundle module-loader smoke test, pure feature model tests including schema validation (`features.test.mjs`, `schema-model.test.mjs`), and jsdom + React Testing Library component tests for the tree, search, table view, plugin panel, source mode, paste/JSON Paste tab, schema warnings, column resizing and feature pack (`feature-pack-ui.test.mjs`). |
| `tests/ui-setup.mjs` | jsdom + React Testing Library bootstrap and mock host registrations used to mount `SidebarJsonViewer` in component-level UI tests. |
| `index.js` | Host half (no services yet). |
| `cordis.patch.yml` | Bundle patch that inserts this plugin. |
| `locale/en.json`, `locale/zh.json` | Plugin catalog title and description. |
| `icon.svg` | Plugin icon. |
| `assets/screenshot-*.png`, `screenshots.json` | Feature screenshots and the screenshot gallery manifest. |
| `examples/sample-plugin.js` | Example local plugin to pick from the Plugins panel (toolbar, row action and keybinding). |

## Publishing

```bash
cd .dsh-plugins/json-tree-preview
npm publish --access public
```
