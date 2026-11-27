---
title: "从本地写代码到全球可访问：GitHub + Vercel 自动上线 SOP"
excerpt: "记牢这 4 步，以后你用 AI 写完任何一个网站，30 秒就能发布成全球可访问的 HTTPS 正式产品。"
date: "2026-11-27"
category: "上线流程"
color: "#FF70A6"
readTime: "3 分钟"
---

## 为什么每个 AI 开发者都爱 GitHub + Vercel？

在传统年代，上线一个网站要买服务器、装 Linux、配 Nginx、买 SSL 证书、手动上传代码，折腾一整天。

而现代云原生上线流程（CI/CD）只需要 4 步：

1. **本地开发与验收**：在自己电脑运行 `npm run dev`，打开 `http://localhost:3000` 确认页面和功能没问题。
2. **打包自检**：运行 `npm run build`，确保 TypeScript 和 Next.js 生产编译零报错。
3. **推送到 GitHub**：执行 `git add .` → `git commit` → `git push`，代码安全存档到云端仓库。
4. **Vercel 自动部署**：首次在 Vercel 绑定这个 GitHub 仓库后，以后你**每次 `git push`，Vercel 都会在 30 秒内自动重新构建、签发 HTTPS 证书并全球分发上线**！

## 以后怎么往博客发新文章？

只要在 `_posts/` 文件夹里新建一个 `.md` 文件（写好标题、日期、摘要和正文），推一次 GitHub，你的公网博客就会自动多出一篇排版精美的文章！
