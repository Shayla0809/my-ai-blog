---
title: "[P05 完整复盘] 用 Agent Skill 工程化打造高转化 SaaS 落地页：PickRadar 选品雷达 AI 从规范沉淀到 Cloudflare 上线"
excerpt: "手把手复盘我的第 5 个上线项目 P05（对应课程 5.4 + 6.8）：如何把落地页设计心法封装成可长期复用的 Agent Skill（三层渐进式加载），沉淀 DESIGN.md 视觉与动效规范，彻底摆脱廉价“黑紫 AI 套壳味”，并打造带交互式利润试算器与 375px 移动端适配的 11 板块 PickRadar AI 落地页。"
date: "2026-12-06"
category: "P05 实战复盘"
color: "#C084FC"
readTime: "8 分钟"
projectId: "P05"
projectName: "PickRadar AI 高转化产品落地页"
liveUrl: "https://pickradar-landing.673820814.workers.dev/"
repoUrl: "https://github.com/Shayla0809/pickradar-landing"
---

> **复盘说明**：这篇文章关联的是我的第 5 个上线项目——**[`[P05] PickRadar 选品雷达 AI` 高转化产品落地页](https://pickradar-landing.673820814.workers.dev/)**。和前 4 个项目最大的不同在于：这次不只做了一个网页，而是先沉淀了一套**以后做任何产品都能直接复用的 Agent Skill 工程资产**。

---

## 一、为什么不直接让 AI“帮我写个落地页”？

很多新手用 AI 生成官网时，每次都会在聊天框里重复粘贴一大段提示词，结果还是容易做出那种**“黑紫霓虹渐变 + 浮夸大字 + 假大空文案”的廉价 AI 套壳页面**。

结合课程 `5.4` 与 `6.8`，我在 P05 采用了先**规范工程化、再生成页面**的做法：

1. **封装 `high-converting-landing-page` Skill**：把落地页的 11 段式转化骨架、设计系统规则和动效物理曲线写进 `.agents/skills/high-converting-landing-page/` 文件夹（`SKILL.md` + 参考规范）。
2. **三层渐进式加载（Progressive Disclosure）**：
   - **第 1 层（Metadata）**：平时只读取 `SKILL.md` 顶部的 `name` 和 `description`，几乎不占上下文 Token；
   - **第 2 层（Instructions）**：只有明确触发该 Skill 时，才加载完整页面结构与审美约束；
   - **第 3 层（Resources）**：按需读取具体的动效与排版参考文档。

---

## 二、高转化落地页的 11 板块骨架 & 去“AI 味”美学

在生成 **PickRadar 选品雷达 AI**（面向跨境电商卖家的 AI 选品与利润测算 SaaS）落地页时，严格落定了以下两点：

### 1. 首屏 3 秒必答 3 个问题 + 11 板块标准转化流
- **给谁用（Who）**：一人公司卖家、Takealot / 亚马逊精品运营、多店铺跨境选品团队；
- **解决什么痛点（Problem）**：告别手工翻 1688 比价和按计算器，防止漏算抛重费/佣金/退货损耗导致“卖一单亏一单”；
- **能拿到什么结果（Outcome）**：10 分钟核价缩短到 30 秒，差评归因自动生成工厂改款清单。

整页按高转化漏斗从上到下编排为 **11 个完整板块**：
`1. Navbar` → `2. Hero` → `3. Benefits (核心收益)` → `4. Use Cases (适用人群)` → `5. Features (核心功能)` → `6. Testimonials (用户证言)` → `7. Integrations (生态集成)` → `8. Pricing (定价)` → `9. FAQ (常见问题)` → `10. Final CTA (页尾行动召唤)` → `11. Footer`。

### 2. 沉淀 `DESIGN.md`：浅色杂志质感 + 物理动效规范
在项目根目录沉淀了 `DESIGN.md`，确保后续多页面扩展不跑偏：
- **Light Editorial SaaS 配色**：暖象牙白画布 `#FAF9F6` + 纯白卡片 `#FFFFFF`（`1px` 暖灰描边 `#E7E5E4`）+ 深炭黑文字 `#111827` + 翡翠绿主强调 `#059669` + 琥珀金徽章 `#D97706`；
- **Emil Kowalski 动效曲线**：禁用默认 `ease` 与迟钝的 `ease-in`，统一使用 `cubic-bezier(0.23, 1, 0.32, 1)`；按钮微交互控制在 `140ms`（`active:scale-[0.97]`），卡片悬停 `220ms` 轻微上移，并完整支持 `prefers-reduced-motion: reduce`。

---

## 三、核心交互与移动端打磨细节

1. **交互式利润沙盒（`ProfitCalculator.tsx`）**：不是干巴巴的文字介绍，而是直接在页面中嵌入了可实时调参试算的利润计算器，让访客现场体验选品核价逻辑。
2. **375px 手机端精细适配**：本地构建后在 375px 窄屏检查时，发现顶部导航栏品牌名与 CTA 按钮存在换行挤压问题，随后专门提交了样式修复（`9cb34d7`），确保移动端单行清爽对齐。
3. **静态导出与 Cloudflare 自动部署**：`next.config.ts` 开启 `output: "export"`，配合 `wrangler.jsonc` 指向 `./out` 静态目录，推送 `Shayla0809/pickradar-landing` 后在 Cloudflare Workers 一键完成全球 HTTPS 部署。

---

## 四、本项目收获总结

- **学会了 Skill 复用思维**：不再靠“临时灵光一闪写 Prompt”，而是把经过验证的页面结构与审美标准沉淀成可版本化管理的 Skill 资产；
- **打通“设计规范 → 代码生成 → 移动端验收 → Cloudflare 上线”闭环**：从 P01 的手工改造模板，进化到 P05 用规范驱动 AI 稳定产出商业级产品落地页。
