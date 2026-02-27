import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { FadeIn } from "@/components/FadeIn";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return { title: "Not Found" };
  }
  return {
    title: post.meta.title,
    description: post.meta.excerpt
  };
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  return (
    <article className="prose prose-invert max-w-none">
      <FadeIn>
        <p className="text-sm text-zinc-400">{post.meta.date}</p>
        <h1 className="text-3xl font-semibold">{post.meta.title}</h1>
        <p className="text-zinc-400">{post.meta.excerpt}</p>
      </FadeIn>

      <div className="mt-8">
        <MDXRemote source={post.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      </div>
    </article>
  );
}
