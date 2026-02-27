"use client";

import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { lang } = useLanguage();
  return (
    <footer className="border-t border-base-800/60 py-10 text-sm">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 text-zinc-400 md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} Xiaohan.{" "}
          {lang === "zh" ? "保留所有权利。" : "All rights reserved."}
        </span>
        <span>
          {lang === "zh"
            ? "使用 Next.js、Tailwind CSS 和 Framer Motion 构建。"
            : "Built with Next.js, Tailwind CSS, and Framer Motion."}
        </span>
      </div>
    </footer>
  );
}
