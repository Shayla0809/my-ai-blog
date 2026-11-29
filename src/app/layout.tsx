import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZSx 的 AI 编程实验室 | 博客 & 25 个上线项目作品集",
  description: "记录从 0 到 1 用 AI 编程打造并上线 25 个实战产品的完整流程、踩坑复盘与作品集。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#FFE600] selection:text-black">
        {/* Neobrutalism 顶部导航栏 */}
        <header className="sticky top-0 z-40 bg-[#FFFDF5]/95 backdrop-blur border-b-[3px] border-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="neo-badge bg-[#FFE600] text-black font-black px-2.5 py-1 text-lg tracking-tight group-hover:-rotate-3 transition-transform">
                ZSx.AI
              </span>
              <span className="font-black text-lg sm:text-xl tracking-tight hidden sm:inline">
                AI 编程实战实验室
              </span>
            </Link>

            <nav className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base font-extrabold">
              <Link
                href="/"
                className="neo-btn bg-white hover:bg-[#4ECDC4] px-3.5 py-1.5"
              >
                首页博客
              </Link>
              <Link
                href="/portfolio"
                className="neo-btn bg-[#FFE600] hover:bg-[#FF9F1C] px-3.5 py-1.5"
              >
                25 个 AI 作品集
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10">
          {children}
        </main>

        {/* 页脚 */}
        <footer className="border-t-[3px] border-black bg-[#111111] text-white mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-black text-lg text-[#FFE600]">
                ZSx 的 AI 编程实战实验室
              </p>
              <p className="text-sm text-zinc-300 mt-1">
                用 Next.js + Tailwind CSS + Antigravity 打造，持续上线中。
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm font-bold">
              <span className="border-2 border-white px-3 py-1 bg-[#FF70A6] text-black">
                P01 已上线
              </span>
              <span className="border-2 border-white px-3 py-1 bg-[#4ECDC4] text-black">
                Next.js + Cloudflare
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
