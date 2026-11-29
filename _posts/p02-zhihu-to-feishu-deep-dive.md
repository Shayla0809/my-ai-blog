---
title: "[P02 完整复盘] 零依赖开发“知乎变飞书”摸鱼 Chrome 插件：Manifest V3 架构、完整提示词与实测修坑全记录"
excerpt: "手把手复盘我的第 2 个上线项目 P02（对应课程 7.1）：为什么放弃原课需要 Windows 配 WSL 的复杂脚手架、改用纯标准 Manifest V3，完整拆解 6 个核心文件、给 AI 的提示词模板、Chrome 加载排坑与实测发现的 2 个伪装破绽修复。"
date: "2026-11-30"
category: "P02 实战复盘"
color: "#4ECDC4"
readTime: "8 分钟"
projectId: "P02"
projectName: "上班摸鱼神器 Chrome 插件（知乎变飞书）"
liveUrl: "https://my-ai-blog.673820814.workers.dev/downloads/zhihu-to-feishu-v1.0.0.zip"
repoUrl: "https://github.com/Shayla0809/zhihu-to-feishu"
---

> **复盘说明**：这篇文章关联的是我的第 2 个上线交付项目 **`[P02] 上班摸鱼神器 Chrome 插件（知乎变飞书）`**。点击上方「访问线上项目」可直接下载 `.zip` 安装包，点击「查看 GitHub 源码」可查看全部代码。下面完整还原我从读课件到写代码、加载调试、修 Bug 再到开源发布的全流程！

---

## 一、需求拆解 & 一个关键技术决策（省下 1 小时踩坑）

- **对应课程**：`7.1 基础入门：开发一个“上班摸鱼神器”插件（知乎变飞书）`
- **老师原课的痛点**：原课用的是一个大型 React + Vite + pnpm 的 Chrome 扩展脚手架，在 Windows 电脑上需要额外安装配置 WSL（Linux 子系统），而且默认脚手架还会劫持新标签页（New Tab）并在所有网页底部残留调试条。
- **我的工程取舍**：这个插件本质是 **DOM 样式改造 + 弹窗开关 + 侧边栏展示**，根本不需要重型编译脚手架！直接采用 **零外部依赖、零构建的纯标准 Chrome Manifest V3**，不仅 100% 复现原课全部功能，还顺手加上了 **浏览器标签页图标/标题伪装** 和 **`Alt + M` 老板键**，而且在 Chrome 里改完代码点一下刷新图标 `↻` 秒生效！

---

## 二、第一步：读懂 Chrome 插件（Manifest V3）的 4 个核心角色

做完这个项目后，你会发现以后所有 Chrome 插件（包括 `P03` 网页数据采集插件）永远都是这 4 块积木拼起来的：

```text
p02-zhihu-to-feishu/
├── manifest.json     ← 插件的“身份证+说明书”：声明名字、图标、权限和要注入哪个网站
├── background.js     ← 后台管家（Service Worker）：负责初始化默认配置、打开侧边栏、中转消息
├── content.js + css  ← 注入到知乎页面里的“特种兵”：直接改网页 DOM、样式、标题和图标
├── popup.html + js   ← 点浏览器右上角插件图标弹出的“控制台”：开关伪装、自定义文档标题
├── sidepanel.html+js ← Chrome 原生右侧边栏：逐条展示提取的知乎回答，一键复制给 DeepSeek
└── icons/            ← 16 / 48 / 128 三种尺寸的飞书蓝文档 PNG 图标
```

> **核心流程理解**：用户点 `Popup` 开关 → 写入 `chrome.storage.local` → `content.js` 监听到存储变化 → 给知乎页面 `<html>` 加上或移除 `moyu-feishu-active` 类名 → `content.css` 瞬间完成整页变身或一键还原！

---

## 三、第二步：让 AI 一次写对的核心提示词（Prompt 模板）

为了让 AI 写出能直接放进 Chrome 零报错运行的代码，关键在于把**权限边界、CSS 隔离方式（防止无法还原）、懒加载问题**在提示词里一次性交代清楚：

