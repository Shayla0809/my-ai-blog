---
title: "[P01 完整复盘] 从 0 到 1 用 AI 打造并上线 Neobrutalism 撞色博客：每一步操作、核心提示词与排坑实录"
excerpt: "手把手复盘我的第 1 个上线项目 P01：从零环境装 Git、修 Windows Node 24 网络坑，到给 AI 下什么提示词生成撞色博客、SSH 推送 GitHub，再到避开 Vercel 手机号限制用 Cloudflare Workers 自动上线。"
date: "2026-11-29"
category: "P01 实战复盘"
color: "#FFE600"
readTime: "10 分钟"
projectId: "P01"
projectName: "个人博客 & AI 作品集主页"
liveUrl: "https://my-ai-blog.673820814.workers.dev/"
repoUrl: "https://github.com/Shayla0809/my-ai-blog"
---

> **复盘说明**：这篇文章关联的是我的第 1 个上线项目 **`[P01] 个人博客 & AI 作品集主页`**。写这篇复盘的目的不是列几条空洞的注意事项，而是**把我从空白电脑到公网可访问的每一步动作、给 AI 下的核心提示词、执行的命令以及踩过的真实坑全部还原**，方便以后做任何新网站直接照抄流程。

---

## 一、项目立项与目标拆解（为什么要先做它？）

- **对应课程**：`1.3` 环境搭建 + `2.1~2.4` 全栈认知/Git/安全 + `10.4` Cloudflare 部署 + `11.1` 个人博客模板
- **为什么把博客放第 1 个做**：原课程把部署上线放在第 10 章，但如果一直只在本地写代码不上线，很难真正理解产品交付流程。所以第 1 步就先做一个**纯静态、零数据库的个人博客 + 作品集主页**，把「本地写代码 → GitHub 托管 → 云端自动构建上线」这条高速公路一次性打通！
- **选用的技术栈**：`Next.js 15 (App Router)` + `Tailwind CSS v4` + `Markdown (gray-matter + remark)` + `Cloudflare Workers 静态托管`

---

## 二、第一步：用飞书 API 搭好学习看板，把“学编程”变成打勾闯关

在正式写代码之前，我先让 AI 帮我把 56 课时课程拆解为 **25 个上线大项目 + 142 个小任务**，并用飞书开放平台自建应用 API 把本地 `ROADMAP.md`、飞书多维表格、飞书云文档三端打通。

### 给 AI 的需求拆解提示词（可直接复用）

```text
这是我购买的 AI 编程实战课飞书图文课件和 B 站目录。
我没有时间逐集看几十小时视频，但我想把老师的每个项目都用你做出来并真正上线，重点学工程全流程。
请你：
1. 先帮我读取目录并跳过重复的工具安装教学，把部署上线前置到第 1 个项目；
2. 把每个上线项目拆成一个大任务，大任务下按「课件拆解 → 环境/账号准备 → 初始化 → 核心开发 → 本地验证 → 上线部署 → 复盘」拆成 6~7 个小任务；
3. 帮我通过飞书自建应用 API，把大任务和小任务同步到飞书多维表格和云文档里，以后每完成一个小任务你就用脚本帮我一键打勾。
```

---

## 三、第二步：Windows 零基础开发环境搭建 & 3 个真实排坑

### 2.1 检查本机环境

第一步先让 AI 检查电脑里有没有 `Node.js`、`npm` 和 `Git`：

```powershell
node -v
npm -v
git --version
```

当时检查结果是：**Node.js (`v24.18.0`) 已安装**，但接连遇到 3 个非常典型的 Windows 坑，全部一次性永久解决：

1. **坑 1：PowerShell 报错禁止运行 `npm.ps1`**
   - **原因**：Windows 默认禁止 PowerShell 执行 `.ps1` 脚本。
   - **解法（跑一次永久生效）**：
     ```powershell
     Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
     ```
2. **坑 2：电脑没装 Git，桌面版安装包因缺少管理员 UAC 弹窗卡住**
   - **解法**：直接从 Git for Windows 官方 Release 下载免管理员权限的 `MinGit-2.56.1-64-bit.zip`，解压到 `C:\Users\用户名\AppData\Local\Programs\Git`，并把 `\cmd` 写入用户环境变量 `Path`。
