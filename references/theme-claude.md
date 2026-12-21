# Claude 风格：产品应用适配

读取本文件时同时遵守 [visual-system.md](visual-system.md) 和 [typography-system.md](typography-system.md)。

## 风格定位

使用暖奶油画布、珊瑚色主操作、暖黑文字和衬线标题，形成有人文感、编辑感和思考氛围的 AI 工作区。深暖黑表面用于代码、模型和技术预览，不把整页做成深色。

适合 AI 助手、知识分析、研究、内容生成、模型管理和带有解释性内容的运营工具。

## 核心令牌

| 语义 | 值 |
|---|---:|
| 主操作 | `#CC785C` |
| 主操作按下 | `#A9583E` |
| 页面背景 | `#FAF9F5` |
| 柔和表面 | `#F5F0E8` |
| 卡片表面 | `#EFE9DE` |
| 深色表面 | `#181715` |
| 一级文字 | `#141413` |
| 正文 | `#3D3D3A` |
| 辅助文字 | `#6C6A64` |
| 边框 | `#E6DFD8` |

实现时使用 [assets/claude-tokens.css](../assets/claude-tokens.css)。
React 项目可参考[按钮、输入框、卡片、标签与分隔线](../examples/claude-react/README.md)。

## 字体

- 英文标题：Copernicus / Tiempos Headline；无授权资产时使用 Cormorant Garamond、EB Garamond 或 Georgia。
- 中文标题：Noto Serif SC、思源宋体、宋体系统回退。
- 中英文正文：StyreneB / Inter 搭配 Noto Sans SC、苹方、微软雅黑。
- 代码：JetBrains Mono 或系统等宽字体。
- 标题通常使用 400–500 字重；中文衬线标题为屏幕可读性允许 500–600。

## 页面骨架与组件

- 主内容使用暖奶油背景；侧栏可使用深暖黑，当前项使用珊瑚色。
- 主按钮珊瑚底暖黑字，8px 圆角；该配对达到正文级对比度。次按钮奶油底暖黑字。
- 卡片使用奶油色块和极弱边框，通常不使用阴影。
- 代码、终端、模型比较和技术详情可使用深暖黑表面。
- 标题有编辑感，但筛选、表格、输入框和高密度信息继续使用无衬线正文。
- AI 建议必须标明来源、置信度和确认操作，不能只靠暖色视觉表达可信度。

## 图形工作台

- 画布使用暖白，节点使用奶油或白色表面。
- 选中链路使用珊瑚色；成功、警告、错误继续使用业务语义色。
- AI 推理、模型调用或代理路径可使用深色详情面板或深色分组，不把整张图改成暗色。
- 节点标题可以使用衬线，但节点元数据和关系标签使用无衬线或等宽字体。

## 避免

- 不把所有正文改成衬线字体。
- 不使用冷蓝作为默认主操作。
- 不使用大面积渐变、玻璃拟态或强阴影。
- 不把营销页的超大衬线标题直接套入高密度后台。

## 来源

改编自
[awesome-design-md / Claude DESIGN.md](https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/claude/DESIGN.md)，
用于中后台场景的非官方适配。
