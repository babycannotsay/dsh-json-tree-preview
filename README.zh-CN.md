# dsh-json-tree-preview

在 DeepSeek Harness 右侧边栏打开 `.json`、`.jsonc`、`.json5`、`.jsonl` 或 `.ndjson` 文件时，把它渲染成**可折叠的树形视图**，而不是一大段文本。无法解析的文件会显示解析错误卡片，包含解析器报错、行列号以及带插入符（`^`）的问题行。JSON Lines 文件的每个非空行会渲染为一个节点。**大于 5 MiB 的 JSON 也能打开**：适配器会通过宿主的分页接口读完整份文件后再交给查看器（详见[大文件支持](#大文件支持)）。

> 用着哪里别扭、想要什么功能，欢迎到[查看器主仓库反馈 / 提建议](https://github.com/babycannotsay/json-tree-kit/issues/new/choose)说一句；不确定算不算 Bug，也可以先到 [Discussions](https://github.com/babycannotsay/json-tree-kit/discussions) 聊聊。主仓库还有完整的功能说明和一个免安装的[在线 Demo](https://babycannotsay.github.io/json-tree-kit/)。

[English README](README.md)

## 界面截图

| 树形视图 | JSONPath 查询 |
| --- | --- |
| ![树形视图](assets/screenshot-tree.png) | ![JSONPath 查询](assets/screenshot-jsonpath.png) |

| 表格视图 | JSON 对比 |
| --- | --- |
| ![表格视图](assets/screenshot-table.png) | ![JSON 对比](assets/screenshot-diff.png) |

| 源码编辑 | 插件面板 |
| --- | --- |
| ![源码编辑](assets/screenshot-source.png) | ![插件面板](assets/screenshot-plugins.png) |

## 功能

本包是上游 [json-tree-kit](https://github.com/babycannotsay/json-tree-kit) 查看器的 DSH 适配层。这里只列要点；完整功能说明（每个视图选项、工具与限制）见[功能详解](docs/features.zh-CN.md)，插件层面的通用文档见 `json-tree-kit` 的 README。

- **视图**：只读树形视图（虚拟滚动、彩虹括号、展开控制、键名排序）、数组对象表格视图、文本与树级两种 JSON 对比，以及宿主提供编辑器时的源码编辑模式。
- **搜索与查询**：按键 / 值 / 路径筛选（区分大小写、正则），以及支持过滤、函数、合并结果与表格输出的 JSONPath 查询。
- **检查与校验**：选中值解析（转义序列、HTML 实体、Base64、JWT、时间戳、内嵌 JSON）、JSON Schema 校验、关键信息模板与类型生成。
- **导出**：格式化 / 紧凑 JSON、JSONL、NDJSON、YAML，数组与表格结果另支持 CSV / TSV，可复制或下载。
- **DSH 扩展**：宿主原生 DSH 源码编辑器、JSON 粘贴侧边栏页签、通过 `dsh-better-sidebar` 的大文件分页读取，以及 18 个可开关的内置插件和可信的本地插件脚本。

## 大文件支持

在 `dsh-better-sidebar` 的侧边栏文件预览中，**大于 5 MiB 或单行过长的 JSON / JSONC / JSON5 / JSONL / NDJSON 文件也可以打开**。宿主会把这类文件标记为 `largeFile` 而不直接下发正文；适配器随后通过 `POST sidebar/api/fs.readPage` 从偏移 0 开始顺序分页读取到 `eof`，把每一页原样拼接成完整文本，再交给与普通文件相同的解析、建树和查看流程，因此树形视图、搜索、表格、JSONPath、导出等功能对大文件同样可用。

- 分页只在页签处于 `visible` 状态时启动；页签隐藏时会中断在途请求，回到页签后重新读取。加载期间显示已加载 / 总大小进度，失败时显示错误信息和**重试**按钮。
- 这是“先分页读完，再整份解析”，**不是流式查看**；所有文本和解析后的树都在内存中。文件越大，打开耗时与内存占用越高，极深或极大的文档仍可能变慢，具体可用上限取决于宿主和机器内存。
- 小于等于该阈值且不是 `largeFile` 的文件仍走宿主原有的 `fsRead` 内容直传路径，不会调用分页接口。
- 该分页逻辑适用于提供上述 `largeFile` 预览信息的 `dsh-better-sidebar` 集成；若其他宿主（如只接入了文档预览扩展点）只传递正文，则按宿主自己的大小限制处理。

## 安装

```bash
npm install -g dsh-json-tree-preview      # 或在 DSH 插件管理器中安装
```

然后在插件管理器中启用 `dsh-json-tree-preview` 并刷新 GUI。

## 接入方式

客户端模块会在运行时向以下预览扩展点注册：

- `dsh-better-sidebar` — `ctx.betterSidebar.registerFileViewer({ exts: EXTENSIONS, priority: 50, fetchStrategy: 'fsRead' })`（`EXTENSIONS` 为 `['json','jsonc','json5','jsonl','ndjson']`），用于在右侧边栏文件预览中渲染树形视图。未超过可编辑上限的文件仍以 `content` 传入；更大或被标记为 `largeFile` 的文件（超过 5 MiB 或单行过长）由适配器通过 `POST sidebar/api/fs.readPage` 逐页读取到 `eof`，拼接成全文后交给同一个查看器，从而正常渲染大 JSON/JSONL 而不是显示空文档（详见[大文件支持](#大文件支持)）。当该服务还提供 `registerTab` 时，会注册**JSON 粘贴**自定义侧边栏页签，用于不打开文件直接查看粘贴的 JSON。
- `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` — `ctx.documentPreviews.register(...)` 加 `sidebar.right.tab.document` 插槽内容，使树形视图也能在使用内置文档预览的宿主中工作。

两者都通过 Cordis 可选服务注入声明（`ctx.inject(['documentPreviews'], ...)` 与 `ctx.inject(['betterSidebar'], ...)`）：服务可用时才执行注册回调，注册本身幂等，并通过 `scope.effect(...)` 在服务或插件卸载时释放全部注册。没有轮询定时器，即使只存在其中一个服务，插件也能启用。

## 本地插件脚本

在 JSON 或 JSONL 查看器的“更多工具 → Plugins”入口打开插件面板。点击**添加插件脚本…**，确认信任提示后选择本地 `.js` 文件；文件文本保存在 `localStorage` 的 `dsh-json-tree:plugins:v1` 键下，已启用的脚本在页面首次挂载 JSON 查看器时注入一次，之后每个打开的 JSON 视图都会用新的 `core` 再次激活。再次选择同名文件可替换已保存的文本（保留启用/停用状态），用复选框启用/停用，用 `×` 删除。加载、运行和激活错误会显示在对应脚本名旁，浏览器存储写入失败也会在面板中提示。本地脚本以完整页面权限运行——只加载可信代码。

所有内置功能同样由插件实现。18 个内置插件位于独立的 npm 包 `json-tree-kit`（依赖版本 `^0.1.8`）的 `plugins/*.js`，是与本地脚本相同的独立 ES 模块，并通过同一套插件内核和 `core` API 激活。本适配包从 `json-tree-kit` 导入 `createJsonTree`，传入 `excludePlugins: ['source-editor']` 与 `extraPlugins: [dshSourceEditor]`，用 `src/client/dsh-source-editor.js` 中的宿主原生 DSH TextEditor 源码编辑器替换核心 textarea 版本。同时设置 `storageKeyPrefix: 'dsh-json-tree:'` 与 `globalName: 'DshJsonTree'`，因此本地插件脚本仍通过 `window.DshJsonTree.register(...)` 注册，插件状态与模板仍保存在 `localStorage` 的 `dsh-json-tree:` 键下。插件清单、共享结果停靠栏（`core.results`）、`core.setFindMode('filter' | 'query')`、`window.DshJsonTree.register(...)` 接口与具体插件 id 的说明见 `json-tree-kit` 的 README 与类型声明。

## 语法容错

先尝试严格的 `JSON.parse`。如果失败且文件是 `.jsonc` / `.json5`，由 `jsonc-parser` 接受注释和尾随逗号；若 JSONC 解析仍失败，再由 `json5` 接受无引号键名、单引号字符串、十六进制数字及 `Infinity` / `NaN` 等 JSON5 语法。仍无法解析的文件会显示解析器报错信息、行列号，以及带插入符（`^`）的问题行。

`.jsonl` / `.ndjson` 文件按 JSON Lines 解析：每个非空行是一份 JSON 文档（同样走容错解析，因此逐行也支持注释与尾随逗号等 JSONC/JSON5 写法），解析结果是这些行值的数组，空行会被跳过。某行解析失败时，错误卡片会标出该行（`Line N: …`），并保留原文件中的行号、列号和插入符位置。

## 限制

- **格式与解析**：解析、建树和表格排序 / 筛选在内存中完成，不流式处理；虚拟滚动只优化渲染，超大或极深的文档仍可能较慢或占用较多内存。大文件先分页读完再整份解析（见[大文件支持](#大文件支持)）。
- **界面语言**：只内置中文和英文，其他语言标签回退为英文。
- **JSONPath**：支持的是子集——不支持算术运算、日期函数和任意脚本，并受单次查询上限约束；自定义函数只能由宿主传入（`jsonPathFunctions` / `core.jsonpath`）。
- **JSON 对比**：文本模式是行级差异；文档过大时退回只显示差异附近片段，补丁过大时只显示摘要。
- **JSON Schema**：只接受 JSON Schema（不支持 YAML），`$ref` 仅支持本地引用，`unevaluatedProperties` / `unevaluatedItems` 会被警告并忽略。
- **导出与类型生成**：CSV / TSV、YAML 导出和 TypeScript / JSON Schema 类型生成都是内置简化实现；类型生成只描述当前样本结构。
- **插件脚本**：本地插件脚本和 `extraPlugins` 以完整页面权限运行，只加载可信代码。

具体阈值、替代写法与完整限制列表见[功能详解 · 限制](docs/features.zh-CN.md#限制)。

## 文件说明

| 文件 | 用途 |
| --- | --- |
| `src/client/dsh-plugin.js` | DSH 适配层：通过 `createJsonTree(...)` 创建 `json-tree-kit`，注册文档预览、侧边栏文件查看器、JSON 粘贴页签、语言服务以及可选的 `betterSidebar` / `documentPreviews` 集成。 |
| `src/client/dsh-source-editor.js` | 作为额外插件注入的宿主原生源码编辑器，保留 DSH TextEditor 加载、`sidebar/api/fs.read` 与 `onSourceSaved` 集成。 |
| `src/client/react-dom-client-stub.js` | 构建时对 `react-dom/client` 的别名占位；适配包不调用独立 `mount()`，因此产物只需宿主的 React。 |
| `src/client/index.js` | ES 模块入口，导出 `createClient`；由构建包装层注册到宿主模块加载器。 |
| `lib/client.js` | esbuild 生成的客户端包（React 外部、宿主模块加载器包装），内含适配层、DSH 源码编辑器和 `json-tree-kit`；这是 `./client` 的导出目标。 |
| `scripts/build-plugins.mjs` | 用 esbuild 生成 `lib/client.js` 的构建脚本；`--check` 只比较生成结果，不写文件。 |
| `types/api.d.ts` | 本地插件脚本的 TypeScript 声明：`Window.DshJsonTree` 全局 API、`PluginFeature` 与 `PluginCore`；包通过 `types` 字段导出，`engines.dsh` 声明运行版本下界，无需 `@types/react` 即可使用。 |
| `tests/*.test.mjs` | Node 测试运行器的测试：适配包不变量、生成包的模块加载器冒烟测试，以及基于 jsdom + React Testing Library 的组件测试（树、搜索、表格视图、插件面板、源码模式、粘贴 / JSON 粘贴页签、Schema 告警、列宽拖拽、JSONPath 查询 / 生成器、关键信息模板与变量、功能补充包与大文件分页）。核心模型与插件内核测试位于 `json-tree-kit`。 |
| `tests/ui-setup.mjs` | jsdom + React Testing Library 引导脚本与宿主模拟，用于挂载适配包注册的组件。 |
| `index.js` | 宿主端部分（目前无服务）。 |
| `cordis.patch.yml` | 用于插入本插件的 bundle patch。 |
| `locale/en.json`、`locale/zh.json` | 插件目录中的标题与描述。 |
| `icon.svg` | 插件图标。 |
| `assets/screenshot-*.png`、`screenshots.json` | 功能截图和截图清单。 |
| `examples/orbit-coffee*.json` | 截图使用的示例数据：`orbit-coffee.json`，以及用于 JSON 对比的 `orbit-coffee-next.json`。 |
| `examples/sample-plugin.js` | 可在插件面板中选择的示例本地插件（工具栏 / 行操作 / 快捷键）。 |

`package.json` 中的依赖指向已发布的 `json-tree-kit` npm 版本（`^0.1.8`）。修改 `json-tree-kit` 后需要先发布新版本，再在本目录更新依赖并重新构建适配包以使用更新后的核心。本地联调可临时使用 `pnpm link` 指向检出目录，但提交时应保持 registry 版本号。

## 发布

```bash
cd .dsh-plugins/json-tree-preview
npm publish --access public
```