3. **坑 3：Windows + Node 24 执行 `npm install` 卡死无响应**
   - **原因**：Node 24 在 Windows 上默认优先走 IPv6 连接，导致下载依赖和请求海外接口频繁超时。
   - **解法（永久生效，后面 24 个项目全受益）**：
     ```powershell
     npm config set registry https://registry.npmmirror.com
     [Environment]::SetEnvironmentVariable("NODE_OPTIONS", "--dns-result-order=ipv4first", "User")
     ```

### 2.2 配置 Git 身份与 SSH 免密密钥（安全规范）

GitHub 早已不支持用账号密码 `git push`，标准安全做法是生成本机 ED25519 SSH 密钥：

```powershell
git config --global user.name "ZSx"
git config --global user.email "673820814@qq.com"
git config --global init.defaultBranch main
ssh-keygen -t ed25519 -C "673820814@qq.com" -f "$env:USERPROFILE\.ssh\id_ed25519"
Get-Content "$env:USERPROFILE\.ssh\id_ed25519.pub"
```

把输出的 `ssh-ed25519 AAAA...` 整行复制，打开 `https://github.com/settings/ssh/new` 粘贴保存。**配好这一次，以后 25 个项目推代码永远安全免密！**

---

## 四、第三步：用 AI 生成 Neobrutalism 撞色卡片风博客（核心提示词 + 目录解析）

确定好风格为老师 `11.1` 课演示的 **新粗野主义（Neobrutalism）撞色卡片风** 后，我用下面这套结构化 Prompt 让 AI 一次性搭出完整可编译项目（避免反复返工的关键在于：**把视觉规则、目录结构、数据驱动方式一次性说清楚**）：

### 生成博客的核心提示词（Prompt 模板）

```text
请帮我在 projects/p01-blog 目录下从零搭建一个 Next.js 15 (App Router) + Tailwind CSS v4 + Markdown 静态博客，并作为我后续 25 个 AI 实战项目的作品集主页。

【视觉风格要求：新粗野主义 Neobrutalism 撞色卡片风】
- 背景采用暖米白网格/波点画布（#FFFDF5）
- 所有卡片与按钮使用 3px 纯黑实线边框 + 硬阴影（box-shadow: 6px 6px 0 #111），悬停时有按压位移动效
- 撞色色板：明黄 #FFE600、亮粉 #FF70A6、薄荷绿 #4ECDC4、天蓝 #60A5FA、浅紫 #C084FC
- 全部使用中文界面，不要依赖容易裂图的外部图片 URL，图标统一使用 lucide-react

【核心功能与页面结构】
1. 首页（src/app/page.tsx）：
   - 顶部 Hero 撞色大卡片（个人简介 + 实时项目战绩统计卡片）
   - 最新实战复盘博客列表（读取 _posts/*.md，支持展示关联的项目编号）
   - AI 实战作品集预览区（每张卡片带状态标签：已上线/进行中/计划中，以及直达线上地址和复盘文章的按钮）
2. 独立作品集页（src/app/portfolio/page.tsx）：集中展示所有实战项目与技术栈标签
3. 文章详情页（src/app/posts/[slug]/page.tsx）：用 gray-matter + remark-html 渲染 Markdown 正文，头部展示关联项目、线上演示与 GitHub 源码入口
4. 安全与配置：做好 .gitignore，确保 .env.local 与 node_modules 绝不提交到 GitHub

写完后请执行 npm install 和 npm run build 验证 TypeScript 与静态页面编译全部零报错，再启动 localhost:3000 供我验收。
```

### 读懂 AI 生成的核心目录（以后 80% 项目都长这样）

```text
projects/p01-blog/
├── _posts/                        ← 所有 Markdown 博客文章，新增 .md 自动上首页
├── src/lib/posts.ts               ← 负责读取 _posts/*.md 并转成 HTML
├── src/lib/portfolio.ts           ← 25 个 AI 实战项目的数据清单（改状态/填链接就在这）
├── src/app/layout.tsx             ← 全局顶部导航栏与黑色撞色页脚
├── src/app/globals.css            ← Neobrutalism 边框、阴影与 Markdown 排版样式
├── src/app/page.tsx               ← 网站首页
├── src/app/portfolio/page.tsx     ← 作品集专页
├── src/app/posts/[slug]/page.tsx  ← 文章详情页（SSG 静态预渲染）
├── next.config.ts                 ← 开启 output: "export" 输出纯静态 HTML
└── wrangler.jsonc                 ← Cloudflare Workers 静态资源部署配置
```

