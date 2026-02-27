import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { SkillCard } from "@/components/SkillCard";
import { CTA } from "@/components/CTA";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { Trans } from "@/components/Trans";

const skills = [
  {
    title: { zh: "Python 自动化", en: "Python Automation" },
    description: {
      zh: "高并发脚本、数据管道与任务编排。",
      en: "High-throughput scripts, data pipelines, and job orchestration."
    }
  },
  {
    title: { zh: "网络爬虫", en: "Web Crawling" },
    description: {
      zh: "反爬策略与数据规范化的可靠采集。",
      en: "Resilient crawling with anti-bot strategies and data normalization."
    }
  },
  {
    title: { zh: "AI + Codex", en: "AI + Codex" },
    description: {
      zh: "用 LLM 快速构建工具与自动化流程。",
      en: "Rapid prototyping with LLMs, prompt tooling, and automation agents."
    }
  }
];

export default function HomePage() {
  const posts = getAllPosts().slice(0, 2);

  return (
    <div className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <FadeIn>
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
              <Trans zh="Python / 爬虫 / AI 自动化" en="Python / Crawling / AI Automation" />
            </p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              <Trans zh="快速构建，更快实现自动化。" en="Build fast, automate faster." />
              <span className="block text-gradient">Xiaohan</span>
            </h1>
            <p className="text-base text-zinc-300">
              <Trans
                zh="我负责创建自动化系统、数据工具和 AI 工作流。借助 Codex，我可以快速交付、加速迭代并提供可靠结果。"
                en="I create automation systems, data tooling, and AI workflows. With Codex I deliver quickly, iterate faster, and ship dependable results."
              />
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-full bg-neon-500/20 px-5 py-2 text-sm text-neon-400 transition hover:bg-neon-500/30"
              >
                <Trans zh="查看项目" en="View Projects" />
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-base-800 px-5 py-2 text-sm text-zinc-200 transition hover:border-neon-500/60"
              >
                <Trans zh="联系我" en="Contact Me" />
              </Link>
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="card relative overflow-hidden border-neon-500/20 px-8 py-10">
            <div className="absolute -left-12 top-8 h-32 w-32 rounded-full bg-accent-500/10 blur-2xl" />
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-zinc-400">
              <span className="inline-flex h-2 w-2 rounded-full bg-neon-400 shadow-[0_0_12px_rgba(110,231,255,0.6)]" />
              <Trans zh="现在" en="Now" />
            </div>
            <h2 className="mt-4 text-2xl font-semibold">
              <Trans zh="航运实用自动化" en="Shipping practical automation" />
            </h2>
            <p className="mt-3 text-sm text-zinc-400">
              <Trans
                zh="从爬虫系统到 AI 脚本工具包，我专注于稳定、可维护的交付。"
                en="From crawler systems to AI scripting toolkits, I focus on stable, maintainable delivery."
              />
            </p>
            <div className="mt-6 text-xs text-zinc-500">
              <Trans zh="最新更新 · 2026" en="Latest update · 2026" />
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="space-y-6">
        <FadeIn>
          <h2 className="text-2xl font-semibold">
            <Trans zh="技能" en="Skills" />
          </h2>
        </FadeIn>
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map((skill, idx) => (
            <FadeIn key={skill.title.en} delay={0.05 * idx}>
              <SkillCard
                title={<Trans zh={skill.title.zh} en={skill.title.en} />}
                description={<Trans zh={skill.description.zh} en={skill.description.en} />}
              />
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <FadeIn>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">
              <Trans zh="最新文章" en="Latest Posts" />
            </h2>
            <Link href="/blog" className="text-sm text-neon-400">
              <Trans zh="查看全部" en="View all" />
            </Link>
          </div>
        </FadeIn>
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post, idx) => (
            <FadeIn key={post.slug} delay={0.05 * idx}>
              <PostCard {...post} />
            </FadeIn>
          ))}
        </div>
      </section>

      <section>
        <FadeIn>
          <CTA />
        </FadeIn>
      </section>
    </div>
  );
}
