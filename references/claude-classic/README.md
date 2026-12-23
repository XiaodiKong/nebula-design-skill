# Claude Frontend Style 经典版

经典版用于维护沿用暖米色画布、Fraunces 标题和珊瑚色强调的旧界面。设计规范、组件示例和工程清单来自 [Claude Frontend Style 625ffef](https://github.com/XiaodiKong/claude-frontend-style/tree/625ffef8da77fc5dc0801902064f3f9b4cb81e9c)，沿用 [MIT 许可证](LICENSE)。

## 选择与使用

- 在 Nebula 中明确指定「Claude 经典版」或 `claude-frontend-style` 后，按[经典设计规范](references/design-system.md)选择按钮、输入框、卡片与排版。仅指定 Claude 时沿用 Nebula 的常规主题。
- 用浏览器打开[组件演示](assets/design-system-demo.html)对照样式。页面会请求 Google Fonts，离线时使用回退字体。
- 交付前按[开发规范第 10 节](references/development-standards.md#10-自检清单)复核代码、可访问性、性能、响应式设计、状态和语义结构。原版有 29 项，本版补充了键盘操作检查。已有项目沿用自身技术栈和组件约定，注明不适用的检查项。

## 单独安装

在 Nebula 仓库根目录用 Python 3 运行以下命令，生成独立的 Claude Skill 安装包。脚本仅使用标准库，输出文件需使用未占用的路径。

```sh
python3 scripts/package-claude-classic.py ~/Downloads/claude-frontend-style.skill
```

该包使用原版的独立触发规则。安装后，前端任务可能自动使用经典版。只希望按需使用时，直接在 Nebula 中指定经典版即可。

上传前用 `unzip -t ~/Downloads/claude-frontend-style.skill` 检查压缩包。安装后可用「生成带标题、输入框和主按钮的页面」验证字体、颜色与键盘焦点。
