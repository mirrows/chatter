# 官网截图 harness

官网截图使用真实 Vue 组件渲染（注入 Pinia 演示状态），而不是手绘占位图。

## 生成

```bash
# 1. 启动根 Vite（包含 src/ 与 tools/screenshots）
npx vite --host 127.0.0.1 --port 5174

# 2. 用 Chrome headless 截图（macOS 路径示例）
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
$CHROME --headless=new --disable-gpu --hide-scrollbars \
  --window-size=760,760 --virtual-time-budget=4000 \
  --screenshot=website/public/screenshots/desktop-chat.png \
  'http://127.0.0.1:5174/tools/screenshots/index.html?view=chat&theme=light'
```

可用视图：

- `view=devices`：设备列表
- `view=chat`：会话与文件传输
- `view=settings`：设置页

移动端使用 `390×844` 窗口；`hero-devices.png` 使用 `760×420`。
`og.html` 用于生成 1200×630 的社交分享图。
