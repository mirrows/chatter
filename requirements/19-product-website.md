# Chatters 产品官网（静态站）

> 状态：实现中（2026-12-03）  
> 目标：为 Chatters 提供一个中英双语、可静态托管的产品介绍与下载入口。  
> 部署域名：`https://chatter.t-n.top/`

## 1. 目标与非目标

### 目标

- 用一页官网解释 Chatters 的定位、核心功能和适用场景。
- 提供 Windows / macOS / Linux / Android 的下载入口。
- 下载链接在每次官网构建时按 GitHub **最新 Release** 资产更新。
- 不依赖后端、数据库或第三方统计；GitHub Pages 静态托管。
- 中英双语切换；中文为默认页面。
- 移动端、桌面端可读；支持浅色/深色主题。

### 非目标

- 不做用户登录、评论、支付或在线客服。
- 不做隐私政策专页（本阶段不接第三方统计）。
- 不承诺未实现的能力：不使用“端到端加密”“10GB 已验证”“全平台自动更新”等表述。

## 2. 信息架构

单页锚点导航：

1. **Header**：Logo、功能、使用方式、界面、下载、FAQ、GitHub、语言切换、主题切换、下载 CTA。
2. **Hero**：产品定位、主 CTA、GitHub 链接、平台/隐私信任标签、当前版本。
3. **Features**：自动发现、本地传输、文字/图片、文件传输、接收确认、桌面体验、Android、设备指纹。
4. **How it works**：同一局域网 → 打开应用 → 拖入/发送。
5. **Screenshots**：桌面端/移动端界面预览。
6. **Download**：四平台卡片；资产 URL 由 `downloads.json` 提供。
7. **Security / local first**：不经过云端、接收确认、SHA-256、未加密提示。
8. **FAQ**：局域网条件、发现失败、云端、文件夹、iOS、未签名、自动更新。
9. **CTA + Footer**：再次下载、GitHub、Releases、文档、反馈。

## 3. 技术栈

| 项 | 方案 |
|---|---|
| 构建 | 根目录 Vite 7 + 独立 `website/vite.config.ts` |
| 页面 | 原生 HTML + TypeScript；不引入 Vue 运行时 |
| 样式 | 手写 CSS，变量配色，响应式 + 深色主题 |
| 图标/图片 | 应用 Logo + 本地真实界面截图；不依赖外部 CDN |
| 语言 | `website/src/zh.ts` / `en.ts`，运行时切换并记忆 |
| 部署 | GitHub Actions → GitHub Pages |
| 域名 | `chatter.t-n.top`，CNAME → `mirrows.github.io` |

## 4. 下载清单

`website/public/downloads.json` 由 workflow 在构建前用
`tools/generate-site-downloads.mjs` 生成，字段：

```json
{
  "tag": "v1.0.0-rc.3",
  "version": "1.0.0-rc.3",
  "releaseUrl": "https://github.com/mirrows/chatter/releases/tag/v1.0.0-rc.3",
  "platforms": {
    "windows": { "installer": "...", "portable": "..." },
    "macos": { "dmg": "...", "appZip": "..." },
    "linux": { "appimage": "..." },
    "android": { "apk": "..." }
  }
}
```

- 优先 GitHub `/releases/latest`（稳定版）。
- 没有稳定版时回退到最新一条 Release。
- 某个平台资产不存在时，前端回退到 Releases 页面。
- 前端 `downloads.json` 加载失败时保留 Releases 兜底链接。

## 5. CI 与 Pages

新增 `.github/workflows/pages.yml`：

- `workflow_run`：仅在 **Release 工作流成功且 event=push（tag 推送）** 后运行。
- `workflow_dispatch`：手动运行。
- PR / 普通 push 不触发官网部署。
- build job：
  - checkout、Node 22.22.2、`npm ci`
  - `gh api` 读取最新 Release
  - 生成 `website/public/downloads.json`
  - `npm run site:build`
  - 上传 Pages artifact
- deploy job：`github-pages` environment，`actions/deploy-pages@v4`。

GitHub Pages 设置：

- Source：**GitHub Actions**
- Custom domain：`chatter.t-n.top`
- Enforce HTTPS：证书签发后开启
- 使用 Actions 部署时不依赖 `CNAME` 文件；域名以仓库 Pages 设置为准。

## 6. DNS

在 `t-n.top` 的 DNS 服务商添加：

```text
类型：CNAME
名称：chatter
值：mirrows.github.io
TTL：300
```

不要使用通配符；Cloudflare 首次签发证书时建议 DNS only。

## 7. 截图与素材

- `website/public/screenshots/` 保存真实 Vue 组件渲染截图。
- 截图 harness：`tools/screenshots/`；使用本地 Vite + Chrome headless 生成，避免提交模拟 UI 组件。
- `website/public/og-image.png` 为 1200×630 社交分享图。
- Logo 来自 `src-tauri/icons/chatters-512.png`。

## 8. 验收

- [ ] `npm run site:typecheck` 通过
- [ ] `npm run site:build` 通过
- [ ] 中文/English 切换完整
- [ ] 1440 / 1024 / 390 宽度无横向滚动
- [ ] 下载按钮指向最新 Release 资产或 Releases 兜底
- [ ] `https://chatter.t-n.top/` 返回 200，HTTPS 生效
- [ ] `404.html` 可用
- [ ] 无外部字体/统计请求
