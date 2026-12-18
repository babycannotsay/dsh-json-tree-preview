# dsh-json-tree-preview

[中文说明](README.zh-CN.md)

Open a `.json` file in the DeepSeek Harness right sidebar and read it as a **collapsible tree** instead of a wall of text.

## Features

- Tree view with per-node expand / collapse, indentation guides and colour-coded values (string / number / boolean / null).
- Toolbar: **Expand all**, **Collapse all**, **Expand to level** (1–4) and a node count / file size indicator.
- Search supports scope (All / Keys / Values / Paths), case sensitivity and regular expressions, with a result list (up to 200 matches) and match counter (`3/12`). Matches are walked with `Enter` / `Shift+Enter`; `Ctrl`/`Cmd`+`F` focuses the search box, `Esc` clears it.
- Click a key or a value to select the node. A bottom bar shows a clickable breadcrumb path (`$ › nested › deep › items › [2]`) and a **Copy path** button.
- Keyboard navigation in the tree: `↑`/`↓` move selection, `Home`/`End` jump to ends, `→` expands or enters the first child, `←` collapses or jumps to the parent, `Enter`/`Space` toggle.
- **Locate in source**: the bottom bar has a button that switches to Source mode and scrolls the editor to the selected node's line.
- Selection, expansion state and scroll position are remembered per file; the Tree / Source mode choice is remembered too.
- Hover any row to reveal a copy button on the right: copies the primitive without quotes, or the whole subtree as pretty-printed JSON for objects and arrays.
- Expansion state is remembered per file in `localStorage`.
- Virtual scrolling: only the visible window of rows is rendered, so a 10 MB / 100k-node file scrolls smoothly.
- Long string values wrap onto multiple lines instead of being truncated with an ellipsis; row heights are measured so virtual scrolling stays accurate.
- **Source editor mode**: switch the header between **Tree** and **Source** to open the JSON in the sidebar's full code editor (CodeMirror: syntax highlighting, line numbers, find, undo, `Ctrl`/`Cmd`+`S`, conflict detection).
- **Read-only tree**: the tree view is for inspection only; all edits go through **Source editor mode**, where the sidebar's code editor handles saving and mtime conflict detection.
- **Table view for arrays of objects**: when the selected node (or root) is a non-empty array whose elements are all objects, the toolbar shows a **Table** button. Columns are the union of object keys in first-seen order, missing cells show `—`, and the table includes sticky headers, click-to-sort columns (ascending / descending / off), a row limit that can be expanded, and one-click copy of each row as pretty JSON. Nested objects and arrays are shown as compact summaries (`{…} N fields` / `[…] N items`) with a short preview; click one to open a detail panel with syntax-highlighted pretty JSON, copy JSON, locate the node in the tree, and close with `Esc` or the backdrop.

## Install

```bash
npm install -g dsh-json-tree-preview      # or install it through the DSH plugin manager
```

Then enable `dsh-json-tree-preview` in the plugin manager and refresh the GUI.

## How it plugs in

The client module registers itself with whichever preview extension points exist in the running app:

- `dsh-better-sidebar` — `ctx.betterSidebar.registerFileViewer({ exts: ['json','jsonc','json5'], priority: 50, fetchStrategy: 'fsRead' })`. This is what renders the tree in the right sidebar file preview.
- `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` — `ctx.documentPreviews.register(...)` plus a `sidebar.right.tab.document` slot body, so the tree also works in hosts that use the built-in document preview.

Both are looked up at runtime through `ctx.get(...)`, so the plugin activates even when only one of them is present.

## Syntax tolerance

Strict `JSON.parse` first. If that fails and the file is `.jsonc` / `.json5`, comments and trailing commas are stripped and parsing is retried. Files that still fail show the parser message, line/column, and the offending line with a caret.

## Files

| File | Purpose |
| --- | --- |
| `client.js` | The whole UI: parser recovery, tree model, virtual scrolling, view component, registrations. |
| `index.js` | Host half (no services yet). |
| `cordis.patch.yml` | Bundle patch that inserts this plugin. |
| `locale/en.json`, `locale/zh.json` | Plugin catalog title and description. |
| `icon.svg` | Plugin icon. |

## Publishing

```bash
cd .dsh-plugins/json-tree-preview
npm publish --access public
```
