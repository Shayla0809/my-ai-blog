---
title: "[P04 完整复盘] 从 Demo 到真实商业 SaaS：Next.js + Dify RAG 工作流 + DeepSeek V4.1 容灾双引擎 + 销售线索闭环"
excerpt: "手把手复盘我的第 4 个上线项目 P04（对应课程 6.1）：如何摒弃简陋的 iframe 和测试感文案，打造表里如一的商业级 AI SaaS 官网——底层接入 Dify RAG 知识库工作流、DeepSeek V4.1 自动容灾降级、LLMOps 评价回传与 n8n/飞书留资转化，并彻底解决 Cloudflare keep_vars 密钥被清空的真实生产坑。"
date: "2026-12-01"
category: "P04 实战复盘"
color: "#60A5FA"
readTime: "12 分钟"
projectId: "P04"
projectName: "FlowCraft AI 智流工坊 SaaS 官网 + Dify RAG 智能客服"
liveUrl: "https://flowcraft-ai-official.673820814.workers.dev/"
repoUrl: "https://github.com/Shayla0809/flowcraft-ai-official"
---

> **复盘说明**：这篇文章关联的是我的第 4 个上线项目——**[`[P04] FlowCraft AI 智流工坊` 企业官网](https://flowcraft-ai-official.673820814.workers.dev/)**。这是我专门按照**“可直接写进个人简历、且经得起面试官深挖”**的标准打造的企业级全栈 AI 项目。

---

## 一、为什么不照搬课程 `6.1`？做出来的 4 次架构与产品进化

原课 `6.1`（录于 2025/02）的做法是：英文模板汉化 + 在 Dify 里接火山方舟 DeepSeek R1 + 网页直接嵌一个 `<iframe>`。如果只做成那样，放在简历里很容易被面试官看出是“低代码套壳 Demo”。

因此我在实战中连续做了 **4 次关键进化**：

1. **时效性校准（2025 R1 → 2026 DeepSeek V4.1）**：核对 2026 年最新 DeepSeek 官方 API 文档，旧版 `deepseek-reasoner` 已退役，全面校准为 **`deepseek-flash`**（1M 上下文 + `thinking: { type: "enabled" | "disabled" }` 双模参数）。
2. **拒绝丑陋的 iframe，自研边缘双引擎网关**：通过 Cloudflare Workers `/api/chat` 服务端代理调用 **Dify Chatflow API**，既把 `DIFY_API_KEY` 死死锁在服务端，又实现了 **Dify RAG 异常/超额时自动毫秒级降级至 DeepSeek V4.1** 的高可用容灾。
3. **补全真实商业转化闭环**：
   - 前端维护 `conversation_id` 实现多轮记忆，支持 **👍/👎** 回传 Dify `/messages/:id/feedbacks` 做 LLMOps 质量闭环；
   - 对话中检测高意向词（企业版/私有化/报价/预约）自动弹出预约卡片，接入 `/api/lead` 支持分发给 **n8n Webhook / 飞书通知**。
4. **“外紧内松”的商业级 UI 打磨**：绝对不在面向终端客户的官网 UI 上暴露“体验 Dify RAG”“已检索 3 条引用片段”“引擎切换”等内部测试字样——**所有复杂工程能力全部藏在后端，前端只呈现干净、可信的商业 SaaS 界面！**

---

## 二、真实全栈架构图（面试可以直接画在白板上）

```text
访客浏览器 (FlowCraft AI 商业官网 + 在线顾问弹窗 + 预约演示表单)
   │
   ├── POST /api/chat ──────────► Cloudflare Workers 边缘网关 (src/worker.ts)
   │                                  ├─ 主引擎：Dify Chatflow API (RAG 切片检索 + 多轮记忆)
   │                                  └─ 容灾兜底：DeepSeek V4.1 (deepseek-flash)
   │
   ├── POST /api/feedback ──────► Dify LLMOps 评价接口 (👍 like / 👎 dislike)
   │
   └── POST /api/lead ──────────► 销售线索网关 (生成工单号 LEAD-xxxxxx)
                                      └─ 分发至 n8n Webhook / 飞书群通知
```

### 核心代码结构
- `docs/FlowCraft_AI_企业知识库手册.md`：上传至 Dify 知识库的真实产品与定价手册
- `src/lib/dify.ts`：Dify Chatflow SSE 流解析、多轮记忆与 DeepSeek V4.1 自动降级网关
- `src/lib/deepseek.ts`：DeepSeek V4.1 兜底流式处理器
- `src/lib/lead.ts`：销售线索校验与 n8n / 飞书 Webhook 分发器
- `src/worker.ts` & `wrangler.jsonc`：Cloudflare Workers 边缘全栈入口（含静态资源托管 `./out`）

---

## 三、Dify RAG 工作流搭建 + 核心提示词（Prompt）

在 Dify 云端（`cloud.dify.ai`）创建 **Chatflow（对话流）**，画布只需 4 个节点：
`用户输入` → `知识检索（选中 FlowCraft_AI_企业知识库手册.md）` → `LLM（上下文绑定 知识检索/result，开启内置记忆）` → `直接回复`。

---

## 四、踩坑实录：Cloudflare 上线必踩的 2 个隐形大坑

1. **坑 1：把密钥填进了「构建变量」，上线后接口永远报“未配置 Key”**
   - **解法**：Cloudflare Worker 设置页有两处变量区——必须填在页面偏上方的 **「运行时变量和密钥 (Runtime Variables and Secrets)」**，下面的「构建变量」只在打包时有效。
2. **坑 2：每次 `git push` 自动部署后，后台手动填的 `DEEPSEEK_API_KEY` 神秘消失！**
   - **原因**：Cloudflare `npx wrangler deploy` 默认行为会清空控制台里手动添加的变量，除非在配置文件里显式声明保留。
   - **解法**：在 `wrangler.jsonc` 中加上一行 **`"keep_vars": true`**，从此任何 `git push` 热更新都不会再抹掉线上密钥！

---

## 五、简历项目描述模板（可直接复制使用）

> **FlowCraft AI — 企业级 RAG 智能客服与获客 SaaS 平台（独立全栈开发 · 已上线）**  
> - **技术栈**：Next.js 15、TypeScript、Tailwind CSS、Cloudflare Workers、Dify Chatflow、DeepSeek V4.1、n8n/飞书 Webhook  
> - **核心工作**：  
>   1. 基于 Dify 搭建私有知识库 RAG 检索对话流，并通过自研 Cloudflare Workers `/api/chat` 边缘代理隐藏 API Key、维护多轮 `conversation_id` 与 👍/👎 质量反馈闭环；  
>   2. 设计双引擎高可用容灾机制，当外部编排接口异常或配额耗尽时毫秒级自动降级至 DeepSeek V4.1（`deepseek-flash`）；  
>   3. 实现高意向关键词识别与销售留资表单，通过 `/api/lead` 联动 n8n / 飞书 Webhook 完成商机实时流转。
