import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import { privateProjects, privateProjectBySlug } from "@/static/privateProjects";

interface Params {
  params: { slug: string };
}

export function generateStaticParams() {
  return privateProjects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = privateProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.name} — Iwan Firmawan`,
    description: project.summary,
  };
}

const chip =
  "inline-block rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600";

const ProjectDetail = ({ params }: Params) => {
  const project = privateProjectBySlug(params.slug);
  if (!project) return null;

  return (
    <FadeIn>
      <article className="py-16 md:py-20">
        <Link
          href={project.slug === "paman" ? "/projects/" : "/#projects"}
          className="text-sm text-zinc-500 transition-colors hover:text-ink"
        >
          ← {project.slug === "paman" ? "Other projects" : "Featured projects"}
        </Link>

        <header className="mt-8">
          <span className="inline-block rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-500">
            Private
          </span>
          <h1 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-ink text-balance">
            {project.name}
          </h1>
          {project.period && (
            <p className="mt-3 text-sm text-zinc-500">{project.period}</p>
          )}
          <p className="mt-4 leading-relaxed text-zinc-600">{project.summary}</p>
        </header>

        {(project.partners.length > 0 || project.stack.length > 0) && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {project.partners.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-ink">Partners</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.partners.map((partner) => (
                    <li key={partner} className={chip}>
                      {partner}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.stack.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-ink">Stack</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li key={item} className={chip}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {project.description.length > 0 && (
          <div className="mt-10 space-y-4 leading-relaxed text-zinc-700">
            {project.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}

        {project.links.length > 0 && (
          <div className="mt-8">
            <h2 className="text-sm font-semibold text-ink">Links</h2>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-ink"
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-10">
          {project.screenshots.length > 0 ? (
            <div
              className={`grid gap-6 ${
                project.galleryColumns === 2 ? "sm:grid-cols-2" : ""
              }`}
            >
              {project.screenshots.map((shot) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="w-full rounded-2xl border border-zinc-200 shadow-soft"
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-400">
              Screenshots coming soon.
            </div>
          )}
        </div>
      </article>
    </FadeIn>
  );
};

export default ProjectDetail;
