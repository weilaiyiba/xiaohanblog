import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Xiaohan",
    template: "%s | Xiaohan"
  },
  description: "Python / 爬虫 / AI 自动化 - Xiaohan",
  openGraph: {
    title: "Xiaohan",
    description: "Python / 爬虫 / AI 自动化 - Xiaohan",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-neon-500/10 blur-3xl" />
          <div className="absolute right-10 top-24 h-64 w-64 rounded-full bg-accent-500/10 blur-3xl" />
          <div className="scanline absolute inset-x-0 top-0 h-40 opacity-50" />
        </div>
        <LanguageProvider>
          <NavBar />
          <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-10">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
