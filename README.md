# Xiaohan Blog

Personal tech blog built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and MDX.

## Requirements

- Node.js 18+ (LTS recommended)
- npm

## Install & Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Writing Blog Posts

1. Create a new `.mdx` file in `content/posts`.
2. Add frontmatter:

```md
---
title: "Post Title"
date: "2026-02-01"
excerpt: "Short summary."
tags: ["Tag1", "Tag2"]
---

# Your content
```

3. The blog list automatically reads metadata from `content/posts`.

## Adding Projects

Edit `src/lib/projects.ts` and add or update entries:

```ts
export const projects = [
  { title: "...", description: "...", stack: ["..."] }
];
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Sign in to Vercel and import the repo.
3. Framework: Next.js (auto-detected)
4. Build command: `npm run build`
5. Output: default
6. Deploy

If you prefer GitHub Pages, you can export a static build with `next export` after
adjusting to a fully static-compatible setup.
