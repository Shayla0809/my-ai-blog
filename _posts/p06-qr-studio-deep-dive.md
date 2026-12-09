---
title: "[P06 完整复盘] Google Stitch + GitHub 开源二开复刻“草料二维码”：码匠 QRStudio 从选型到 Cloudflare 上线"
excerpt: "手把手复盘我的第 6 个上线项目 P06（对应课程 6.5）：如何筛选 MIT 协议开源库 qr-code-styling，结合 Google Stitch 原型与 Next.js 16 静态导出打造免登录二维码工具站，并记录部署 Cloudflare 时踩过的 3 个真实工程坑。"
date: "2026-12-09"
category: "P06 实战复盘"
color: "#FF9F1C"
readTime: "7 分钟"
projectId: "P06"
projectName: "码匠 QRStudio（开源二开二维码工具站）"
liveUrl: "https://qr-studio.673820814.workers.dev/"
repoUrl: "https://github.com/Shayla0809/qr-studio"
---

> **复盘说明**：这篇文章关联的是我的第 6 个上线项目——**[`[P06] 码匠 QRStudio` 二维码生成与美化工具站](https://qr-studio.673820814.workers.dev/)**。和前几个项目不同，这次我完整走了一遍“**开源选型查协议 → Google Stitch 画原型 → 本地二开编码 → 真机扫码验收 → GitHub + Cloudflare CI/CD 上线**”的全流程。

---

## 一、为什么“自建骨架 + 开源核心库”，而不是整站克隆？

做开源二开通常有两条路：要么直接克隆别人的完整网站改界面，要么自己搭熟悉的前端骨架再引入专业开源核心库。P06 选择了后者：

1. **开源协议（License）先过关**：核心库选用 GitHub 上的 [`kozakdenys/qr-code-styling`](https://github.com/kozakdenys/qr-code-styling)，确认是 **MIT License**（允许修改、部署上线甚至商业化，只需保留原作者版权声明，避开 GPL 等传染性协议风险）。
2. **跳过 80% 底层重复造轮子**：二维码的矩阵编码、容错率算法和 SVG/Canvas 渲染非常繁琐且容易出现手机兼容问题；交给成熟开源库，我们就能把精力全放在产品体验上。
3. **复用熟悉的技术栈**：继续使用已经跑熟的 **Next.js + React + Tailwind + Cloudflare Workers**，没有任何历史代码包袱。

---

## 二、Google Stitch 画原型：先定图纸再写代码

在动手写任何一行 React 代码前，先用 **Google Stitch** 生成了首页和美化弹窗原型，把默认配色从暗红浅粉调成了贴合“草料二维码”气质的**清爽翠绿主题（主色 `#006948` + 浅绿纸底色 `#F5FBF5`）**。

导出 `.zip` 后把 `docs/code.html` 放进项目根目录作为上下文参考：
- **为什么要导出 HTML，而不是只看截图？** 截图只能看个大概，HTML 里包含精确的色值、圆角、间距和中文文案，能让后续 React 组件实现像素级还原。

---

## 三、核心架构与二次开发亮点

在 `projects/p06-qr-code` 中，按职责拆分为四个清晰模块：

1. **配置与数据契约（`lib/qr-types.ts`）**：统一定义域名、前景色/背景色、4 种码点形态、3 种码眼风格、中心徽标、容错等级和底部提示文字，并负责转换成 `qr-code-styling` 所需的参数结构。
2. **动态渲染引擎（`components/QrCodeRenderer.tsx`）**：
   - **为什么要用 `useEffect` 动态 `import("qr-code-styling")`？** Next.js 打包时会在服务端预渲染页面，而 `qr-code-styling` 依赖浏览器 DOM 与画布；动态导入可以彻底避免服务端构建报 `window is not defined`。
   - **高清 PNG 合成 + 矢量 SVG 导出**：当用户填写了底部提示文字时，自动将生成的 PNG 与底部文字居中合成为一张 640px 清晰图片；同时也支持直接导出适合印刷排版的矢量 SVG。
3. **草稿模式美化弹窗（`components/BeautifyModal.tsx`）**：
   - 弹窗内维护独立的 `draft` 草稿状态，试色、换码点、上传本地品牌 Logo 时不会污染外面的主二维码；点击「应用样式」才同步生效，并在弹窗内直接提供「导出高清 PNG」与「导出矢量 SVG」。
   - 开启中心徽标或上传自定义 Logo 时，自动将容错等级提升至 `Q` 级以上，保障手机真机扫码识别率。

---

## 四、本次上线踩过的 3 个真实工程坑（复盘价值最高）

1. **坑 1：Cloudflare 构建第一步直接报 `Fetching repository failed`**
   - **原因**：在 GitHub 新建了 `Shayla0809/qr-studio` 空仓库后就去点部署，本地代码还没执行 `git add` / `git commit` / `git push`，Cloudflare 拉取 `main` 分支扑了个空。
   - **解决**：补齐本地提交并推送到 `origin/main`，在 Cloudflare 点「重试构建」立刻通过。
2. **坑 2：部署状态显示“就绪”，但顶部提示“未启用任何 URL”**
   - **原因**：`wrangler.jsonc` 未开启默认的 `workers.dev` 路由开关。
   - **解决**：在 Cloudflare 服务面板的「设置 / 域和路由」中启用 `workers.dev` 子域名，即刻拿到 `https://qr-studio.673820814.workers.dev/`。
3. **坑 3：线上打开样式全丢、只剩纯文字“裸奔”**
   - **原因**：Next.js 16 使用 `@tailwindcss/turbopack`，在修改 `next.config.ts` 开启 `output: "export"` 时不小心去掉了原有的 `turbopack.rules`（`*.css` 加载器配置），导致云端 `npm run build` 跳过了 Tailwind 编译。
   - **解决**：补回 `turbopack.rules` 并重新本地验证 `npm run build`（确认产出 21 KB 完整 CSS 文件）后推送 `git push`，Cloudflare 自动触发 CI/CD 重新部署恢复正常。

---

## 五、项目收获总结

通过 P06 的实战，不仅收获了一个免登录、本地即时生成、真机扫码实测可用的 **码匠 QRStudio** 工具站，更重要的是打通了 **“GitHub 开源协议审查 → Stitch 原型驱动开发 → Next.js 16 + Turbopack 静态导出排查 → Cloudflare 自动部署”** 的完整工程闭环。
