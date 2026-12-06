export interface PortfolioProject {
  id: string;
  name: string;
  stage: string;
  summary: string;
  stack: string[];
  status: "已上线" | "进行中" | "计划中";
  accent: string;
  liveUrl?: string;
  repoUrl?: string;
  reviewSlug?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "P01",
    name: "个人博客 & AI 作品集主页",
    stage: "阶段 0 · 上线闭环",
    summary: "新粗野主义撞色卡片风个人博客，打通本地开发 → GitHub → Cloudflare 自动部署。",
    stack: ["Next.js 15", "Tailwind v4", "Markdown", "Cloudflare"],
    status: "已上线",
    accent: "#FFE600",
    liveUrl: "https://my-ai-blog.673820814.workers.dev/",
    repoUrl: "https://github.com/Shayla0809/my-ai-blog",
    reviewSlug: "p01-neobrutalism-blog-deep-dive",
  },
  {
    id: "P02",
    name: "上班摸鱼神器 Chrome 插件",
    stage: "阶段 1 · 前端与插件",
    summary: "一键将知乎页面伪装为飞书云文档样式的 Manifest V3 浏览器扩展（含 Alt+M 老板键、复制答案与侧边栏）。",
    stack: ["Chrome Extension", "Manifest V3", "Side Panel"],
    status: "已上线",
    accent: "#4ECDC4",
    liveUrl: "https://my-ai-blog.673820814.workers.dev/downloads/zhihu-to-feishu-v1.0.0.zip",
    repoUrl: "https://github.com/Shayla0809/zhihu-to-feishu",
    reviewSlug: "p02-zhihu-to-feishu-deep-dive",
  },
  {
    id: "P03",
    name: "网页万能数据采集插件",
    stage: "阶段 1 · 前端与插件",
    summary: "Side Panel 可视化点选列表或一键抓表格，支持自动翻页批量采集、导出 Excel 友好 CSV 与 JSON。",
    stack: ["Chrome Extension", "Side Panel", "CSV / JSON"],
    status: "已上线",
    accent: "#FF70A6",
    liveUrl: "https://my-ai-blog.673820814.workers.dev/downloads/web-scraper-v1.0.0.zip",
    repoUrl: "https://github.com/Shayla0809/web-scraper-extension",
    reviewSlug: "p03-web-scraper-deep-dive",
  },
  {
    id: "P04",
    name: "FlowCraft AI 官网 + Dify RAG 客服",
    stage: "阶段 1 · 前端与插件",
    summary: "商业级 AI SaaS 官网，边缘代理集成 Dify RAG 知识库、DeepSeek V4.1 容灾降级与 n8n/飞书留资闭环。",
    stack: ["Next.js 15", "Dify RAG", "DeepSeek V4.1", "Cloudflare Workers"],
    status: "已上线",
    accent: "#60A5FA",
    liveUrl: "https://flowcraft-ai-official.673820814.workers.dev/",
    repoUrl: "https://github.com/Shayla0809/flowcraft-ai-official",
    reviewSlug: "p04-flowcraft-ai-saas-deep-dive",
  },
  {
    id: "P05",
    name: "PickRadar AI 高转化产品落地页",
    stage: "阶段 1 · 前端与插件",
    summary: "沉淀 high-converting-landing-page Skill 与 DESIGN.md 规范，打造 11 段式 Light Editorial SaaS 落地页并上线。",
    stack: ["Next.js 15", "Agent Skills", "Tailwind v4", "Cloudflare Workers"],
    status: "已上线",
    accent: "#C084FC",
    liveUrl: "https://pickradar-landing.673820814.workers.dev/",
    repoUrl: "https://github.com/Shayla0809/pickradar-landing",
    reviewSlug: "p05-pickradar-landing-deep-dive",
  },
  {
    id: "P06",
    name: "开源二开：复刻草料二维码",
    stage: "阶段 1 · 前端与插件",
    summary: "基于 GitHub 优质开源项目二次开发美化版多类型二维码生成工具站。",
    stack: ["Open Source", "QR Code", "UI Redesign"],
    status: "计划中",
    accent: "#FF9F1C",
  },
  {
    id: "P07",
    name: "DeepSeek + QwenVL AI 待办应用",
    stage: "阶段 2 · 全栈与数据库",
    summary: "支持文字与拍照识图自动拆解待办任务，接入 Supabase 云端认证与存储。",
    stack: ["Supabase", "DeepSeek", "QwenVL"],
    status: "计划中",
    accent: "#4ECDC4",
  },
  {
    id: "P08",
    name: "AI 工具导航站（前后台全栈）",
    stage: "阶段 2 · 全栈与数据库",
    summary: "带分类筛选、搜索、用户投稿自动抓图标及管理员审核后台的完整导航站。",
    stack: ["Next.js", "Supabase", "Admin Panel"],
    status: "计划中",
    accent: "#FFE600",
  },
  {
    id: "P09",
    name: "拍照识别食物升糖指数 H5",
    stage: "阶段 2 · 全栈与数据库",
    summary: "手机端随手拍食物即可调用视觉模型返回 GI 值与饮食建议的微应用。",
    stack: ["Mobile H5", "Vision API", "JSON Output"],
    status: "计划中",
    accent: "#FF70A6",
  },
  {
    id: "P13",
    name: "复刻 Lovart 无限画布产品",
    stage: "阶段 3 · Agent 与工程化",
    summary: "支持拖拽、缩放、多卡片连线及 AI 上下文生成的交互式无限画布。",
    stack: ["Canvas", "React Flow", "AI Generation"],
    status: "计划中",
    accent: "#C084FC",
  },
  {
    id: "P14",
    name: "Pi Agent 工具调用画布实战",
    stage: "阶段 3 · Agent 与工程化",
    summary: "具备 Tool Calling 循环与思考过程可视化的第一个自主 AI Agent 应用。",
    stack: ["AI Agent", "Tool Calling", "MCP"],
    status: "计划中",
    accent: "#60A5FA",
  },
  {
    id: "P20",
    name: "国内支付 + 复刻 Midjourney 生图站",
    stage: "阶段 5 · 商业化与出海",
    summary: "跑通积分账本、扫码支付回调验签与生图扣费的商业化完整闭环。",
    stack: ["Payment Webhook", "Credits", "Image Gen"],
    status: "计划中",
    accent: "#FF9F1C",
  },
];
