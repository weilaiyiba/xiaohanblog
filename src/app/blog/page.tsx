import { FadeIn } from "@/components/FadeIn";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { Trans } from "@/components/Trans";

export const metadata = {
  title: "Blog"
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-10">
      <FadeIn>
        <h1 className="text-3xl font-semibold">
          <Trans zh="博客" en="Blog" />
        </h1>
        <p className="mt-3 text-zinc-400">
          <Trans
            zh="关于 Python、爬虫、自动化和 AI 交付的笔记。"
            en="Notes on Python, crawling, automation, and AI delivery."
          />
        </p>
      </FadeIn>

      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post, idx) => (
          <FadeIn key={post.slug} delay={0.05 * idx}>
            <PostCard {...post} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
