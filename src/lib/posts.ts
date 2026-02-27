import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type PostMeta = {
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  slug: string;
};

export type Post = {
  meta: PostMeta;
  content: string;
};

const postsDirectory = path.join(process.cwd(), "content", "posts");

export function getAllPosts(): PostMeta[] {
  const files = fs.readdirSync(postsDirectory).filter((f) => f.endsWith(".mdx"));
  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const fullPath = path.join(postsDirectory, file);
    const { data } = matter(fs.readFileSync(fullPath, "utf8"));
    return {
      title: String(data.title || slug),
      date: String(data.date || ""),
      excerpt: String(data.excerpt || ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      slug
    } as PostMeta;
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));
  return {
    meta: {
      title: String(data.title || slug),
      date: String(data.date || ""),
      excerpt: String(data.excerpt || ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      slug
    },
    content
  };
}
