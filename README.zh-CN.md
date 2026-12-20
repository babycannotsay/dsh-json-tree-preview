# dsh-json-tree-preview

在 DeepSeek Harness 右侧边栏打开 `.json`、`.jsonc`、`.json5`、`.jsonl` 或 `.ndjson` 文件时，把它渲染成**可折叠的树形视图**，而不是一大段文本。无法解析的文件会显示解析错误卡片，包含解析器报错、行列号以及带插入符（`^`）的问题行。JSON Lines 文件的每个非空行会渲染为一个节点。

[English README](README.md)

## 界面截图

| 树形视图 | 搜索与匹配高亮 |
| --- | --- |
| ![树形视图](assets/screenshot-1.png) | ![搜索与匹配高亮](assets/screenshot-search.png) |

| 展开控制与键名排序 | 表格视图 |
| --- | --- |
| ![展开控制与键名排序](assets/screenshot-expand.png) | ![表格视图](assets/screenshot-table.png) |

| 源码编辑 | 插件面板 |
| --- | --- |
| ![源码编辑](assets/screenshot-source.png) | ![插件面板](assets/screenshot-plugins.png) |

## 功能

- **树形视图**：逐节点展开 / 折叠，带缩进引导线并按类型给值着色（字符串 / 数字 / 布尔 / null）；**彩虹括号**按嵌套层级给树视图和表格详情中的 `{}` / `[]` 着色，成对开闭括号颜色相同。只渲染可视区域（**虚拟滚动**），长字符串自动换行且行高按实际测量。树视图只读，修改走源码编辑器。
- **界面布局**：统一的视图切换器提供 Tree / Table / JSON diff / Source（宿主提供编辑器时）；查找栏可在 Filter 与 JSONPath 之间切换；工具栏提供**展开控制**（全部展开、全部折叠、展开到层级 1–4）、**键名排序**（原始 / 升序 / 降序，只影响显示）和 **Export** 下拉菜单；**更多工具**菜单收纳类型生成、JSON Schema 校验、关键信息摘要和插件入口，窄屏时部分工具会自动收进该菜单。页脚显示节点数、文档大小和版本。
- **搜索 / 筛选**：查找栏切到 Filter（或按 `Ctrl`/`Cmd`+`F`）后输入关键词，支持范围（全部 / 键 / 值 / 路径）、区分大小写和正则表达式，非法正则会给出提示。搜索生效时树只保留匹配节点及其祖先，同时过滤当前视图的表格行和 JSON 对比差异行；结果固定显示在共享结果停靠栏的**筛选结果**页签（最多 200 条，被截断时在列表底部提示总数），点击结果即可定位，`Enter` / `Shift+Enter` 在匹配间步进，`Esc` 清空搜索；命中超过 2000 条时树不再自动展开全部命中路径，仍可点击结果定位。查询词和选项按文件保存在内存中。
- **JSONPath 查询**：在查找栏切到 JSONPath 后输入表达式，结果显示在共享结果停靠栏的 **JSONPath 查询**页签。默认是复用主树模型和样式的只读交互 JSON 树（支持展开 / 折叠，每项为 `{ "path": "...", "value": ... }`，最多显示前 200 个匹配）；匹配结果能排成行时还可切到表格视图，点击表格行可在树中定位。支持 `$.key` / 方括号键名、数组下标（含负数）、通配符 `[*]`、切片 `[0:2]`、并集、递归下降 `..key`，以及 `[?(@.price > 10)]` 这类过滤表达式（比较运算符、`&&`、`||`、`!` 和字面量）；不支持函数、正则运算符和过滤器内的 `$` 根引用，限制为 2000 个结果 / 50000 次访问。输入框右侧的 `?` 展开语法帮助；选中节点后可复制其带 `$` 根的 JSONPath，选中数组内标量后可选择运算符与比较值生成过滤表达式（仅返回值或整个数组元素），预览并应用到查询框。查询词按文件保存在内存中，语法错误显示在结果面板。
- **共享结果停靠栏**：选中值解析、JSONPath 查询、类型生成和筛选结果共用树下方同一个结果停靠栏，各自为一个页签，切换页签时保留各面板状态。可拖动分隔条或用键盘调整高度（96–900 px），双击分隔条恢复默认高度，也可折叠整个停靠栏。筛选有结果时，若当前没有显式选择其它工具页签会自动切到筛选结果；显式选择 JSONPath 等页签时不会被自动抢占。
- **类型生成**：在“更多工具 → 类型”（`{ }`）打开共享结果停靠栏的**类型生成**页签，可选择根值或选中子树，生成 TypeScript interface 或 JSON Schema（draft 2020-12），支持复制和下载（`.ts` / `.schema.json`）。对象数组会按键合并字段，仅在部分样本中出现的字段标为可选；`null` 保留为联合类型，非对象根值生成类型别名。只描述当前样本的结构，不推断 `enum` / `const`、`format` / `pattern` 或数值范围等约束。
- **导出 / 转换**：工具栏的 **Export** 下拉菜单可选择范围——整份文档、选中子树、JSONPath 查询结果、表格当前筛选并排序后的行（含当前子表格，不受渲染行数限制）——以及格式：格式化 / 压缩 JSON、JSONL、NDJSON、YAML；CSV / TSV 仅适用于数组或表格类范围。CSV 可选择**嵌套对象拍平为列**（嵌套对象变成点分路径列，对象数组展开为多行）；表格导出的 CSV / TSV 沿用当前筛选、排序与列顺序。JSONL / NDJSON 把数组的每一项写成一行紧凑 JSON；YAML 为内置简化实现（双引号字符串、2 空格缩进）。支持复制和下载，浏览器无法下载时会复制到剪贴板并给出提示。TypeScript 类型请使用类型生成面板。
- **数组对象表格视图**：选中节点（或根节点）是非空且元素全为对象的数组时，视图切换器中的 **Table** 变为可用，数组对象节点值旁的小表格图标也可直接进入表格视图。列取所有对象键的并集（按首次出现顺序），缺失单元格显示 `—`；支持吸顶表头、点击表头排序（升序 / 降序 / 原始顺序）、分批加载更多行，以及点击行号复制整行美化 JSON。每个列头都有漏斗按钮，可输入关键词筛选该列（不区分大小写的子串匹配，与全局搜索和排序叠加）。对象值列会递归展开为点分路径子列（最多 4 层、100 列；对象与原始值混合的列保留父值并追加子列）。对象数组单元格可进入带返回上一级面包屑的嵌套子表格，并保留父表格状态；其他容器显示紧凑摘要，点击打开带语法高亮、复制 JSON 和在树中定位操作的详情对话框。列可固定到左侧，也可拖动表头手柄调整顺序（或在手柄上按 `Alt+←/→`），并拖拽列边框调整宽度（双击重置）。列顺序、固定状态与列宽默认在离开表格后重置，勾选**记住列布局**后才按文件写入 `localStorage`（`dsh-json-tree:table-view:layouts:v1`；排序和列筛选不持久化）。表格工具栏还提供 CSV / TSV 导出格式选择、**复制 CSV/TSV** 和 **下载 CSV/TSV**，导出当前列筛选、全局搜索和排序后的全部行（不受分批显示行数限制）。
- **选中值解析**：选中的节点是字符串或数字时，结果自动显示在共享结果停靠栏的**选中值解析**页签（默认页签），每项都可一键复制。可识别转义序列、HTML 实体、Base64 / Base64URL、Hex、URL 编码、查询参数、Data URI、JWT、Unix 时间戳（秒 / 毫秒 / 微秒 / 纳秒，数字或对应位数数字字符串）以及常见 ISO 日期；解码结果最多递归分析 3 层并去重。内嵌（包括解码后得到的）JSON 会复用查看器的树模型显示为完整可展开树，并提供按字符排序和复制完整 JSON；JWT 显示载荷及 `exp` / `iat` / `nbf` 信息，但不显示头部、不验证签名；纯文本预览最多 400 字符，复制会得到完整文本。
- **粘贴 JSON 直接查看**：工具栏的粘贴入口打开对话框，可选择 JSON / JSONC / JSON5 / JSONL 格式并粘贴文本；输入非法时在对话框内显示解析错误，合法时在同一查看器中打开粘贴视图，并提供**返回原文档**和**修改文本**操作。粘贴查看期间原文件查看器隐藏，且粘贴视图不提供源码编辑；返回原文档后恢复。宿主侧边栏支持自定义页签（`betterSidebar.registerTab`）时还会注册**JSON 粘贴**页签，无需先打开文件即可粘贴查看，并支持修改文本、清空和重新粘贴。
- **JSON Schema 校验**：在“更多工具 → Schema”打开校验面板，使用粘贴或加载的 JSON Schema（draft-07 / 2020-12 实用子集，包括布尔 Schema、类型 / 枚举、常用数值 / 字符串 / 数组 / 对象约束、组合与条件、以及本地 `$ref`，并保留 `dependencies` 与 `dependentSchemas`）校验当前文档，并按路径列出错误；点击错误可选中并定位到冲突节点。Schema 文本按文件保存在内存中。非法定义会直接报错，使用未支持关键字（如 `unevaluatedProperties` / `unevaluatedItems`）或完全没有校验约束的 Schema 会显示琥珀色警告；不支持远程 `$ref` 和 YAML Schema。
- **JSON 对比**：视图切换器的 **JSON diff** 模式把当前文档与粘贴到对比框中的另一份 JSON 文档比较（忽略排版差异）。默认忽略对象键顺序，字段相同但顺序不同的对象会视为相同；关闭**忽略键顺序**后按原始键顺序比较。输入时会防抖，比较文本、布局、范围和键顺序选项按文件保存在内存中。结果由 `diff` + `diff2html` 渲染，支持并排 / 统一（逐行）布局、完整 / 仅差异范围，显示新增 / 删除行数统计、本地化的解析失败状态和完全相同状态。文档过大时自动退回仅显示差异附近片段的视图并给出提示，差异过大时只显示摘要提示而不渲染详细对比。对比框支持选择或拖放本地 JSON 文件，**复制补丁**按钮可复制 unified patch（git 风格的 unified diff，可保存为 `.patch` 后用 `git apply` 应用）。
- **关键信息摘要**：从“更多工具 → 关键信息”按需打开面板（面板初始隐藏；打开后面板展开，标题可见，每条规则分区默认收起）。关闭状态下面板不会扫描树：摘要只在面板可见时求值，并按树和规则集合缓存。面板用正则表达式（匹配规范化完整路径或键名）或路径表达式提取关键字段，路径表达式支持 `analysis.[exact_five_arms_present|all_context_contracts_passed]`、`items[*].[price|size]` 这类写法（根 `$` 可省略也可写、方括号内用 `|` 分隔候选字段、支持数组下标/通配符）。命中的字段会向上合并到最近公共祖先并以结构化 JSON 展示，按路径表达式中的字段顺序排列，对象/数组命中项直接展示完整值，缺失字段不展示。摘要 JSON 以可展开/折叠的紧凑交互树展示（语法着色、缩进参考线，复用主树的模型与样式），点击路径可在树中定位节点。规则可按文件编辑，并可按文件名通配、顶层键或根类型自动匹配模板。用户模板支持手动新建、从当前规则保存、导入导出 JSON 和删除，内置模板也可删除（记录在 `deletedBuiltins` 中）并一键重置恢复；面板会展示当前模板的匹配条件，内置模板条件以只读换行文本完整显示，非法表达式会被标记并跳过，配置存放在 `dsh-json-tree:key-summary:v1`。
- **选中与路径面包屑**：点击键或值即可选中节点。底部栏显示可点击的面包屑路径（`$ › nested › deep › items › [2]`）和**复制路径**按钮。
- **键盘导航与源码定位**：树内 `↑`/`↓` 移动选中项，`Home`/`End` 跳到首尾，`→` 展开或进入第一个子节点，`←` 折叠或跳到父节点，`Enter`/`Space` 切换展开状态。底部栏的定位按钮会切到 Source 模式，并把编辑器滚动到选中节点所在行（宿主提供 `onLocateSource` 时）。
- **复制值**：悬停任意行时右侧出现复制按钮，复制原始值（字符串不带引号），对象和数组则复制整棵子树的美化 JSON。
- **源码编辑模式（可选）**：当前宿主提供编辑器代码块 / 模块加载器时，在统一的视图切换器中选择 **Source**，用侧边栏代码编辑器打开 JSON（语法高亮、行号、查找、撤销、`Ctrl`/`Cmd`+`S`、冲突检测）。宿主未提供该加载器时，不显示 Source 模式；若仍尝试打开，会显示本地化的说明而不是让查看器崩溃，树、搜索、表格、复制、定位等功能继续可用。源码编辑器原样转发宿主工具栏状态，在宿主提供公开编辑器 API 之前仍依赖旧的编辑器代码块契约。
- **状态记忆**：同一页面会话内按文件记住选中项、滚动位置、搜索状态以及 Tree / 源码模式的选择；展开状态写入 `localStorage` 跨刷新保留（`version: 2` 结构，最多 5000 个容器节点 id；超大视图被截断时带 `truncated` 标记，旧版本写入的数组格式仍可读取）。表格的列顺序、固定状态和列宽仅在勾选**记住列布局**后跨刷新保留；排序、列筛选和 JSONPath 查询等不会写入持久存储。
- **随包功能插件**：`json-tree-kit` 共提供 17 个内置插件（默认全部启用，可在“更多工具 → Plugins”打开的面板中启用或停用，面板显示各插件当前界面语言的名称与说明并只持久化开关状态）：表格视图、搜索、关键信息摘要、复制路径 / 值、在源码中定位、源码编辑、树内快捷键、展开控制、键名排序、彩虹括号、JSONPath 查询、导出 / 转换、类型生成、选中值解析、JSON 对比和 JSON Schema 校验。它们位于 `json-tree-kit` 的 `plugins/*.js`，是独立 ES 模块，在构建时打进分发的客户端，并通过与本地脚本相同的插件内核和 `core` API 激活。本适配包用 `src/client/dsh-source-editor.js` 中的宿主原生编辑器替换了内置 `source-editor`。
- **本地插件脚本**：在“更多工具 → Plugins”入口选择本地 `.js` 文件。添加时会先确认，因为本地脚本以完整页面权限运行（可以读取 `localStorage`、改动页面）；脚本保存在 `localStorage`，每次打开 JSON 查看器时自动再次运行。面板中可启用/停用、删除，并显示加载或运行时错误。详见[本地插件脚本](#本地插件脚本)。

## 安装

```bash
npm install -g dsh-json-tree-preview      # 或在 DSH 插件管理器中安装
```

然后在插件管理器中启用 `dsh-json-tree-preview` 并刷新 GUI。

## 接入方式

客户端模块会在运行时向以下预览扩展点注册：

- `dsh-better-sidebar` — `ctx.betterSidebar.registerFileViewer({ exts: EXTENSIONS, priority: 50, fetchStrategy: 'fsRead' })`（`EXTENSIONS` 为 `['json','jsonc','json5','jsonl','ndjson']`），用于在右侧边栏文件预览中渲染树形视图。未超过可编辑上限的文件仍以 `content` 传入；更大或被标记为 `largeFile` 的文件（超过 5 MiB 或单行过长）由适配器通过 `POST sidebar/api/fs.readPage` 逐页读取到 `eof`，拼接成全文后交给同一个查看器，从而正常渲染大 JSON/JSONL 而不是显示空文档。分页只在页签 `visible` 时启动，隐藏时中断在途读取；加载中显示进度，失败时显示错误和重试按钮。当该服务还提供 `registerTab` 时，会注册**JSON 粘贴**自定义侧边栏页签，用于不打开文件直接查看粘贴的 JSON。
- `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` — `ctx.documentPreviews.register(...)` 加 `sidebar.right.tab.document` 插槽内容，使树形视图也能在使用内置文档预览的宿主中工作。

两者都通过 Cordis 可选服务注入声明（`ctx.inject(['documentPreviews'], ...)` 与 `ctx.inject(['betterSidebar'], ...)`）：服务可用时才执行注册回调，注册本身幂等，并通过 `scope.effect(...)` 在服务或插件卸载时释放全部注册。没有轮询定时器，即使只存在其中一个服务，插件也能启用。

## 本地插件脚本

在 JSON 或 JSONL 查看器的“更多工具 → Plugins”入口打开插件面板。点击**添加插件脚本…**并确认信任提示后选择本地 `.js` 文件，文件文本会保存在 `localStorage` 的 `dsh-json-tree:plugins:v1` 键下；已启用的脚本在页面首次挂载 JSON 查看器时注入一次，之后每个打开的 JSON 视图都会用新的 `core` 激活其功能。再次选择同名文件即可替换已保存的文本（保留启用/停用状态）；用复选框启用/停用，用 `×` 删除。加载、运行和激活错误会显示在对应脚本名旁；浏览器存储写入失败也会在面板中提示，避免刷新后才丢失插件。

表格视图、搜索、关键信息摘要、复制动作、源码定位、源码编辑、树内快捷键导航、展开控制、键名排序、类型生成和值分析等同样由插件实现，并通过 `core` 的扩展点接入：`toolbar` / `footer` / `rowActions` / `panels` 注册控件与面板，`results` 注册共享结果停靠栏页签，`viewModes` / `modes` 注册视图切换器条目，`keybindings` 注册快捷键，`treeTransforms` 变换树模型，`styles` / `locale` 注入样式与文案，`filters` 叠加过滤条件。`core.results` 提供 `add` / `activate` / `collapse` / `expand` / `toggle` / `setHeight` / `reconcile` / `getState` / `subscribe` / `getEntries`；`core.setFindMode('filter' | 'query')` 切换共享查找栏。本地脚本通过同一个 `window.DshJsonTree.register(...)` 接口注册功能；各插件注册的具体 id（例如 `table-view-row`、`search-box`、`query-box`、`export-menu`、`typegen-toggle`、`key-summary-toggle`、`schema-toggle`）与完整字段说明见 `json-tree-kit` 的 README 与类型声明。

### 随包功能插件

所有内置功能与查看器核心位于独立的 npm 包 `json-tree-kit`（依赖版本 `^0.1.4`）。内置的 17 个插件包括表格视图、搜索、关键信息摘要、复制路径 / 值、源码定位、源码编辑、树内快捷键、展开控制、键名排序、彩虹括号、JSONPath 查询、导出 / 转换、类型生成、选中值解析、JSON 对比和 JSON Schema 校验，均由 `json-tree-kit` 的 `plugins/*.js` 通过同一套插件内核和 `core` API 注册。

本适配包从 `json-tree-kit` 导入 `createJsonTree`，传入 `excludePlugins: ['source-editor']` 与 `extraPlugins: [dshSourceEditor]`，用 `src/client/dsh-source-editor.js` 中的宿主原生 DSH TextEditor 源码编辑器替换核心 textarea 版本。同时设置 `storageKeyPrefix: 'dsh-json-tree:'` 与 `globalName: 'DshJsonTree'`，因此本地插件脚本仍通过 `window.DshJsonTree.register(...)` 注册，插件状态与模板仍保存在 `localStorage` 的 `dsh-json-tree:` 键下。插件面板、本地脚本加载与 `core` API 的说明见 `json-tree-kit` README。

## 语法容错

先尝试严格的 `JSON.parse`。如果失败且文件是 `.jsonc` / `.json5`，由 `jsonc-parser` 接受注释和尾随逗号；若 JSONC 解析仍失败，再由 `json5` 接受无引号键名、单引号字符串、十六进制数字及 `Infinity` / `NaN` 等 JSON5 语法。仍无法解析的文件会显示解析器报错信息、行列号，以及带插入符（`^`）的问题行。

`.jsonl` / `.ndjson` 文件按 JSON Lines 解析：每个非空行是一份 JSON 文档（同样走容错解析，因此逐行也支持注释与尾随逗号等 JSONC/JSON5 写法），解析结果是这些行值的数组，空行会被跳过。某行解析失败时，错误卡片会标出该行（`Line N: …`），并保留原文件中的行号、列号和插入符位置。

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
| `tests/*.test.mjs` | Node 测试运行器的测试：适配包不变量、生成包的模块加载器冒烟测试，以及基于 jsdom + React Testing Library 的组件测试（树、搜索、表格视图、插件面板、源码模式、粘贴 / JSON 粘贴页签、Schema 告警、列宽拖拽与功能补充包）。核心模型与插件内核测试位于 `json-tree-kit`。 |
| `tests/ui-setup.mjs` | jsdom + React Testing Library 引导脚本与宿主模拟，用于挂载适配包注册的组件。 |
| `index.js` | 宿主端部分（目前无服务）。 |
| `cordis.patch.yml` | 用于插入本插件的 bundle patch。 |
| `locale/en.json`、`locale/zh.json` | 插件目录中的标题与描述。 |
| `icon.svg` | 插件图标。 |
| `assets/screenshot-*.png`、`screenshots.json` | 功能截图和截图清单。 |
| `examples/sample-plugin.js` | 可在插件面板中选择的示例本地插件（工具栏 / 行操作 / 快捷键）。 |

`package.json` 中的依赖指向已发布的 `json-tree-kit` npm 版本（`^0.1.4`）。修改 `json-tree-kit` 后需要先发布新版本，再在本目录更新依赖并重新构建适配包以使用更新后的核心。本地联调可临时使用 `pnpm link` 指向检出目录，但提交时应保持 registry 版本号。

## 发布

```bash
cd .dsh-plugins/json-tree-preview
npm publish --access public
```
