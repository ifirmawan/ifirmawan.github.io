import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import { otherProjects, ProjectGrid } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Other Projects — Iwan Firmawan",
  description: "Explore more open-source projects and private case studies.",
};

export default function ProjectsPage() {
  return (
    <FadeIn>
      <section className="py-16 md:py-20">
        <Link href="/#projects" className="text-sm text-zinc-500 hover:text-ink">
          ← Featured projects
        </Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight text-ink md:text-4xl">
          Other Projects
        </h1>
        <div className="mt-8">
          <ProjectGrid items={otherProjects} />
        </div>
      </section>
    </FadeIn>
  );
}
