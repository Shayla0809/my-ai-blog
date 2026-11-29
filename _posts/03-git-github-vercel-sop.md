---
title: "从本地写代码到全球可访问：GitHub + Cloudflare 自动上线 SOP"
excerpt: "实测避开 Vercel +86 手机号拦截！记牢这 4 步，以后写完网站 30 秒通过 Cloudflare 免费发布成全球 HTTPS 产品。"
date: "2026-11-29"
category: "上线流程"
color: "#FF70A6"
readTime: "3 分钟"
---

## 为什么选择 GitHub + Cloudflare 替代 Vercel？

在实际落地第 1 个项目时，我们遇到了国内新手非常经典的坑——**Vercel 对 `+86` 手机号短信验证风控拦截**。而改用 **Cloudflare Workers / Pages** 反而更香：

- **免手机号验证、免绑信用卡**，直接用 GitHub 一键授权登录；
- **免费额度极大**（静态网站不限项目数和流量，Workers 每天 10 万次免费请求），后面 20 多个项目全挂上去也绰绰有余；
- **全球边缘 CDN + 自动 HTTPS 证书**。

## 4 步标准自动上线流程（CI/CD）

1. **本地开发与验收**：在自己电脑运行 `npm run dev`，打开 `http://localhost:3000` 确认页面和功能没问题。
2. **开启静态导出与配置 Wrangler**：在 `next.config.ts` 加上 `output: "export"`，并在根目录添加 `wrangler.jsonc` 指向 `"assets": { "directory": "./out" }`，本地跑 `npm run build` 确保零报错。
3. **SSH 免密推送到 GitHub**：执行 `git add .` → `git commit` → `git push`，代码安全存档到云端仓库。
4. **Cloudflare 自动构建部署**：首次在 Cloudflare 绑定 GitHub 仓库后，以后你**每次 `git push`，Cloudflare 都会在 30~60 秒内自动拉取代码、构建并更新线上站点**！

> **国内直连小贴士**：Cloudflare 免费送的 `*.workers.dev` 后缀在国内不开代理可能被拦截；后续只要花十几元买 1 个自己的独立域名绑到 Cloudflare「自定义域」（免备案），即可实现国内手机/电脑直接秒开，还能免费开无限个子域名给后面 24 个项目共用！
