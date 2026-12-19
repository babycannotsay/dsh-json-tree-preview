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

- **树形视图**：每个节点可单独展开 / 折叠，带缩进引导线，并按类型给值着色（字符串 / 数字 / 布尔 / null）。**彩虹括号**按嵌套层级给树视图和表格详情中的 `{}` / `[]` 着色，成对开闭的括号颜色相同。
- **工具栏**：一个**展开控制**菜单，内含**全部展开**、**全部折叠**和**展开到层级**（1–4），一个**键名排序**切换按钮（原始顺序 / 升序 / 降序；只影响显示，通过树变换实现），以及节点数 / 文件大小指示。
- **搜索**：支持范围（全部 / 键 / 值 / 路径）、区分大小写和正则表达式；结果列表最多显示 200 条，并显示匹配计数（`3/12`）。搜索词生效时树会过滤为匹配节点（保留祖先节点以便查看上下文），并用 `Enter` / `Shift+Enter` 在匹配间跳转；`Ctrl`/`Cmd`+`F` 聚焦搜索框，`Esc` 清空搜索。同一搜索条件也会同步过滤当前视图中的表格行和 JSON 对比差异行。搜索词、范围和其他搜索选项按文件记住。
- **选中与路径面包屑**：点击键或值即可选中节点。底部栏显示可点击的面包屑路径（`$ › nested › deep › items › [2]`）和**复制路径**按钮。
- **键盘导航**：树内 `↑`/`↓` 移动选中项，`Home`/`End` 跳到首尾，`→` 展开或进入第一个子节点，`←` 折叠或跳到父节点，`Enter`/`Space` 切换展开状态。
- **在源码中定位**：底部栏的按钮会切到源码模式，并把编辑器滚动到选中节点所在行。
- **状态记忆**：同一页面会话内按文件记住选中项、展开状态、滚动位置和搜索状态；树视图 / 源码模式的选择也会记住。展开状态还会写入 `localStorage` 跨刷新保留（`version: 2` 结构，最多 5000 个容器节点 id；超大视图被截断时带 `truncated` 标记）。旧版本写入的数组格式仍可读取。
- **复制值**：悬停任意行时右侧出现复制按钮，复制原始值（字符串不带引号），对象和数组则复制整棵子树的美化 JSON。
- **虚拟滚动**：只渲染当前可见区域的行，10 MB / 10 万节点的文件也能流畅滚动。
- **长字符串换行**：长字符串值会换行显示而不是省略号截断；行高会被实际测量，保证虚拟滚动准确。
- **源码编辑模式（可选）**：当前宿主提供编辑器代码块 / 模块加载器时，在页头切换 **Tree** / **Source**，用侧边栏代码编辑器打开 JSON（语法高亮、行号、查找、撤销、`Ctrl`/`Cmd`+`S`、冲突检测）。宿主未提供该加载器时，不显示 Source 模式；若仍尝试打开，会显示本地化的说明而不是让查看器崩溃，树、搜索、表格、复制、定位等功能继续可用。源码编辑器原样转发宿主工具栏状态（不再把模式改写为 `edit`），在宿主提供公开编辑器 API 之前仍依赖旧的编辑器代码块契约。
- **树视图只读**：树形视图仅用于查看，修改走宿主 / 源码编辑器。
- **数组对象表格视图**：选中节点（或根节点）是非空且元素全为对象的数组时，工具栏显示**表格**按钮；同样的数组对象节点值旁也会显示一个小表格图标，点击后会选中该节点并直接进入表格视图，效果与工具栏按钮一致。列取所有对象键的并集（按首次出现顺序），缺失单元格显示 `—`；支持吸顶表头、点击表头排序（升序 / 降序 / 取消）、分批显示更多行，以及点击行号复制整行美化 JSON。对象值列会递归展开为点分路径子列（最多 4 层、100 列；对象与原始值混合的列保留父值并追加子列）。对象数组单元格会显示子表格标记，点击后进入带返回上一级面包屑的嵌套子表格，并保留父表格状态。列可固定到左侧（按实测列宽计算粘性偏移），也可拖动表头手柄调整顺序，或在手柄上按 `Alt+←/→` 移动；列顺序和固定状态在表格关闭后重置。每列表头边缘可拖拽调整列宽（双击重置，或聚焦分隔条后用 `←`/`→` 微调）。其他嵌套对象和数组显示为紧凑摘要（`{…} N 个字段` / `[…] N 项`）和简短预览；点击可打开详情面板，查看语法高亮的格式化 JSON、复制 JSON、在树形中定位，支持 `Esc` 或点击遮罩关闭。
- **JSONPath 查询**：工具栏查询框在当前文档上执行 JSONPath 风格表达式，并在面板中列出匹配节点（路径与值预览，最多显示前 200 个匹配）。支持 `$.key` / 方括号键名、数组下标（含负数）、通配符 `[*]`、切片 `[0:2]`、递归下降 `..key`，以及 `[?(@.price > 10)]` 这类过滤条件，并支持比较运算符与 `&&`、`||`、`!`。点击结果可在树中选中并定位该节点。查询词按文件记住，语法错误会在面板内显示。
- **导出 / 转换**：工具栏下方的面板把整个文档导出为格式化 / 压缩 JSON、CSV 或 YAML。CSV 会把对象数组按列导出（列取所有键的并集并处理引号转义），二维数组 / 值数组按行导出，普通对象导出为两行（列名与值）；嵌套对象等 JSON 值会序列化进单元格。支持**复制**和**下载**；浏览器无法下载时会复制到剪贴板并给出提示。
- **选中值解析**：选中的节点是字符串或数字时，面板会解析可识别内容：Base64（UTF-8，支持 URL-safe 与内嵌 JSON）、URL 编码文本、内嵌 JSON、JWT（头部 / 载荷与过期状态）、秒或毫秒级 Unix 时间戳以及 ISO 日期，每项都可一键复制。内嵌 JSON（包括 Base64 解码得到的 JSON 和 JWT 载荷）会复用查看器的树模型显示为完整的可展开树，并提供按字符排序与复制完整 JSON 按钮，不再显示被截断的预览。
- **粘贴 JSON 直接查看**：工具栏的**粘贴 JSON**按钮会打开对话框，可直接粘贴 JSON 文本；输入非法时在对话框内显示解析错误，合法时在同一查看器中打开，并提供**返回原文档**和**修改文本**操作。粘贴查看期间会隐藏原文件的**源码编辑**模式，返回原文档后才恢复。当宿主侧边栏支持自定义页签（`betterSidebar.registerTab`）时，还会在侧边栏“+”菜单注册**JSON 粘贴**页签，无需先打开文件即可粘贴 JSON 查看，并支持修改文本、清空和重新粘贴。
- **JSON Schema 校验**：工具栏的**Schema**插件使用粘贴或加载的 JSON Schema（draft-07 / 2020-12 子集，包含 `dependencies` 与 `dependentSchemas`）校验当前文档，并按路径列出错误；点击错误可选中并定位到冲突节点。Schema 文本按文件记住。非法的 Schema 定义会直接报错，使用了未支持关键字或完全没有校验约束的 Schema 会显示琥珀色警告，不再静默通过。
- **JSON 对比**：**JSON 对比**视图模式把当前文档与粘贴到对比框中的另一份 JSON 文档比较（忽略排版差异）。默认忽略对象键顺序，字段相同但顺序不同的对象会视为相同；关闭**忽略键顺序**后按原始键顺序比较。输入时会防抖，比较文本、布局、范围和键顺序选项按文件记住。结果由 `diff` + `diff2html` 渲染，支持并排 / 统一（逐行）布局、完整 / 仅差异范围，显示新增 / 删除行数统计、本地化的解析失败状态和完全相同状态。文档过大时自动退回仅显示差异附近片段的视图并给出提示，差异过大时只显示摘要提示而不渲染详细对比。对比框支持选择或拖放本地 JSON 文件，**复制补丁**按钮可复制 unified patch（悬停提示说明这是 git 风格的 unified diff，可保存为 `.patch` 后用 `git apply` 应用）。
- **关键信息摘要**：右侧栏的独立面板用正则表达式（匹配规范化完整路径或键名）或路径表达式提取关键字段，路径表达式支持 `analysis.[exact_five_arms_present|all_context_contracts_passed]`、`items[*].[price|size]` 这类写法（根 `$` 可省略也可写、方括号内用 `|` 分隔候选字段、支持数组下标/通配符）。命中的字段会向上合并到最近公共祖先并以结构化 JSON 展示，按路径表达式中的字段顺序排列，对象/数组命中项直接展示完整值，缺失字段不展示。摘要 JSON 以可展开/折叠的紧凑交互树展示（语法着色、缩进参考线，复用主树的模型与样式），点击路径可在树中定位节点；面板与每条规则默认收起，规则可按文件编辑，并可按文件名通配、顶层键或根类型自动匹配模板。用户模板支持手动新建、从当前规则保存、导入导出 JSON 和删除，内置模板也可删除（记录在 `deletedBuiltins` 中）并一键重置恢复；面板会展示当前模板的匹配条件，内置模板条件以只读换行文本完整显示，非法表达式会被标记并跳过，配置存放在 `dsh-json-tree:key-summary:v1`。
- **随包功能插件**：数组对象表格视图、搜索、**关键信息摘要**面板、复制路径 / 值、在源码中定位、源码编辑、树内快捷键，以及工具栏的**展开控制**菜单、**键名排序**和**彩虹括号**都拆成 `plugins/*.js` 中的独立 ES 模块插件，在构建时打进分发的客户端，并通过与本地脚本相同的插件内核和 `core` API 激活。同一插件机制还提供 JSONPath 查询框、导出 / 转换面板、选中值解析、git 风格的 JSON 对比视图模式和 JSON Schema 校验。可在**插件**面板中启用或停用内置插件；面板用当前界面语言显示各插件的语义化名称与说明，只持久化开关状态。关键信息摘要面板的规则、聚合、交互 JSON 与模板说明见上方功能条目。
- **本地插件脚本**：顶部栏有**插件**入口，可选择本地 `.js` 文件。添加时会先确认，因为本地脚本以完整页面权限运行（可以读取 `localStorage`、改动页面）；脚本保存在 `localStorage`，每次打开 JSON 查看器时自动再次运行。面板中可启用/停用、删除，并显示加载或运行时错误。详见[本地插件脚本](#本地插件脚本)。

## 安装

```bash
npm install -g dsh-json-tree-preview      # 或在 DSH 插件管理器中安装
```

然后在插件管理器中启用 `dsh-json-tree-preview` 并刷新 GUI。

## 接入方式

客户端模块会在运行时向以下预览扩展点注册：

- `dsh-better-sidebar` — `ctx.betterSidebar.registerFileViewer({ exts: EXTENSIONS, priority: 50, fetchStrategy: 'fsRead' })`（`EXTENSIONS` 为 `['json','jsonc','json5','jsonl','ndjson']`），用于在右侧边栏文件预览中渲染树形视图；当该服务还提供 `registerTab` 时，会注册**JSON 粘贴**自定义侧边栏页签，用于不打开文件直接查看粘贴的 JSON。
- `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` — `ctx.documentPreviews.register(...)` 加 `sidebar.right.tab.document` 插槽内容，使树形视图也能在使用内置文档预览的宿主中工作。

两者都通过 Cordis 可选服务注入声明（`ctx.inject(['documentPreviews'], ...)` 与 `ctx.inject(['betterSidebar'], ...)`）：服务可用时才执行注册回调，注册本身幂等，并通过 `scope.effect(...)` 在服务或插件卸载时释放全部注册。没有轮询定时器，即使只存在其中一个服务，插件也能启用。

## 本地插件脚本

在 JSON 或 JSONL 查看器中点击顶部栏右侧的**插件**按钮（不使用侧边栏外壳的宿主中，树形工具栏和表格视图也提供同一入口）。点击**添加插件脚本…**并确认信任提示后选择本地 `.js` 文件，文件文本会保存在 `localStorage` 的 `dsh-json-tree:plugins:v1` 键下；已启用的脚本在页面首次挂载 JSON 查看器时注入一次，之后每个打开的 JSON 视图都会用新的 `core` 激活其功能。再次选择同名文件即可替换已保存的文本（保留启用/停用状态）；用复选框启用/停用，用 `×` 删除。加载、运行和激活错误会显示在对应脚本名旁；浏览器存储写入失败也会在面板中提示，避免刷新后才丢失插件。

表格视图、搜索、关键信息摘要、复制动作、源码定位、源码编辑、树内快捷键导航、展开控制和键名排序本身也都是插件功能：表格使用 `viewModes`（id `table`）并注册 `rowActions`（id `table-view-row`），点击节点旁的表格图标时调用 `core.enterView('table', node.id)`；搜索使用 `toolbar` + `panels`（id `search`）、通过 `core.filters.add` 驱动过滤，并注册 `search-focus` 快捷键（`Ctrl`/`Cmd`+`F`）；关键信息摘要注册 `panels`（id `key-summary`），点击命中项时通过 `core.selectPath` 定位节点；复制路径 / 值使用 `footer` / `rowActions`（id `copy-path` / `copy-value`），源码定位使用 `footer`（id `locate-source`），源码编辑使用 `modes`（id `source`，通过 `available` 检测宿主能力），快捷键使用 `keybindings` 注册树内导航（`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End`/`Enter`/`Space`），展开控制只注册一个 `toolbar`（`expand-controls`），用紧凑菜单提供全部展开、全部折叠和展开到层级，键名排序使用 `toolbar` + `core.treeTransforms`（`sort-keys`），彩虹括号只通过 `core.styles.add` 按嵌套深度给括号着色（`rainbow-brackets`）。JSONPath 查询使用 `toolbar`（`query-box`）+ `panels`（`query-results`），点击匹配通过 `core.selectPath` 定位；导出 / 转换使用 `panels`（`export-bar`），选中值解析使用 `panels`（`strings-panel`），JSON 对比使用 `viewModes`（`diff`）并通过 `context.exit()` 返回树视图。本地脚本通过同一个 `window.DshJsonTree.register(...)` 接口注册自己的功能。

### 随包功能插件

每个内置功能都位于 `plugins/` 下的独立 ES 模块文件中（例如 `plugins/table-view.js`、`plugins/search.js`），由 `src/client/bundled-plugins.js` 静态导入。内置功能不会向页面动态插入 `<script>`，也不轮询宿主挂载点；它们通过 `core.styles.add(...)` 注册自己需要的 CSS，由查看器的 React 树承载样式，插件停用时随激活一起移除。客户端本身拆分为 `src/client/` 下的 ES 模块（UI 在 `app.js`，另有常量、CSS、语言词典、工具函数和插件导入表），纯树逻辑位于 `src/tree-model.js`，表格的列、排序与列顺序模型位于 `src/table-model.js`，关键信息摘要的规则 / 模板 / 求值模型位于 `src/key-summary-model.js`（内置模板位于 `src/key-summary-templates.js`），查询 / 导出 / 字符串解析 / 对比的纯模型位于 `src/client/query-model.js`、`export-model.js`、`strings-model.js` 和 `diff-model.js`，展开 reducer 位于 `src/expansion-state.js`。`scripts/build-plugins.mjs` 用 esbuild 打包 `src/client/index.js`（React 保持外部依赖，从宿主模块加载器 require），再包装成 `__ModuleLoader__` 格式，输出单个自包含的 `lib/client.js`；包的 `./client` 导出指向该文件。内置插件会带**内置**标记列在**插件**面板中，可启用或停用；每个插件把元数据声明为本地化对象，例如 `title: { zh: '搜索', en: 'Search' }`、`description: { zh: '…', en: '…' }`，面板在激活时把当前语言的消息注册到 locale（本地脚本仍兼容旧的字符串 `title` / `titleEn` 写法）。浏览器只保存它们的开关状态（`localStorage` 键 `dsh-json-tree:bundled-plugins:v1`）；关键信息摘要面板的用户模板、按文件规则与已删除内置模板记录存放在 `dsh-json-tree:key-summary:v1`。从面板添加的本地脚本（含源码）单独保存在 `dsh-json-tree:plugins:v1` 下，仍然可以删除。修改源码或插件模块后运行 `npm run build` 重新生成 `lib/client.js`；`npm run verify` 会检查生成物是否最新并运行测试。组件级 UI 测试基于 jsdom + React Testing Library（`tests/ui.test.mjs`，由 `tests/ui-setup.mjs` 提供引导与宿主模拟），覆盖树展开 / 选中、搜索、表格视图、插件面板、关键信息摘要和源码模式切换；`tests/feature-pack-ui.test.mjs` 覆盖 JSONL 解析错误卡片、JSONPath 查询、导出栏、字符串解析和对比视图；`npm run test:ui` 可单独运行这组测试。

脚本需在顶层同步调用 `window.DshJsonTree.register(...)`（不要放在定时器或 `activate` 内）。`activate(core)` 会收到当前视图专属的 `core` 对象：

```js
window.DshJsonTree.register({
  id: 'my-plugin',
  title: { zh: '我的插件', en: 'My plugin' },
  description: { zh: '在工具栏添加复制路径按钮', en: 'Adds a copy-path button to the toolbar' },
  activate(core) {
    const offButton = core.toolbar.add({
      id: 'copy-selected-path',
      label: '复制路径',
      title: '复制选中节点路径',
      onClick(core) { core.copy(core.getSelectedPath() || '$'); },
    });
    core.rowActions.add({
      id: 'row-copy-value',
      label: 'V',
      title: '复制此值',
      onClick(node, core) { core.copy(node.kind === 'string' ? node.value : JSON.stringify(node.value)); },
    });
    const stopSelection = core.onSelection(({ tree, node, path, selected, text }) => {
      /* 响应选中项或树变化 */
    });
    return () => { offButton(); stopSelection(); };
  },
});
```

`core` 提供：

- 数据与元信息：`apiVersion`（当前为 `3`）、`version`、`owner`、`translate(key)`、`getText()`、`getTree()`、`getSelectedNode()`、`getSelectedPath()`、`selectPath(path)`（展开并选中如 `items[0]` 的路径；根为 `$`，也接受前导 `$.`）、`getVisibleNodeIds()`（当前树视图中可见行的 id，按显示顺序返回）、`isNodeOpen(id)`、`selectNode(id, focus?)`（选中节点并滚动到可见位置；传入 `focus = false` 可不聚焦）、`toggleNode(id)`、`enterView(viewId, targetNodeId?)`（选中可选节点并切换到插件的视图模式，例如 `core.enterView('table', node.id)`）、`expandAll()`、`collapseAll()`、`expandToLevel(level)`（展开到指定层级 1–4）、`refreshTree()`（重新应用树变换并刷新显示）、`copy(text)`、`scrollToTop()`、`getStorageKey()`、`getSavedState()`、`patchState(patch)`（按当前文件持久化状态，例如搜索词）、`canLocateSource()`、`locateSource()`、`reportError(error)`（以插件自己的 owner 上报错误）。
- 事件：`onSelection(handler)` 会在选中项或树变化时调用 `handler({ tree, node, path, selected, text })`，返回取消订阅函数。
- 界面注册：`toolbar`、`rowActions`、`footer`、`panels`、`viewModes`、`modes`、`keybindings` 都提供 `.add(item)` 并返回注销函数。`core.styles.add(css)` 为当前激活登记组件自带的样式。`core.treeTransforms.add(transform)` 注册显示变换：`transform(tree)` 返回新的树（例如对 `nodes[i].childIds` 排序），返回的函数用于注销。在 `activate` 中返回清理函数（或把各注销函数收集起来），可在插件停用或重载时移除已添加内容；停用也会自动释放本次激活的注册条目。
- 过滤（API v3 叠加栈）：`core.filters.add({ matches, activeId?, emptyText?, onReveal? })` 追加一层过滤（`matches` 是节点 id 的 `Set`，或会被转成 `Set` 的数组），返回幂等的注销函数。多个插件的过滤按集合交集组合：没有生效层时清除过滤；否则 `activeId` 和 `onReveal` 取最新提供它们的层，`emptyText` 取按层顺序第一个非空值。无效过滤或选项冲突会以所属插件 owner 上报错误，不抛给宿主。
- 过滤（兼容旧接口）：`core.filter.set(filter)` 继续支持单层过滤插件；传 `null`、调用 `core.filter.clear()` 清除，调用 `core.filter.resetOpen()` 重置手动展开 / 折叠状态。另一个激活已经占用过滤槽位时，后来者不能覆盖，错误记在它自己的 owner 下。
- 本地化与错误：`core.locale.add({ en: {...}, zh: {...} })` 为当前激活注册消息并返回注销函数。错误按 owner 隔离；插件面板把内置插件与本地脚本的错误显示在对应条目旁，注入的本地脚本可通过 `window.DshJsonTree.__reportError(owner, error)` 上报。

各类扩展示例：

- 工具栏 / 底栏条目：`{ id, label, title, icon, onClick, render, when }`。`onClick(core, event)`；`when(core, node?)` 返回是否显示；`render(context)` 返回自定义 React 节点，`context` 为 `{ t, tree, text, storageKey, selected, selectedNode, selectedPath, core, item }`。`icon` 可为字符串、React 节点或函数 `icon(core)`。
- 行操作条目：`{ id, label, title, icon, onClick(node, core, event), render, when }`；`when(core, node)` 判断是否显示，`render({ node, t, core, item, rowAction: true })` 可直接返回按钮节点，`icon` 可为函数 `icon(node)`。
- 面板：`panels.add({ id, render(context), when?(core, node?) })`；`render` 收到 `{ t, tree, text, storageKey, selected, selectedNode, selectedPath, core }`，面板渲染在工具栏下方。
- 视图模式：`viewModes.add({ id, label, title?, icon?, available?(core), enter?(core), render(context) })`；可用时工具栏出现对应按钮，点击后整个内容区切换为该视图，`context` 为 `{ t, tree, text, storageKey, selected, selectedNode, selectedPath, core, exit }`。调用 `context.exit()` 或 `core` 提供的回调可返回树视图；`available` 返回 `false` 时按钮隐藏。
- 顶层模式：`modes.add({ id, label, title?, icon?, available?(core), onSelect?(context), render(context) })`；给侧边栏模式栏添加按钮，根据文件路径记住选择。`context` 为 `{ t, core, sidebarProps, text, mtimeMs, onSourceSaved, line, onLineConsumed, clearSourceLine, exit }`。`available` 返回 `false` 时按钮隐藏；已保存的模式不可用时自动回退到树视图；`available` / `render` 抛出的异常会记在插件 owner 下。可参考内置 `source` 模式（源码编辑器）。
- 快捷键：`keybindings.add({ id, key, ctrl?, alt?, shift?, handler(core, event) })`；仅当焦点位于树视图根节点内且不处于视图模式时匹配，`Ctrl`/`Cmd` 视为同一个 `ctrl` 修饰键。处理函数返回 `false` 时不阻止该按键的浏览器默认行为。

自定义界面还可使用 `core.h`、`core.React`、`core.prefix` 和 `core.classOf(name)`。

树节点沿用查看器的内部模型（`id`、`key`、`kind`、`value`、`parentId`、`childIds`、`childCount`、`depth`），`getTree()` 返回 `{ nodes, rootId }`。插件脚本在页面中以普通页面权限运行，也可以直接访问 DOM 或 `window`；它面向你自己的本地脚本。可直接选择 [`examples/sample-plugin.js`](examples/sample-plugin.js) 查看示例，它会添加一个工具栏按钮、每行的复制路径操作以及 `Ctrl`/`Cmd`+`Shift`+`P` 复制路径快捷键。

## 语法容错

先尝试严格的 `JSON.parse`。如果失败且文件是 `.jsonc` / `.json5`，由 `jsonc-parser` 接受注释和尾随逗号；若 JSONC 解析仍失败，再由 `json5` 接受无引号键名、单引号字符串、十六进制数字及 `Infinity` / `NaN` 等 JSON5 语法。仍无法解析的文件会显示解析器报错信息、行列号，以及带插入符（`^`）的问题行。

`.jsonl` / `.ndjson` 文件按 JSON Lines 解析：每个非空行是一份 JSON 文档（同样走容错解析，因此逐行也支持注释与尾随逗号等 JSONC/JSON5 写法），解析结果是这些行值的数组，空行会被跳过。某行解析失败时，错误卡片会标出该行（`Line N: …`），并保留原文件中的行号、列号和插入符位置。

## 文件说明

| 文件 | 用途 |
| --- | --- |
| `src/client/app.js` | 核心 UI：解析恢复、虚拟滚动、侧栏 / 插件面板外壳、宿主注册逻辑（调用插件内核）。 |
| `src/client/plugin-kernel.js` | 与 React 无关的插件内核（API v3）：持久化存储、本地脚本注入、功能激活与回滚、过滤叠加、错误通道与视图会话，可在 Node 中直接测试。 |
| `src/client/index.js` | ES 模块入口，导出 `createClient`；由构建包装层注册到宿主模块加载器。 |
| `src/client/constants.js`、`style.js`、`i18n.js`、`utils.js` | 共享常量、组件自带 CSS、中英文消息词典和存储 / DOM 辅助函数。 |
| `src/client/bundled-plugins.js` | 内置插件的静态 ES 模块导入表。 |
| `src/tree-model.js` | 纯树 / 解析 / 持久化逻辑，由 Node 直接单元测试。 |
| `src/client/query-model.js` | 纯 JSONPath 风格查询的词法 / 语法 / 求值模型与宽松文档解析器（供查询、对比与 JSONL 使用）。 |
| `src/client/export-model.js` | 纯导出转换：格式化 / 压缩 JSON、CSV 与 YAML。 |
| `src/client/strings-model.js` | 纯选中值分析：Base64、URL、JWT、时间戳、ISO 日期与内嵌 JSON。 |
| `src/client/diff-model.js` | 纯 JSON 对比辅助：行格式化、Myers 行操作、行内变更范围。 |
| `src/schema-model.js` | 纯 JSON Schema 检查与校验模型：Schema 定义合法性检查、未支持关键字与无约束告警、`$ref` 解析及关键字校验。 |
| `src/client/diff2html-css.js` | 对比视图使用的 diff2html 样式表字符串。 |
| `src/table-model.js` | 纯表格模型：对象列展开、行单元格、排序，以及固定列与列顺序状态。 |
| `src/key-summary-model.js`、`src/key-summary-templates.js` | 纯关键信息摘要模型：规则、内置模板、匹配、求值与 JSON 导入导出。 |
| `src/expansion-state.js` | 纯展开 reducer（普通与过滤模式），由 Node 直接单元测试。 |
| `plugins/*.js` | 随包 ES 模块功能插件：`table-view`、`search`、`key-summary`、`copy-value`、`copy-path`、`locate-source`、`source-editor`、`shortcuts`、`expand-controls`、`sort-keys`、`rainbow-brackets`、`query`、`export`、`strings`、`diff`、`schema`。 |
| `lib/client.js` | esbuild 生成的客户端包（React 外部、宿主模块加载器包装），内嵌随包功能插件；这是 `./client` 的导出目标。 |
| `scripts/build-plugins.mjs` | 用 esbuild 生成 `lib/client.js` 的构建脚本；`--check` 只比较生成结果，不写文件。 |
| `types/api.d.ts` | 本地插件脚本的 TypeScript 声明：`Window.DshJsonTree` 全局 API、`PluginFeature` 与 `PluginCore`；包通过 `types` 字段导出，`engines.dsh` 声明运行版本下界，无需 `@types/react` 即可使用。 |
| `tests/*.test.mjs` | Node 测试运行器的测试：树模型 / JSONL、展开 reducer、持久化、插件内核行为、插件不变量、生成包的模块加载器冒烟测试、纯功能模型测试（`features.test.mjs`、`schema-model.test.mjs`），以及基于 jsdom + React Testing Library 的组件测试（树、搜索、表格视图、插件面板、源码模式、粘贴 / JSON 粘贴页签、Schema 告警、列宽拖拽与功能补充包 `feature-pack-ui.test.mjs`）。 |
| `tests/ui-setup.mjs` | jsdom + React Testing Library 引导脚本与宿主模拟，用于挂载 `SidebarJsonViewer` 执行组件级 UI 测试。 |
| `index.js` | 宿主端部分（目前无服务）。 |
| `cordis.patch.yml` | 用于插入本插件的 bundle patch。 |
| `locale/en.json`、`locale/zh.json` | 插件目录中的标题与描述。 |
| `icon.svg` | 插件图标。 |
| `assets/screenshot-*.png`、`screenshots.json` | 功能截图和截图清单。 |
| `examples/sample-plugin.js` | 可在插件面板中选择的示例本地插件（工具栏 / 行操作 / 快捷键）。 |

## 发布

```bash
cd .dsh-plugins/json-tree-preview
npm publish --access public
```
