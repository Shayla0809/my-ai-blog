import Link from "next/link";
import { ArrowRight, Rocket, Sparkles, BookOpen, CheckCircle2, ExternalLink, FileText } from "lucide-react";
import { getAllPosts } from "@/lib/posts";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";

export default function HomePage() {
  const posts = getAllPosts();
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 6);

  return (
    <div className="space-y-14">
      {/* Hero 撞色大卡片 */}
      <section className="neo-card bg-[#FFE600] p-7 sm:p-10 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-5 max-w-2xl">
            <div className="inline-flex items-center gap-2 neo-badge bg-white px-3 py-1 text-sm font-black">
              <Sparkles className="w-4 h-4" />
              <span>AI 编程 25 项目实战打卡中 · P01 已上线 / P02 进行中</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15]">
              用 AI 把每个想法，
              <br />
              <span className="inline-block bg-[#FF70A6] px-2.5 py-0.5 border-[3px] border-black mt-2">
                真正做出来并上线！
              </span>
            </h1>

            <p className="text-base sm:text-lg font-bold text-zinc-900 leading-relaxed">
              你好，我是 <strong>ZSx</strong>。这里是我的 AI 编程实战博客与作品集主页——
              每个上线项目都配有<strong>保姆级从 0 到 1 深度复盘（含完整提示词、操作步骤与真实踩坑解法）</strong>。
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/portfolio"
                className="neo-btn bg-[#111111] text-[#FFE600] hover:bg-[#222222] px-5 py-3 font-black inline-flex items-center gap-2"
              >
                <Rocket className="w-5 h-5" />
                查看 AI 作品集路线图
              </Link>
              {posts[0] && (
                <Link
                  href={`/posts/${posts[0].slug}`}
                  className="neo-btn bg-white hover:bg-[#4ECDC4] px-5 py-3 font-black inline-flex items-center gap-2"
                >
                  <BookOpen className="w-5 h-5" />
                  阅读 P01 保姆级实战复盘
                </Link>
              )}
            </div>
          </div>

          {/* 右侧实时战绩撞色小卡组 */}
          <div className="grid grid-cols-2 gap-4 shrink-0 lg:w-72">
            <div className="neo-card bg-[#4ECDC4] p-4">
              <p className="text-xs font-black uppercase tracking-wider">已上线 / 总目标</p>
              <p className="text-3xl font-black mt-1">1 / 25</p>
              <p className="text-xs font-bold mt-1">P01 已上线 · P02 开发中</p>
            </div>
            <div className="neo-card bg-[#FF70A6] p-4">
              <p className="text-xs font-black uppercase tracking-wider">拆解小任务</p>
              <p className="text-3xl font-black mt-1">11 / 142</p>
              <p className="text-xs font-bold mt-1">飞书看板自动打勾</p>
            </div>
            <div className="neo-card bg-[#C084FC] p-4 col-span-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black">当前主力技术栈</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <p className="font-black text-sm mt-2">
                Next.js · Tailwind · Supabase · DeepSeek · Cloudflare · Chrome MV3
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 最新实战博客文章（关联项目复盘） */}
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-black flex items-center gap-3">
            <span className="neo-badge bg-[#4ECDC4] px-3 py-1 text-base">BLOG</span>
            项目深度实战复盘（含提示词与全步骤）
          </h2>
          <span className="font-extrabold text-sm bg-white neo-badge px-3 py-1">
            共 {posts.length} 篇
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              className="neo-card neo-card-hover bg-white flex flex-col justify-between overflow-hidden group"
            >
              <div>
                <div
                  className="px-5 py-3 border-b-[3px] border-black flex items-center justify-between gap-2 font-black text-xs"
                  style={{ backgroundColor: post.color }}
                >
                  <div className="flex items-center gap-2">
                    {post.projectId && (
                      <span className="bg-black text-[#FFE600] px-2 py-0.5">
                        关联 {post.projectId}
                      </span>
                    )}
                    <span>{post.category}</span>
                  </div>
                  <span>{post.date}</span>
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="text-xl font-black leading-snug group-hover:underline decoration-[3px]">
                    {post.title}
                  </h3>
                  <p className="text-sm font-medium text-zinc-700 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t-[2px] border-black/15 flex items-center justify-between text-sm font-black">
                <span>约 {post.readTime}</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  看完整复盘 <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 我的 AI 实战作品集预览（带直达复盘 + 线上演示按钮） */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-black flex items-center gap-3">
            <span className="neo-badge bg-[#FF70A6] px-3 py-1 text-base">SHIP</span>
            我的 AI 实战作品集（持续上线）
          </h2>
          <Link
            href="/portfolio"
            className="neo-btn bg-[#FFE600] hover:bg-[#FF9F1C] px-4 py-1.5 text-sm font-black inline-flex items-center gap-1"
          >
            查看全部路线 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((proj) => (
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
                <h3 className="text-lg font-black">{proj.name}</h3>
                <p className="text-sm text-zinc-700 font-medium leading-relaxed">
                  {proj.summary}
                </p>
              </div>
              <div className="space-y-3 pt-2 border-t-2 border-dashed border-black/20">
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
                {(proj.reviewSlug || proj.liveUrl) && (
                  <div className="flex flex-wrap gap-2 pt-1">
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
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
