---
title: "[P04 完整复盘] 10 分钟搭建可写进简历的 AI SaaS 官网 + DeepSeek V4.1 双模智能客服（含 Edge 代理与密钥隔离）"
excerpt: "手把手复盘我的第 4 个上线项目 P04（对应课程 6.1）：如何把原课的 Dify iframe 升级为简历级前后端全栈架构，及时将过时的 DeepSeek R1 校准为 2026 最新 DeepSeek V4.1（deepseek-flash 1M 上下文 + 思考/极速双模切换），并避开 Cloudflare「构建变量 vs 运行时变量」经典坑。"
date: "2026-12-01"
category: "P04 实战复盘"
color: "#60A5FA"
readTime: "10 分钟"
projectId: "P04"
projectName: "FlowCraft AI 智流工坊 SaaS 官网 + DeepSeek V4.1 智能客服"
liveUrl: "https://flowcraft-ai-official.673820814.workers.dev/"
repoUrl: "https://github.com/Shayla0809/flowcraft-ai-official"
---

> **复盘说明**：这篇文章关联的是我的第 4 个上线项目——**[`[P04] FlowCraft AI 智流工坊` SaaS 官网](https://flowcraft-ai-official.673820814.workers.dev/)**。这是我做的**第一个带真实后端 `/api/chat` 接口、需要严格隔离 API Key** 的全栈 AI 产品，也是专门按“可直接写进个人简历”的标准打造的！

---

## 一、课程时效性校准：为什么不照搬原课的 DeepSeek R1？

原课 `6.1` 录制于 **2025 年 2 月**，当时主流还是 `DeepSeek-R1 (deepseek-reasoner)` + Dify `<iframe>` 嵌套。但在我们 **2026 年 12 月** 实际开发时，去核对最新 DeepSeek 官方 API 文档（`api-docs.deepseek.com`）发现：

- 旧版 `deepseek-reasoner` 和 `deepseek-chat` 已经退役，全面升级为 **`deepseek-flash`**（`DeepSeek-V4.1-Flash-1017`，支持 **1M 超长上下文**、384K 输出、图像理解）和 **`deepseek-v4-pro`**；
- 新架构不再靠切两个模型名来区分思考与直答，而是直接对 `deepseek-flash` 传入 **`thinking: { type: "enabled" | "disabled" }`** 即可一键切换「深度思考」与「极速直答」！

> **核心工程原则**：学习老课程时，只学它的**架构思路与业务闭环**，具体用到的模型名、SDK、部署平台一定要按**当下最新官方文档**做校准！

---

## 二、真实全栈架构（为什么能写进简历？）

我没有偷懒嵌第三方 iframe，而是手写了一套同时兼容 **本地 Next.js** 与 **Cloudflare Workers 边缘计算** 的前后端分离架构：

```text
用户浏览器 (React ChatWidget)
   │  POST /api/chat  { messages, thinking: true/false }
   ▼
服务端边缘代理 (本地走 Next.js route.ts / 线上走 Cloudflare src/worker.ts)
   │  读取加密环境变量 DEEPSEEK_API_KEY（前端 F12 永远看不到密钥！）
   │  注入 FlowCraft AI 产品知识库 System Prompt
   ▼
DeepSeek V4.1 官方接口 (https://api.deepseek.com/chat/completions)
   │  返回 SSE 流式数据 (reasoning_content + content)
   ▼
前端实时渲染：可折叠「深度思考过程」卡片 + 流式打字机 Markdown 回复
```

### 核心文件清单
- `src/lib/deepseek.ts`：统一流式转发引擎 + 产品知识库 Prompt（一份代码同时给 Next.js 和 Cloudflare Workers 复用）
- `src/app/api/chat/route.ts`：本地 `npm run dev` 时使用的 Next.js 后端路由
- `src/worker.ts` & `wrangler.jsonc`：线上 Cloudflare Workers 入口（`/api/chat` 走边缘函数，其余页面走 `./out` 静态资源托管）
- `src/components/ChatWidget.tsx`：右下角悬浮客服弹窗（支持 **🧠 深度思考 / ⚡ 极速直答** 一键切换、预设快捷提问、思考链折叠、Markdown 渲染）
- `src/app/page.tsx`：FlowCraft AI SaaS 官网（Hero + 核心能力 Bento Grid + 3 档订阅定价 + FAQ）

---

## 三、让 AI 一次写出的核心提示词（Prompt 模板）

```text
请帮我在 projects/p04-ai-saas-official 目录下，搭建一个可直接放进简历的 AI SaaS 产品官网「FlowCraft AI（智流工坊）」+ DeepSeek V4.1 流式智能客服。

【技术架构与安全要求】
1. 前端：Next.js 15 + Tailwind CSS v4 暗黑质感 SaaS 风格（Hero、4卡片核心能力 Bento Grid、3档定价表、FAQ、右下角悬浮客服弹窗）。
2. 后端代理（禁止前端直连大模型）：
   - 抽离共享核心 src/lib/deepseek.ts，从环境变量读取 DEEPSEEK_API_KEY（默认模型 deepseek-flash，接口 https://api.deepseek.com），支持传入 thinking: { type: "enabled" | "disabled" }。
   - 同时提供 Next.js 接口 src/app/api/chat/route.ts（本地开发用）与 Cloudflare Workers 入口 src/worker.ts + wrangler.jsonc（线上边缘部署用）。
   - 做好 .gitignore，确保 .env.local 绝不提交到 GitHub。
3. 客服弹窗交互（ChatWidget.tsx）：
   - 实时解析 SSE 流里的 reasoning 和 content，上方提供可折叠的「深度思考过程 (DeepSeek V4.1)」卡片，下方渲染 Markdown 回答。
   - 底部提供「🧠 深度思考 / ⚡ 极速直答」双模切换按钮与 3 个快捷提问按钮。
```

---

## 四、上线实战踩坑实录（价值千金的 2 个真实坑）

1. **坑 1：`git push` 报错 `ERROR: Repository not found`**
   - **原因**：本地 `git remote` 配成了 `flowcraft-ai-saas-official.git`，而 GitHub 建的仓库名是 `flowcraft-ai-official.git`。
   - **解法**：`git remote set-url origin git@github.com:Shayla0809/flowcraft-ai-official.git` 修正后秒推成功。
2. **坑 2：明明在 Cloudflare 配了 `DEEPSEEK_API_KEY`，线上客服还是报“未配置 Key”！**
   - **原因**：Cloudflare Worker 的 `设置` 页面里有**两个**长得很像的变量区——下面挨着 `API 令牌 / 构建缓存` 的是 **「构建变量 (Build)」**（只在打包编译时有效），而网页上线后 `/api/chat` 读取的是页面上方的 **「运行时变量和密钥 (Runtime Variables and Secrets)」**！
   - **解法**：把 `DEEPSEEK_API_KEY` 加到页面上方的 **「运行时变量和机密」** 里并保存部署，立刻返回 `HTTP 200` 流式回答！

---

## 五、简历亮点提炼（面试可直接这样讲）

> **FlowCraft AI — AI 工作流与智能客服 SaaS 平台（独立全栈开发 · 已上线）**  
> - 基于 Next.js 15 与 Cloudflare Workers 实现静态前端 + 边缘 API 同域部署，通过服务端代理隔离 `DEEPSEEK_API_KEY` 防前端泄露；  
> - 接入最新 DeepSeek V4.1（`deepseek-flash` 1M 上下文）SSE 流式接口，支持「深度思考链折叠展示 / 极速直答」双模实时切换与私有知识库问答。
