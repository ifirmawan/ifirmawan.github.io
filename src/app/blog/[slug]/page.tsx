import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import { posts, formatDate } from "@/posts";

interface Params {
  params: { slug: string };
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: `${post.meta.title} — Iwan Firmawan`,
    description: post.meta.description,
  };
}

const BlogPost = ({ params }: Params) => {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return null;

  return (
    <FadeIn>
      <article className="py-16 md:py-20">
        <Link
          href="/blog"
          className="text-sm text-zinc-500 transition-colors hover:text-ink"
        >
          ← All posts
        </Link>
        <header className="mt-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink text-balance">
            {post.meta.title}
          </h1>
          <p className="mt-3 text-sm text-zinc-500">
            <time dateTime={post.meta.date}>{formatDate(post.meta.date)}</time>
          </p>
        </header>
        <div className="prose prose-zinc mt-10 max-w-none">
          <post.Content />
        </div>
      </article>
    </FadeIn>
  );
};

export default BlogPost;
