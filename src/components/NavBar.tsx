"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageProvider";

const links = [
  { href: "/", zh: "首页", en: "Home" },
  { href: "/blog", zh: "博客", en: "Blog" },
  { href: "/projects", zh: "项目", en: "Projects" },
  { href: "/about", zh: "关于", en: "About" }
];

export function NavBar() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();

  return (
    <header className="sticky top-0 z-30 border-b border-base-800/60 bg-base-950/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-wide">
          Xiaohan
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors ${
                  active ? "text-neon-400" : "text-zinc-300 hover:text-white"
                }`}
              >
                {lang === "zh" ? link.zh : link.en}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            className="rounded-full border border-base-800 px-3 py-1 text-xs text-zinc-300 transition hover:border-neon-500/60 hover:text-white"
          >
            {lang === "zh" ? "EN" : "中文"}
          </button>
        </nav>
      </div>
    </header>
  );
}
