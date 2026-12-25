# dsh-json-tree-preview

在 DeepSeek Harness 右侧边栏打开 `.json`、`.jsonc`、`.json5`、`.jsonl` 或 `.ndjson` 文件时，把它渲染成**可折叠的树形视图**，而不是一大段文本。无法解析的文件会显示解析错误卡片，包含解析器报错、行列号以及带插入符（`^`）的问题行。JSON Lines 文件的每个非空行会渲染为一个节点。**大于 5 MiB 的 JSON 也能打开**：适配器会通过宿主的分页接口读完整份文件后再交给查看器（详见[大文件支持](#大文件支持)）。

> 用着哪里别扭、想要什么功能，欢迎到[查看器主仓库反馈 / 提建议](https://github.com/babycannotsay/json-tree-kit/issues/new/choose)说一句；不确定算不算 Bug，也可以先到 [Discussions](https://github.com/babycannotsay/json-tree-kit/discussions) 聊聊。主仓库还有完整的功能说明和一个免安装的[在线 Demo](https://babycannotsay.github.io/json-tree-kit/)。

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

- **树形视图**：逐节点展开 / 折叠，带缩进引导线并按类型给值着色（字符串 / 数字 / 布尔 / null），显示闭合括号行和容器的折叠预览；**彩虹括号**按嵌套层级给树视图和表格详情中的 `{}` / `[]` 着色，成对开闭括号颜色相同。只渲染可视区域（**虚拟滚动**），长字符串自动换行且行高按实际测量。树视图只读，修改走源码编辑器。
- **界面布局**：统一的视图切换器提供 Tree / Table / JSON diff / Source（宿主提供编辑器时）；查找栏可在 Filter 与 JSONPath 之间切换；工具栏提供**展开控制**（全部展开、全部折叠、展开到层级 1–4）、**键名排序**（原始 / 升序 / 降序，只影响显示）和 **Export** 下拉菜单；**更多工具**菜单收纳类型生成、JSON Schema 校验、关键信息摘要和插件入口，窄屏时部分工具会自动收进该菜单。页脚显示节点数、文档大小和版本。
- **搜索 / 筛选**：查找栏切到 Filter（或按 `Ctrl`/`Cmd`+`F`）后输入关键词，支持范围（全部 / 键 / 值 / 路径）、区分大小写和正则表达式，非法正则会给出提示。搜索生效时树只保留匹配节点及其祖先，同时过滤当前视图的表格行和 JSON 对比差异行；结果固定显示在共享结果停靠栏的**筛选结果**页签（最多 200 条，被截断时在列表底部提示总数），点击结果即可定位，`Enter` / `Shift+Enter` 在匹配间步进，`Esc` 清空搜索；命中超过 2000 条时树不再自动展开全部命中路径，仍可点击结果定位。查询词和选项按文件保存在内存中。
- **JSONPath 查询**：在查找栏切到 JSONPath 后输入表达式，结果显示在共享结果停靠栏的 **JSONPath 查询**页签。默认是复用主树模型和样式的只读交互 JSON 树（每项为 `{ "path": "...", "value": ... }`，最多显示前 200 个匹配）；数组匹配可切到表格（列树、列搜索 / 显隐，仅显示前 200 行），表格与下钻子表也可发起查询（`$` 指当前表格节点，点击结果可回到树中定位并显示查询根）。结果标题栏提供**合并结果**开关、树 / 表格切换和复制 / 导出菜单：合并关闭时列出原始命中，开启后按命中路径还原为最小公共子树下的合并 JSON（表格模式则为合并后的记录表）；复制 / 导出覆盖全部已求得命中，支持格式化 / 压缩 JSON、JSONL、NDJSON、YAML，数组或表格结果还支持 CSV / TSV 并拍平嵌套对象。支持 `$.key` / 方括号键名、数组下标（含负数）、通配符 `[*]`、切片 `[0:2]`、并集、递归下降 `..key`，以及 `[?(@.price > 10)]` 这类过滤表达式：比较运算符（含正则 `=~` / `!~`）、`in`、`&&`、`||`、`!`、括号与字面量，`@` 当前节点和 `$` 根引用，以及函数 `length` / `count` / `match` / `search` / `value` / `sum` / `min` / `max` / `avg`（可写成 `length(@.tags)` 或 `@.tags.length()`）；递归下降后可以直接接过滤、下标、切片、并集或键名。输入框右侧的 `?` 打开语法与功能帮助。选中节点后，底栏的**复制路径**可复制带 `$` 根路径；选中数组内标量后可用 **Generate JSONPath** 选择函数、运算符和值（返回值或整个数组元素），预览并应用到查询框。输入停顿约 140ms 后才重新求值，查询词按文件保存在内存中，语法错误显示在结果面板；结果超过 50000 个节点时改为文本预览（复制 / 导出仍覆盖全部命中）。查询结果不再出现在工具栏的 **Export** 范围中。
- **共享结果停靠栏**：选中值解析、JSON 转义、JSONPath 查询、关键信息、类型生成和筛选结果共用树下方同一个结果停靠栏，各自为一个页签，切换页签时保留各面板状态。可拖动分隔条或用键盘调整高度（96–900 px），双击分隔条恢复默认高度，也可折叠整个停靠栏。筛选有结果时，若当前没有显式选择其它工具页签会自动切到筛选结果；显式选择 JSONPath 等页签时不会被自动抢占。
- **类型生成**：在“更多工具 → 类型”（`{ }`）打开共享结果停靠栏的**类型生成**页签，可选择根值或选中子树，生成 TypeScript interface 或 JSON Schema（draft 2020-12），支持复制和下载（`.ts` / `.schema.json`）。对象数组会按键合并字段，仅在部分样本中出现的字段标为可选；`null` 保留为联合类型，非对象根值生成类型别名。只描述当前样本的结构，不推断 `enum` / `const`、`format` / `pattern` 或数值范围等约束。
- **导出 / 转换**：工具栏的 **Export** 下拉菜单可选择范围——整份文档、选中子树、表格当前筛选并排序后的行（含当前子表格，不受渲染行数限制）——以及格式：格式化 / 压缩 JSON、JSONL、NDJSON、YAML；CSV / TSV 仅适用于数组或表格类范围。CSV 可选择**嵌套对象拍平为列**（嵌套对象变成点分路径列，对象数组展开为多行）；表格导出的 CSV / TSV 沿用当前筛选、排序与列顺序。JSONPath 查询结果改为在查询结果面板内复制 / 导出。JSONL / NDJSON 把数组的每一项写成一行紧凑 JSON；YAML 为内置简化实现（双引号字符串、2 空格缩进，不支持注释、锚点等）。下载文件名为文档名加格式扩展名；支持复制和下载，浏览器无法下载时会复制到剪贴板并给出提示。TypeScript 类型请使用类型生成面板。
- **数组对象表格视图**：选中节点（或根节点）是非空且元素全为对象的数组时，视图切换器中的 **Table** 变为可用，数组对象节点值旁的小表格图标也可直接进入表格视图。列取所有对象键的并集（按首次出现顺序），缺失单元格显示 `—`；支持吸顶表头、点击表头排序（升序 / 降序 / 原始顺序）、默认渲染前 200 行并可分批加载更多行，以及点击行号复制整行美化 JSON。每个列头都有漏斗按钮，可输入关键词筛选该列（不区分大小写的子串匹配，与全局搜索和排序叠加）。嵌套对象列默认折叠显示，点击列头展开按钮或表头可原地展开为点分路径子列，深度与列数不限（对象与原始值混合的列保留父值并追加子列）；列菜单支持搜索、显隐、展开 / 折叠与复制完整列名。对象数组单元格可进入带返回上一级面包屑的嵌套子表格，并保留父表格状态；其他容器显示紧凑摘要，点击打开带语法高亮、复制 JSON 和在树中定位操作的详情对话框。列可固定到左侧，也可拖动表头手柄调整顺序（或在手柄上按 `Alt+←/→`），并拖拽列边框调整宽度（双击重置）。列顺序、固定状态与列宽默认在离开表格后重置，勾选**记住列布局**后才按文件写入 `localStorage`（`dsh-json-tree:table-view:layouts:v1`；排序和列筛选不持久化）。表格工具栏还提供 CSV / TSV 导出格式选择、**复制 CSV/TSV** 和 **下载 CSV/TSV**，导出当前列筛选、全局搜索和排序后的全部行（不受分批显示行数限制）。
- **选中值解析**：选中的节点是字符串或数字时，结果自动显示在共享结果停靠栏的**选中值解析**页签（默认页签），每项都可一键复制。可识别转义序列、HTML 实体、Base64 / Base64URL、Hex、URL 编码、查询参数、Data URI、JWT、Unix 时间戳（秒 / 毫秒 / 微秒 / 纳秒，数字或对应位数数字字符串）以及常见 ISO 日期；解码结果最多递归分析 3 层并去重。内嵌（包括解码后得到的）JSON 会复用查看器的树模型显示为完整可展开树，并提供按字符排序和复制完整 JSON；JWT 显示载荷及 `exp` / `iat` / `nbf` 信息，但不显示头部、不验证签名；纯文本预览最多 400 字符，复制会得到完整文本。
- **粘贴 JSON 直接查看**：工具栏的粘贴入口打开对话框，可选择 JSON / JSONC / JSON5 / JSONL 格式并粘贴文本；输入非法时在对话框内显示解析错误，合法时在同一查看器中打开粘贴视图，并提供**返回原文档**和**修改文本**操作。粘贴查看期间原文件查看器隐藏，且粘贴视图不提供源码编辑；返回原文档后恢复。宿主侧边栏支持自定义页签（`betterSidebar.registerTab`）时还会注册**JSON 粘贴**页签，无需先打开文件即可粘贴查看，并支持修改文本、清空和重新粘贴。
- **JSON Schema 校验**：在“更多工具 → Schema”打开校验面板，使用粘贴或加载的 JSON Schema（draft-07 / 2020-12 实用子集，包括布尔 Schema、类型 / 枚举、常用数值 / 字符串 / 数组 / 对象约束、组合与条件、以及本地 `$ref`，并保留 `dependencies` 与 `dependentSchemas`）校验当前文档，并按路径列出错误；点击错误可选中并定位到冲突节点。Schema 文本按文件保存在内存中。非法定义会直接报错，使用未支持关键字（如 `unevaluatedProperties` / `unevaluatedItems`）或完全没有校验约束的 Schema 会显示琥珀色警告。面板右上角的 `?` 打开“支持的 Schema 与限制替代”帮助弹层，列出支持的语法和常见不支持写法的替代示例；远程 `$ref` 报错以及 `unevaluatedProperties` / `unevaluatedItems` 警告旁会就地给出替代写法。最多报告 200 条错误和 50 条未知关键字警告；不支持远程 `$ref` 和 YAML Schema（详见[限制](#限制)）。
- **JSON 对比**：视图切换器的 **JSON diff** 模式把当前文档与粘贴、拖入或选择的另一份 JSON 文档比较（忽略排版差异），右侧“比对方式”可在**文本**与**树级**之间切换。文本模式是 git 风格的行级 diff：默认忽略对象键顺序（关闭**忽略键顺序**后按原始键顺序比较）、并排布局、只看差异（都可切换为完整范围或统一逐行布局），显示新增 / 删除行数统计、本地化的解析失败状态和完全相同状态；文档过大时自动退回仅显示差异附近片段的视图并给出提示，差异过大时只显示摘要提示而不渲染详细对比。树级模式与键顺序无关：对象按 key 配对，数组用 LCS 对齐，按 JSON 路径列出新增 / 删除 / 修改 / 移动的节点，等值但改名或换位的对象 / 数组子树也标为“移动”，最多列出 1000 条变更。树级列表支持现有搜索过滤，点击除新增外的路径可回到当前文档并定位对应节点（移动项使用原路径）。输入时会防抖，比较文本、布局、范围、键顺序和比对方式选项按文件保存在内存中，**复制补丁**按钮可复制文本模式的 unified patch（git 风格的 unified diff，可保存为 `.patch` 后用 `git apply` 应用）。
- **关键信息**：从“更多工具 → 关键信息”按需打开共享结果停靠栏的**关键信息**页签（未打开时不挂载、不求值，仅在页签可见时计算）。每个模板由**结构签名**和若干**标签 → 多条 JSONPath**组成；签名涵盖根类型、根字段名与值类型（数组取首个非空元素的字段）。加载数据后会自动套用签名匹配的模板，同一文件手动选择的模板会被记住，不匹配的模板显示为“不匹配”。顶部可新建、导入模板并通过铅笔图标就地编辑标签、路径和签名；导入支持 Zipkin 的 `zipkin_responsePaths` 以及 `{ name, items: [{ label, path 或 paths }] }`。每个标签下每行一条普通 JSONPath，结果按序合并且同一节点只计一次：未命中显示 `0`、空路径显示 `—`、没有有效路径时显示 `!`（部分路径非法时仍显示有效命中数）并列出错误。右侧把命中节点剥离公共路径前缀并压缩数组空洞，以表格、JSON 树或文本只读展示（显示方式按标签记忆），点击单元格、行号或路径可在原树定位。模板还可定义共享变量（字段集 `kind: 'keys'` 与路径片段 `kind: 'fragment'`，在路径中用 `${name}` 引用，`$${` 表示字面量 `${`）；变量修改先进入草稿，点击“保存”后才写回模板并重新求值，未保存时取消、关闭或切换模板会先确认。配置保存在 `dsh-json-tree:key-summary:v3`（`version: 3`），旧的 `v2` 配置会在下次保存时迁移，旧键保留。
- **选中与路径面包屑**：点击键或值即可选中节点。底部栏显示可点击的面包屑路径（`$ › nested › deep › items › [2]`）和**复制路径**按钮。
- **键盘导航与源码定位**：树内 `↑`/`↓` 移动选中项，`Home`/`End` 跳到首尾，`→` 展开或进入第一个子节点，`←` 折叠或跳到父节点，`Enter`/`Space` 切换展开状态。底部栏的定位按钮会切到 Source 模式，并把编辑器滚动到选中节点所在行（宿主提供 `onLocateSource` 时）。
- **复制值**：悬停任意行时右侧出现复制按钮，复制原始值（字符串不带引号），对象和数组则复制整棵子树的美化 JSON。
- **源码编辑模式（可选）**：当前宿主提供编辑器代码块 / 模块加载器时，在统一的视图切换器中选择 **Source**，用侧边栏代码编辑器打开 JSON（语法高亮、行号、查找、撤销、`Ctrl`/`Cmd`+`S`、冲突检测）。宿主未提供该加载器时，不显示 Source 模式；若仍尝试打开，会显示本地化的说明而不是让查看器崩溃，树、搜索、表格、复制、定位等功能继续可用。源码编辑器原样转发宿主工具栏状态，在宿主提供公开编辑器 API 之前仍依赖旧的编辑器代码块契约。
- **状态记忆**：同一页面会话内按文件记住选中项、滚动位置、搜索状态以及 Tree / 源码模式的选择；展开状态写入 `localStorage` 跨刷新保留（`version: 2` 结构，最多 5000 个容器节点 id；超大视图被截断时带 `truncated` 标记，旧版本写入的数组格式仍可读取）。表格的列顺序、固定状态和列宽仅在勾选**记住列布局**后跨刷新保留；排序、列筛选和 JSONPath 查询等不会写入持久存储。
- **随包功能插件**：`json-tree-kit` 共提供 18 个内置插件（默认启用，可在“更多工具 → Plugins”打开的面板中启用或停用，面板显示各插件当前界面语言的名称与说明并只持久化开关状态）：表格视图、搜索、关键信息摘要、复制路径、复制值、在源码中定位、源码编辑、树内快捷键、展开控制、键名排序、彩虹括号、JSONPath 查询、导出 / 转换、类型生成、选中值解析、JSON 转义、JSON 对比和 JSON Schema 校验。它们位于 `json-tree-kit` 的 `plugins/*.js`，是独立 ES 模块，在构建时打进分发的客户端，并通过与本地脚本相同的插件内核和 `core` API 激活。本适配包用 `src/client/dsh-source-editor.js` 中的宿主原生编辑器替换了内置 `source-editor`。
- **本地插件脚本**：在“更多工具 → Plugins”入口选择本地 `.js` 文件。添加时会先确认，因为本地脚本以完整页面权限运行（可以读取 `localStorage`、改动页面）；脚本保存在 `localStorage`，每次打开 JSON 查看器时自动再次运行。面板中可启用/停用、删除，并显示加载或运行时错误。详见[本地插件脚本](#本地插件脚本)。

- **JSON 转义**：在“更多工具 → 转义”打开 JSON 转义工具，支持转义与反转义、是否包含外围双引号，严格遵循 JSON 字符串语法（含 `\uXXXX` 与代理对），只转换一层、不递归，也不做 Java / HTML / URL / SQL 转义。可使用选中字符串填充输入，结果只读且不写回文档；超过 100000 字符默认截断预览（可展开），复制与在主树中打开始终使用完整结果。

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

在 JSON 或 JSONL 查看器的“更多工具 → Plugins”入口打开插件面板。点击**添加插件脚本…**并确认信任提示后选择本地 `.js` 文件，文件文本会保存在 `localStorage` 的 `dsh-json-tree:plugins:v1` 键下；已启用的脚本在页面首次挂载 JSON 查看器时注入一次，之后每个打开的 JSON 视图都会用新的 `core` 激活其功能。再次选择同名文件即可替换已保存的文本（保留启用/停用状态）；用复选框启用/停用，用 `×` 删除。加载、运行和激活错误会显示在对应脚本名旁；浏览器存储写入失败也会在面板中提示，避免刷新后才丢失插件。

表格视图、搜索、关键信息摘要、复制动作、源码定位、源码编辑、树内快捷键导航、展开控制、键名排序、类型生成和值分析等同样由插件实现，并通过 `core` 的扩展点接入：`toolbar` / `footer` / `rowActions` / `panels` 注册控件与面板，`results` 注册共享结果停靠栏页签，`viewModes` / `modes` 注册视图切换器条目，`keybindings` 注册快捷键，`treeTransforms` 变换树模型，`styles` / `locale` 注入样式与文案，`filters` 叠加过滤条件。`core.results` 提供 `add` / `activate` / `collapse` / `expand` / `toggle` / `setHeight` / `reconcile` / `getState` / `subscribe` / `getEntries`；`core.setFindMode('filter' | 'query')` 切换共享查找栏。本地脚本通过同一个 `window.DshJsonTree.register(...)` 接口注册功能；各插件注册的具体 id（例如 `table-view-row`、`search-box`、`query-box`、`export-menu`、`typegen-toggle`、`key-summary-toggle`、`schema-toggle`）与完整字段说明见 `json-tree-kit` 的 README 与类型声明。

### 随包功能插件

所有内置功能与查看器核心位于独立的 npm 包 `json-tree-kit`（依赖版本 `^0.1.8`）。内置的 18 个插件包括表格视图、搜索、关键信息摘要、复制路径、复制值、源码定位、源码编辑、树内快捷键、展开控制、键名排序、彩虹括号、JSONPath 查询、导出 / 转换、类型生成、选中值解析、JSON 转义、JSON 对比和 JSON Schema 校验，均由 `json-tree-kit` 的 `plugins/*.js` 通过同一套插件内核和 `core` API 注册。

本适配包从 `json-tree-kit` 导入 `createJsonTree`，传入 `excludePlugins: ['source-editor']` 与 `extraPlugins: [dshSourceEditor]`，用 `src/client/dsh-source-editor.js` 中的宿主原生 DSH TextEditor 源码编辑器替换核心 textarea 版本。同时设置 `storageKeyPrefix: 'dsh-json-tree:'` 与 `globalName: 'DshJsonTree'`，因此本地插件脚本仍通过 `window.DshJsonTree.register(...)` 注册，插件状态与模板仍保存在 `localStorage` 的 `dsh-json-tree:` 键下。插件面板、本地脚本加载与 `core` API 的说明见 `json-tree-kit` README。

## 语法容错

先尝试严格的 `JSON.parse`。如果失败且文件是 `.jsonc` / `.json5`，由 `jsonc-parser` 接受注释和尾随逗号；若 JSONC 解析仍失败，再由 `json5` 接受无引号键名、单引号字符串、十六进制数字及 `Infinity` / `NaN` 等 JSON5 语法。仍无法解析的文件会显示解析器报错信息、行列号，以及带插入符（`^`）的问题行。

`.jsonl` / `.ndjson` 文件按 JSON Lines 解析：每个非空行是一份 JSON 文档（同样走容错解析，因此逐行也支持注释与尾随逗号等 JSONC/JSON5 写法），解析结果是这些行值的数组，空行会被跳过。某行解析失败时，错误卡片会标出该行（`Line N: …`），并保留原文件中的行号、列号和插入符位置。

## 限制

- **格式与解析**：文件格式由路径扩展名决定：`.jsonc` / `.json5` 容错解析，其余（包括 `.json`）按严格 JSON 解析；粘贴时选择的格式会作为临时扩展名。解析、建树和表格排序 / 筛选在内存中完成，不流式处理；虚拟滚动只优化渲染，超大或极深的文档仍可能较慢或占用较多内存。大文件分页读取的说明见[大文件支持](#大文件支持)。
- **界面语言**：只内置中文和英文，其他语言标签回退为英文。
- **JSONPath**：`=~` / `!~` 只匹配字符串值，右侧可写 `/pattern/flags` 或字符串，flags 仅支持 `i` / `m` / `s` / `u`（`g` / `y` 报错）；`match` 整串匹配、`search` 做子串匹配，`in` 右侧须为数组，`length` 按 Unicode 字符计数，`count` 统计查询节点数。内置函数还支持 `value` / `sum` / `min` / `max` / `avg`；`size` 已移除，未知函数、参数个数不对、异步返回值或非法正则都会直接报错。`===`、算术运算、日期函数和任意脚本不支持，自定义函数只能通过宿主传入的 `jsonPathFunctions` 或 `core.jsonpath` 注册。每次查询上限 2000 个结果 / 50000 次访问，结果列表与查询表格最多显示前 200 条，结果面板的复制 / 导出覆盖全部已求得命中。递归下降先对当前节点自身应用选择器，再按树的前序顺序应用到每个后代节点，因此 `$..[0]` 会同时返回根数组和每个嵌套数组的首项。
- **JSON 对比**：文本模式是行级差异；任一侧超过 1500 行时“完整范围”退化为只看差异，补丁超过 3000 行时不渲染详情。树级模式最多列出 1000 条变更，超大数组回退为按下标配对。
- **JSON Schema**：只接受 JSON Schema，不支持 YAML Schema。远程 `$ref`（如 `https://…` 或 `common.json#/definitions/…`）会报 `cannot resolve reference`，需要把定义复制进同一份 Schema 的 `$defs` / `definitions` 并改用 `#/$defs/name` 这类本地引用；`unevaluatedProperties` / `unevaluatedItems` 会被当作未知关键字警告并忽略，请把规则合并到同一层对象 Schema，用 `properties` + `additionalProperties: false`（数组用 `prefixItems` + `items: false`）表达“禁止多余字段”。校验最多报告 200 条错误与 50 条未知关键字警告。
- **导出与类型生成**：CSV / TSV、YAML 导出和 TypeScript / JSON Schema 类型生成都是内置简化实现，只覆盖常见场景。YAML 使用双引号字符串、2 空格缩进，不支持注释、锚点等；类型生成只描述当前样本结构，不推断 `enum` / `const`、`format` / `pattern` 或数值范围。
- **插件脚本**：本地插件脚本和 `extraPlugins` 以完整页面权限运行，只加载可信代码。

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
| `examples/sample-plugin.js` | 可在插件面板中选择的示例本地插件（工具栏 / 行操作 / 快捷键）。 |

`package.json` 中的依赖指向已发布的 `json-tree-kit` npm 版本（`^0.1.8`）。修改 `json-tree-kit` 后需要先发布新版本，再在本目录更新依赖并重新构建适配包以使用更新后的核心。本地联调可临时使用 `pnpm link` 指向检出目录，但提交时应保持 registry 版本号。

## 发布

```bash
cd .dsh-plugins/json-tree-preview
npm publish --access public
```
