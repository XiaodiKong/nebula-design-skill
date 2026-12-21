# Claude 主题的 React 组件

从早期 React 页面提炼出五个控件，沿用 [Nebula 的主题令牌](../../assets/claude-tokens.css)。适用于 React 18 及以上、TypeScript 和自动 JSX 运行时。组件本身不依赖 Tailwind。

在已有应用中先检查按钮、表单和卡片库。已有同类组件时，优先适配现有组件。全新页面可复制本目录的 TSX 和 CSS 文件，在应用入口先加载主题，再加载控件样式。主题文件含页面级样式，已有全局样式的应用可只映射变量并保留可见的键盘焦点。

```tsx
import "../../assets/claude-tokens.css";
import "./controls.css";
import { Badge, Button, Card, Divider, Input } from "./controls";

export function ResearchForm() {
  return (
    <form role="search" action="/search">
      <Card>
        <Badge>知识库</Badge>
        <Input name="q" label="检索问题" hint="输入关键词或完整问题" required />
        <Divider />
        <Button type="submit">搜索</Button>
      </Card>
    </form>
  );
}
```

将表单地址换成应用实际路由。普通按钮默认使用 `type="button"`。传入 `error` 时输入框会显示错误、关联说明并保留外部描述。卡片只负责布局，导航交给链接，动作交给按钮。

验证时检查键盘顺序、点击标签聚焦、错误提示关联、禁用按钮和窄屏换行。新增变体应复用语义令牌，避免在业务页重复维护颜色表。