```text
请帮我在 projects/p02-zhihu-to-feishu 目录下，用零依赖的标准 Chrome Manifest V3（不需要 React/Vite/WSL）开发一个“知乎变飞书 · 上班摸鱼神器”浏览器插件。

【架构与文件清单】
1. manifest.json：声明 storage、sidePanel 权限，content_scripts 匹配 *://*.zhihu.com/*，配置 icons(16/48/128)、action popup、background service_worker 和 side_panel。
2. content.css & content.js（核心伪装）：
   - 所有伪装样式必须包裹在 html.moyu-feishu-active 类下，关闭开关时可零残留瞬间还原知乎原样
   - 顶部注入固定飞书云文档风格白底顶栏（含蓝底文档图标、自定义文档名、“已自动保存至云端”、文档大纲按钮、还原知乎按钮、蓝色分享按钮）
   - 隐藏右侧边栏（.Question-sideColumn / .GlobalSideBar）、广告与顶部多余导航，主栏居中拉宽至 920px，蓝色赞同按钮全部低调灰黑化
   - 替换浏览器标签页 <title> 和所有 <link rel*='icon'> 为飞书文档标题和图标
   - 隐藏回答里的图片与视频（.AnswerItem img/video/figure），并用 1 秒定时器持续处理下滑懒加载的新内容
   - 支持 Alt + M 老板键 0.1 秒一键切换伪装/还原
3. 提取回答 + 侧边栏：
   - 页面右下角注入低调黑色“复制答案”悬浮按钮，提取当前页面全部回答复制到剪贴板，同时存入 chrome.storage.local
   - sidepanel.html/js 读取提取结果逐条展示，提供“一键复制全部回答（丢给 DeepSeek 总结）”按钮
4. popup.html/js：提供“开启飞书伪装”“隐藏图片视频”开关、自定义伪装文档标题输入框和“打开侧边栏”按钮，持久化保存到 chrome.storage.local。
5. 用 Node.js 原生脚本生成 16/48/128 三张清晰的蓝底白条文档 PNG 图标，并对所有 JS 做 node --check 语法校验。
```

---

## 四、第三步：在 Chrome 本地加载调试 & 踩过的 3 个真实小坑

### 3.1 正确加载插件的 3 步操作
1. 在 Chrome 地址栏输入 `chrome://extensions` 回车；
2. 打开**最右上角的「开发者模式」开关**（没开之前左上角是看不到加载按钮的！）；
3. 点左上角 **「加载未打包的扩展程序」** → **选中 `p02-zhihu-to-feishu` 这一层文件夹**（⚠️ 实操踩坑 1：千万不要双击进里面的 `icons/` 子文件夹，否则会报错 `清单文件缺失或不可读取`，Chrome 要求选直接包含 `manifest.json` 的根目录）。

### 3.2 知乎实测抓出来的 2 个伪装破绽（立刻热修复！）
打开知乎实测时，整体伪装、侧边栏提取 12 条回答、右下角复制按钮全都一次跑通，但对照实测截图发现了 2 个肉眼细节破绽：

1. **破绽 1：浏览器标签页左上角还露着知乎的 `知` 字小图标**
   - **原因**：知乎网页 `<head>` 里塞了多个 `<link rel="icon">` / `shortcut icon` 标签，最初用 `document.querySelector` 只改了第一个。
   - **修复**：改为 `document.querySelectorAll("link[rel*='icon']")` 全量遍历替换，并放进 1 秒定时巡检里，彻底锁死飞书蓝图标！
2. **破绽 2：右下角「复制答案」背后露出一角知乎直答小机器人悬浮球**
   - **修复**：在 `content.css` 的隐藏列表里补上 `.CornerButtons`，伪装开启时一键藏干净。

改完代码后，在 `chrome://extensions` 里点一下本插件卡片的刷新箭头 `↻`，再刷新知乎页面，瞬间完美无瑕！

---

## 五、第四步：打包发行包 `.zip` + GitHub 开源上线

浏览器插件不跑在云服务器上，它的标准「上线交付」流程是 **打包发行包 + GitHub 开源托管 + 作品集提供直链下载**：

```powershell
# 1. 打包成可直接发给朋友安装的 .zip
Compress-Archive -Path "e:\AI_kejianxiazai\projects\p02-zhihu-to-feishu\*" -DestinationPath "e:\AI_kejianxiazai\projects\p02-zhihu-to-feishu-v1.0.0.zip" -Force

# 2. 初始化 Git 并通过已配好的 SSH 免密推送到 GitHub
cd e:\AI_kejianxiazai\projects\p02-zhihu-to-feishu
git init
git add .
git commit -m "feat: release v1.0.0 Zhihu-to-Feishu Chrome Extension (MV3)"
git remote add origin git@github.com:Shayla0809/zhihu-to-feishu.git
git push -u origin main
git tag v1.0.0 && git push origin v1.0.0
```

同时把 `zhihu-to-feishu-v1.0.0.zip` 放进我的博客静态资源目录 `public/downloads/`，让任何访客在作品集里一键下载解压就能用！

---

## 六、本项目的核心流程收获（可复用到 P03）

- 彻底搞懂了 Chrome Manifest V3 的核心通信闭环：**`Popup ↔ chrome.storage.local ↔ Content Script ↔ Background Service Worker ↔ Side Panel`**；
- 学会了应对现代前端动态网页（如知乎懒加载）的常规思路：**CSS 类名总控 + 定时巡检/DOM 监听**；
- 体验了“小步快跑、看实测截图抓细节并热刷新修复”的真实开发节奏。下一个项目 **`P03`（网页万能数据采集插件）** 将直接复用这套 MV3 骨架，效率翻倍！