---

## 五、第四步：本地构建验收 & 首次推送 GitHub

写完代码后，**不要只看开发模式 (`npm run dev`)，上线前一定要跑一次生产编译 (`npm run build`)**，确保没有隐藏的 TypeScript 或打包错误：

```powershell
cd e:\AI_kejianxiazai\projects\p01-blog
npm install --no-audit --no-fund
npm run build
npm run dev
```

打开 `http://localhost:3000` 逐一验收首页、`/portfolio` 和文章详情页均零报错后，在 GitHub 新建空仓库 `Shayla0809/my-ai-blog`（不勾 README），执行首次存档并推送：

```powershell
git init
git add .
git commit -m "feat: init neobrutalism personal blog and AI portfolio"
git remote add origin git@github.com:Shayla0809/my-ai-blog.git
git push -u origin main
```

---

## 六、第五步：放弃 Vercel 转战 Cloudflare Workers 自动上线实录

这一步是我踩坑最多、也收获最大的一步，完整还原如下：

### 5.1 为什么临时放弃了课程原定的 Vercel？
1. 首次在 Vercel 点 `Continue with GitHub` 提示邮箱已被旧账号占用，需要用邮箱登录再绑定；
2. 邮箱登录后 Vercel 要求短信验证，选 `+86` 中国手机号后直接触发风控报错：
   `The verification phone number has been temporarily blocked. Please wait 12 hours`
3. **果断切换方案**：改用 **Cloudflare Workers / Pages**——免手机号、免信用卡、GitHub 一键登录，而且免费额度极大（静态站点不限流量，Workers 每天 10 万次免费请求），后面 20 多个项目全挂上去也绰绰有余！

### 5.2 Cloudflare 首次构建“前 4 步绿灯、最后一步部署失败”怎么修的？
在 Cloudflare 后台进入 **计算 → Workers 和 Pages** 连接 GitHub 仓库 `my-ai-blog` 后，Cloudflare 自动执行：
- 构建命令：`npm run build` ✅（成功）
- 部署命令：`npx wrangler deploy` ❌（失败）

**原因**：Cloudflare 新版 Workers 静态托管需要仓库里明确提供两个配置，告诉它“先导出静态 HTML 到 `out/`，再把 `out/` 目录发上线”：

1. 在 `next.config.ts` 中加入静态导出：
   ```ts
   const nextConfig: NextConfig = {
     output: "export",
     images: { unoptimized: true },
   };
   ```
2. 在项目根目录新建 `wrangler.jsonc`：
   ```jsonc
   {
     "name": "my-ai-blog",
     "compatibility_date": "2025-11-01",
     "assets": {
       "directory": "./out",
       "not_found_handling": "404-page"
     }
   }
   ```

把这两个文件 `git push` 上去后，**Cloudflare 自动检测到 GitHub 新提交，1 分钟内 5 步全绿自动上线**，拿到正式公网地址：`https://my-ai-blog.673820814.workers.dev/`！

### 5.3 国内不挂代理打不开怎么解决？（真实上线必懂知识）
- **原因**：不是代码有问题，而是 Cloudflare 默认送的共享后缀 `*.workers.dev`（以及 `*.vercel.app`）已被国内运营商统一拦截。
- **解法**：后续花 **10~20 元/年** 买 1 个自己的便宜域名（如 `.top` / `.xyz` / `.site`），在 Cloudflare 后台「域和路由 → 添加自定义域」直接绑定（**无需备案**），即可实现国内手机/电脑直连秒开，且 1 个主域名可免费裂变无限个子域名给后面 24 个项目共用！

---

## 七、第六步：日常维护 SOP（以后如何更新博客？）

以后每上线一个新项目（如 `P02`、`P03`...），更新博客只需要 **30 秒**：
1. 在 `_posts/` 新增一篇按本篇标准写的深度实战复盘 `.md`（填上 `projectId`、`liveUrl`、`repoUrl`）；
2. 在 `src/lib/portfolio.ts` 里把对应项目改成 `status: "已上线"` 并填上 `liveUrl` 与 `reviewSlug`；
3. 本地 `npm run build` 确认无错 → `git add . && git commit && git push` → Cloudflare 30 秒自动热更新全网！
