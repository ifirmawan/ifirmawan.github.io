import React from "react";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Icons from "@/components/Icons";
import projects from "@/json/projects.json";
import { privateProjectByName } from "@/static/privateProjects";

const cardClass =
  "rounded-2xl border border-zinc-200 bg-white p-6 shadow-soft transition-colors";

const chipClass = (isPrivate: boolean) =>
  `inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
    isPrivate ? "bg-zinc-100 text-zinc-500" : "bg-emerald-100 text-emerald-700"
  }`;

const Projects = () => {
  const sorted = [...projects].sort((a, b) => Number(b.id) - Number(a.id));
  return (
    <Section
      id="projects"
      heading="Projects"
      lead="A few things I've built recently. Open-source projects and private case studies are clickable."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {sorted.map((project) => {
          const detail = project.is_private
            ? privateProjectByName(project.name)
            : undefined;
          const content = (
            <>
              <span className={chipClass(project.is_private)}>
                {project.is_private ? "Private" : "Open Source"}
              </span>
              <div className="mt-4 flex items-center gap-2">
                <Icons name={project.is_private ? "lock" : "globe-alt"} />
                <h3 className="font-semibold text-ink">{project.name}</h3>
              </div>
              {detail && (
                <span className="mt-3 inline-block text-sm text-zinc-500">
                  View case study →
                </span>
              )}
            </>
          );

          // Private project with a case-study page → internal link.
          if (detail) {
            return (
              <Link
                key={String(project.id)}
                href={`/projects/${detail.slug}/`}
                className={`${cardClass} hover:border-zinc-300`}
              >
                {content}
              </Link>
            );
          }

          // Public project → external repo link.
          if (!project.is_private) {
            return (
              <a
                key={String(project.id)}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardClass} hover:border-zinc-300`}
              >
                {content}
              </a>
            );
          }

          // Private project without a case study → static card.
          return (
            <div key={String(project.id)} className={cardClass}>
              {content}
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default Projects;
