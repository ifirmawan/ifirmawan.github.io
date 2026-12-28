import React from "react";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Icons from "@/components/Icons";
import projects from "@/json/projects.json";
import { privateProjectByName } from "@/static/privateProjects";

const cardClass =
  "flex min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-soft transition-colors";
const interactiveCardClass =
  `${cardClass} group [@media(hover:hover)]:hover:border-zinc-300 [@media(hover:hover)]:hover:shadow-md motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300`;

const thumbnails: Record<string, string> = {
  "AIMS (Akvo MIS)": "aims",
  "ODK External Validation App": "odk-external-validation",
  "Eswatini Drought Map Hub": "eswatini-drought",
  "IWSIMS (Fiji)": "iwsims",
  "African Bamboo Dashboard": "african-bamboo",
  "Power Awareness Tool": "power-awareness",
  RTMIS: "rtmis",
  "Akvo Charts": "akvo-charts",
  "PAMAN Mobile App": "paman",
  "WBS BAKTI": "wbs-bakti",
  "Akvo RSR": "akvo-rsr",
};

const chipClass = (isPrivate: boolean) =>
  `inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
    isPrivate ? "bg-zinc-100 text-zinc-500" : "bg-emerald-100 text-emerald-700"
  }`;

const featuredNames = ["AIMS (Akvo MIS)", "WBS BAKTI", "ODK External Validation App"];
const featuredProjects = featuredNames.flatMap((name) =>
  projects.filter((project) => project.name === name),
);
export const otherProjects = projects
  .filter((project) => !featuredNames.includes(project.name))
  .sort((a, b) => Number(b.id) - Number(a.id));

export const ProjectGrid = ({ items }: { items: typeof projects }) => {
  return (
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
        {items.map((project) => {
          const detail = project.is_private
            ? privateProjectByName(project.name)
            : undefined;
          const content = (
            <>
              {thumbnails[project.name] && (
                <div className="aspect-video w-full shrink-0 overflow-hidden border-b border-zinc-200">
                  <Image
                    src={`/projects/thumbnails/${thumbnails[project.name]}.webp`}
                    alt=""
                    width={768}
                    height={432}
                    unoptimized
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:[@media(hover:hover)]:group-hover:scale-[1.035]"
                  />
                </div>
              )}
              <div className="flex min-h-56 flex-1 flex-col items-start p-5 sm:p-6">
                <span className={chipClass(project.is_private)}>
                  {project.is_private ? "Private" : "Open Source"}
                </span>
                <div className="mt-4 flex items-center gap-2">
                  <Icons name={project.is_private ? "lock" : "globe-alt"} />
                  <h3 className="font-semibold text-ink">{project.name}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {project.description}
                </p>
                {(detail || !project.is_private) && (
                  <span className="mt-auto pt-4 text-sm text-zinc-500">
                    {detail ? "View case study" : "View repository"} →
                  </span>
                )}
              </div>
            </>
          );

          // Private project with a case-study page → internal link.
          if (detail) {
            return (
              <Link
                key={String(project.id)}
                href={`/projects/${detail.slug}/`}
                className={interactiveCardClass}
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
                className={interactiveCardClass}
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
  );
};

const Projects = () => (
  <Section id="projects" heading="Featured Projects">
    <ProjectGrid items={featuredProjects} />
    <Link
      href="/projects/"
      className="mt-6 inline-block text-sm font-medium text-ink underline underline-offset-4"
    >
      View other projects →
    </Link>
  </Section>
);

export default Projects;
