import Link from "next/link";

type PostCardProps = {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
  tags: string[];
};

export function PostCard({ title, excerpt, date, slug, tags }: PostCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="card block px-6 py-5">
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>{date}</span>
        <span>{tags.join(" · ")}</span>
      </div>
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-zinc-400">{excerpt}</p>
    </Link>
  );
}
