import Link from "next/link";
import { ArrowLeft, ExternalLink, Sparkles, FileText, Code2 } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";

export default function PortfolioPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="neo-btn bg-white hover:bg-[#FFE600] px-4 py-2 text-sm font-black inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          返回首页
        </Link>
        <span className="neo-badge bg-[#4ECDC4] px-3 py-1 text-sm font-black inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          每个上线项目均关联保姆级复盘教程
        </span>
      </div>

      <div className="neo-card bg-[#60A5FA] p-7 sm:p-9 space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black">
          我的 25 个 AI 编程实战作品集
        </h1>
        <p className="font-bold text-zinc-900 max-w-2xl leading-relaxed">
          从浏览器插件、全栈数据库应用、无限画布与 AI Agent，到小程序、支付系统与出海 SEO——
          点击卡片上的「深度复盘教程」，即可查看每个项目的完整提示词、每一步操作命令与避坑记录。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTFOLIO_PROJECTS.map((proj) => (
          <div
            key={proj.id}
            className="neo-card neo-card-hover bg-white p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="neo-badge px-2.5 py-0.5 text-xs font-black"
                  style={{ backgroundColor: proj.accent }}
                >
                  {proj.id} · {proj.stage}
                </span>
                <span
                  className={`text-xs font-black px-2 py-0.5 border-2 border-black ${
                    proj.status === "已上线"
                      ? "bg-[#4ECDC4]"
                      : proj.status === "进行中"
                      ? "bg-[#FFE600]"
                      : "bg-zinc-100"
                  }`}
                >
                  {proj.status}
                </span>
              </div>
              <h2 className="text-xl font-black">{proj.name}</h2>
              <p className="text-sm font-medium text-zinc-700 leading-relaxed">
                {proj.summary}
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t-2 border-dashed border-black/20">
              <div className="flex flex-wrap gap-1.5">
                {proj.stack.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-bold bg-[#FFFDF5] border border-black px-2 py-0.5"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              {(proj.reviewSlug || proj.liveUrl || proj.repoUrl) && (
                <div className="flex flex-wrap gap-2">
                  {proj.reviewSlug && (
                    <Link
                      href={`/posts/${proj.reviewSlug}`}
                      className="neo-btn bg-[#FFE600] hover:bg-[#FF9F1C] px-3 py-1.5 text-xs font-black inline-flex items-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      深度复盘教程
                    </Link>
                  )}
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="neo-btn bg-[#4ECDC4] hover:bg-[#38b2ac] px-3 py-1.5 text-xs font-black inline-flex items-center gap-1"
                    >
                      在线体验 <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="neo-btn bg-white hover:bg-zinc-100 px-3 py-1.5 text-xs font-black inline-flex items-center gap-1"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      源码
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
