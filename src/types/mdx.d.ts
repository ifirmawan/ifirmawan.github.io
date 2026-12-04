declare module "*.mdx" {
  import type { FC } from "react";

  export interface PostMeta {
    title: string;
    /** ISO date string, e.g. "2026-12-04" */
    date: string;
    description: string;
  }

  export const meta: PostMeta;
  const MDXContent: FC;
  export default MDXContent;
}
