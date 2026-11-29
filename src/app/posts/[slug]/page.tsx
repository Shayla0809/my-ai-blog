import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, ExternalLink, Code2, Rocket } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="neo-btn bg-white hover:bg-[#FFE600] px-4 py-2 text-sm font-black inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          返回博客首页
        </Link>
        {post.projectId && (
          <Link
            href="/portfolio"
            className="neo-btn bg-[#4ECDC4] hover:bg-[#38b2ac] px-4 py-2 text-sm font-black inline-flex items-center gap-2"
          >
            <Rocket className="w-4 h-4" />
            查看关联项目：{post.projectId}
          </Link>
        )}
      </div>

      <div className="neo-card bg-white overflow-hidden">
        <div
          className="p-6 sm:p-9 border-b-[3px] border-black space-y-4"
          style={{ backgroundColor: post.color }}
        >
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-black">
            {post.projectId && (
              <span className="bg-black text-[#FFE600] px-2.5 py-0.5 border-2 border-black">
                关联项目 {post.projectId}
              </span>
            )}
            <span className="neo-badge bg-white px-2.5 py-0.5">{post.category}</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-4 h-4" />
              约 {post.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black leading-tight">
            {post.title}
          </h1>

          <p className="font-bold text-zinc-900 leading-relaxed">{post.excerpt}</p>

          {(post.liveUrl || post.repoUrl) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {post.liveUrl && (
                <a
                  href={post.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="neo-btn bg-black text-[#FFE600] px-4 py-2 text-sm font-black inline-flex items-center gap-1.5"
                >
                  访问线上项目 <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {post.repoUrl && (
                <a
                  href={post.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="neo-btn bg-white hover:bg-[#4ECDC4] px-4 py-2 text-sm font-black inline-flex items-center gap-1.5"
                >
                  <Code2 className="w-4 h-4" />
                  查看 GitHub 源码
                </a>
              )}
            </div>
          )}
        </div>

        <div
          className="p-6 sm:p-10 prose-neo"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </div>
    </article>
  );
}
