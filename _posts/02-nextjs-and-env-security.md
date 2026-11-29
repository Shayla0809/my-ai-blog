---
title: "3 分钟看懂 Next.js 目录结构与 .env 安全红线（P01-02 笔记）"
excerpt: "以后 80% 的 AI 全栈项目都是这套结构：一张清单记住前端页面放哪、后端 API 放哪、密钥绝对不能放哪。"
date: "2026-11-27"
category: "基础速查"
color: "#4ECDC4"
readTime: "4 分钟"
projectId: "P01"
projectName: "个人博客 & AI 作品集主页"
liveUrl: "https://my-ai-blog.673820814.workers.dev/"
repoUrl: "https://github.com/Shayla0809/my-ai-blog"
---

## 1. 什么是前后端分离？（一句话听懂）

你可以把一个网站想象成一家餐厅：

- **前端（浏览器里看到的画面）** = 餐厅大堂与菜单：负责好看、按钮交互、展示内容。这里的代码任何人按 `F12` 都能看到。
- **后端（服务器上跑的逻辑）** = 后厨与收银台：负责查数据库、调用 DeepSeek 等大模型 API、校验支付。外人绝对看不到里面的密钥和代码。

**Next.js 的最大好处**，就是把「前厅」和「后厨」优雅地装进同一个项目里，部署到 Cloudflare 等云平台时自动拆开运行，非常适合一人公司和 AI 编程！

## 2. Next.js 项目里最关键的 5 个地方

```text
p01-blog/
├── src/app/page.tsx           ← 网站首页（访问 / 就是它）
├── src/app/portfolio/page.tsx ← 作品集页（访问 /portfolio 就是它）
├── src/app/api/xxx/route.ts   ← 后端接口（以后接 DeepSeek / 支付全放这里）
├── _posts/*.md                ← Markdown 博客文章，新增一篇自动出现在首页
├── public/                    ← 图片和图标静态文件
├── .env.local                 ← 敏感密钥（API Key）存放地，绝不上传 GitHub！
└── .gitignore                 ← 告诉 Git 哪些文件绝对不要上传（含 .env）
```

## 3. AI 编程最重要的 3 条安全红线

> **红线 1**：任何密码、API Key（DeepSeek / Kimi / Supabase / 飞书 Secret）都只能放 `.env.local` 或 Cloudflare 后台环境变量，**绝不能写死在代码里，也不要发到公开仓库**。

> **红线 2**：凡是以 `NEXT_PUBLIC_` 开头的环境变量都会暴露给前端浏览器，所以**秘密密钥千万不能加 `NEXT_PUBLIC_` 前缀**。

> **红线 3**：用 GitHub 推代码时，不要用账号密码，而是用 **SSH 密钥** 或 **浏览器 OAuth 授权**，既安全又省事。
