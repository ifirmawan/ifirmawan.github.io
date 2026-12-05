import React from "react";

import BirthdaySiteOnCloudflareWorkers, {
  meta as birthdaySiteMeta,
} from "./birthday-site-on-cloudflare-workers.mdx";
import Hello, { meta as helloMeta } from "./hello-world.mdx";
import type { PostMeta } from "./hello-world.mdx";

export interface Post {
  slug: string;
  meta: PostMeta;
  Content: React.FC;
}

export const posts: Post[] = [
  {
    slug: "hello-world",
    meta: helloMeta,
    Content: Hello,
  },
  {
    slug: "birthday-site-on-cloudflare-workers",
    meta: birthdaySiteMeta,
    Content: BirthdaySiteOnCloudflareWorkers,
  },
].sort((a, b) => b.meta.date.localeCompare(a.meta.date));

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
