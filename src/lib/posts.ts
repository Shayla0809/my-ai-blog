import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  color: string;
  readTime: string;
  projectId?: string;
  projectName?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Post extends PostMeta {
  contentHtml: string;
}

const postsDirectory = path.join(process.cwd(), "_posts");

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) return [];
  const fileNames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith(".md"));

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(fileContents);

    return {
      slug,
      title: String(data.title || slug),
      excerpt: String(data.excerpt || ""),
      date: String(data.date || "2026-11-27"),
      category: String(data.category || "AI 编程"),
      color: String(data.color || "#FFE600"),
      readTime: String(data.readTime || "3 分钟"),
      projectId: data.projectId ? String(data.projectId) : undefined,
      projectName: data.projectName ? String(data.projectName) : undefined,
      liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
      repoUrl: data.repoUrl ? String(data.repoUrl) : undefined,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const processedContent = await remark().use(html).process(content);

  return {
    slug,
    title: String(data.title || slug),
    excerpt: String(data.excerpt || ""),
    date: String(data.date || "2026-11-27"),
    category: String(data.category || "AI 编程"),
    color: String(data.color || "#FFE600"),
    readTime: String(data.readTime || "3 分钟"),
    projectId: data.projectId ? String(data.projectId) : undefined,
    projectName: data.projectName ? String(data.projectName) : undefined,
    liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
    repoUrl: data.repoUrl ? String(data.repoUrl) : undefined,
    contentHtml: processedContent.toString(),
  };
}
