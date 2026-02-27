"use client";

import { useLanguage } from "./LanguageProvider";

type TransProps = {
  zh: string;
  en: string;
};

export function Trans({ zh, en }: TransProps) {
  const { lang } = useLanguage();
  return <>{lang === "zh" ? zh : en}</>;
}
