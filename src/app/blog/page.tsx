import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import { posts, formatDate } from "@/posts";

export const metadata: Metadata = {
  title: "Blog — Iwan Firmawan",
  description: "Notes on full-stack web development, open source, and design.",
};

const Blog = () => {
  return (
    <FadeIn>
      <section className="py-16 md:py-20">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">
          Blog
        </h1>
        <p className="mt-3 leading-relaxed text-zinc-600">
          Notes on full-stack development, open source, and design.
        </p>
        <div className="mt-10 space-y-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-2xl border border-zinc-200 bg-white p-6 shadow-soft transition-colors hover:border-zinc-300"
            >
              <time className="text-xs text-zinc-500">
                {formatDate(post.meta.date)}
              </time>
              <h2 className="mt-2 text-xl font-semibold text-ink">
                {post.meta.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {post.meta.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </FadeIn>
  );
};

export default Blog;
