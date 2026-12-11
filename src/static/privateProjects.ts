// Detail/case-study content for private projects (no public repo).
//
// To add or edit one:
//   1. Add an entry below. `name` must match the entry in src/json/projects.json
//      exactly so the Projects card links to this page.
//   2. Drop screenshots in  public/projects/<slug>/  and list them under
//      `screenshots` (paths are served from the site root, e.g. /projects/paman/home.png).
//   3. Fill `summary`, `description`, `partners`, and `stack`.
//
// Leaving `screenshots` empty is fine — the page shows a "coming soon" placeholder.

export interface Screenshot {
  src: string;
  alt: string;
}

export interface PrivateProject {
  slug: string;
  name: string;
  period?: string;
  summary: string;
  description: string[];
  partners: string[];
  stack: string[];
  screenshots: Screenshot[];
}

export const privateProjects: PrivateProject[] = [
  {
    slug: "paman",
    name: "PAMAN Mobile App",
    period: "2022",
    summary: "TODO: one line describing what PAMAN is and who it is for.",
    description: [
      "TODO: what the project is, your role on it, and what you built.",
      "TODO: optional second paragraph on impact, scale, or notable technical work.",
    ],
    partners: ["TODO: partner or client name"],
    stack: ["TODO: e.g. React Native", "Django"],
    screenshots: [
      // { src: "/projects/paman/home.png", alt: "PAMAN home screen" },
    ],
  },
  {
    slug: "wbs-bakti",
    name: "WBS BAKTI",
    period: "2023",
    summary: "TODO: one line describing what WBS BAKTI is and who it is for.",
    description: [
      "TODO: what the project is, your role on it, and what you built.",
    ],
    partners: ["TODO: partner or client name"],
    stack: ["TODO: tech used"],
    screenshots: [
      // { src: "/projects/wbs-bakti/dashboard.png", alt: "WBS BAKTI dashboard" },
    ],
  },
];

export const privateProjectBySlug = (slug: string): PrivateProject | undefined =>
  privateProjects.find((project) => project.slug === slug);

export const privateProjectByName = (name: string): PrivateProject | undefined =>
  privateProjects.find((project) => project.name === name);
