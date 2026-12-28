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

export interface ProjectLink {
  label: string;
  href: string;
}

export interface PrivateProject {
  slug: string;
  name: string;
  period?: string;
  summary: string;
  description: string[];
  partners: string[];
  stack: string[];
  links: ProjectLink[];
  galleryColumns?: 1 | 2;
  screenshots: Screenshot[];
}

export const privateProjects: PrivateProject[] = [
  {
    slug: "paman",
    name: "PAMAN Mobile App",
    period: "2022",
    summary:
      "A mobile app for storing digital medical records and syncing them with partner hospitals across multiple countries.",
    description: [
      "I worked as a developer on PAMAN, a cross-platform app for iOS and Android. Users could keep their medical history in one place, with cloud storage and synchronization with partner hospitals.",
      "The mobile app used Flutter, and the Laravel backend was set up for container-based deployment. After a brief initial release, development continued internally.",
    ],
    partners: ["Dr. Cosmos Octavianus Mangunsong, SpM(K)"],
    stack: ["Flutter", "Laravel", "Containerized cloud deployment"],
    links: [
      {
        label: "Client profile",
        href: "https://jec.co.id/id/doctor/dr-cosmos-octavianus-mangunsong-spmk",
      },
      {
        label: "Mobile repository",
        href: "https://github.com/kakadigi/paman-mobile-apps",
      },
      {
        label: "Backend repository",
        href: "https://github.com/kakadigi/paman-backend",
      },
    ],
    galleryColumns: 2,
    screenshots: [
      {
        src: "/projects/paman/medical-tourism.jpg",
        alt: "PAMAN medical tourism screen showing hospital partners in Switzerland",
      },
      {
        src: "/projects/paman/billing.jpg",
        alt: "PAMAN hospital billing screen with payment statuses",
      },
    ],
  },
  {
    slug: "wbs-bakti",
    name: "WBS BAKTI",
    period: "2023",
    summary:
      "BAKTI Komdigi’s public whistleblowing platform helps people submit complaints and track their progress.",
    description: [
      "As an Associate Developer at Reksa Karya, I helped build a three-step reporting flow. People register, submit a complaint through an online form, and track how it is handled.",
      "The frontend used Next.js for the reporting flow, and the FastAPI backend handled complaint processing and data.",
    ],
    partners: ["BAKTI Komdigi", "Reksa Karya"],
    stack: ["Next.js", "FastAPI"],
    links: [
      {
        label: "BAKTI Komdigi",
        href: "https://www.instagram.com/bakti.komdigi",
      },
      { label: "Reksa Karya", href: "https://reksa.co.id/tentang/" },
      {
        label: "Frontend source",
        href: "https://gitlab.com/wbs-bakti/wbs-front-end/-/blob/main/package.json",
      },
      {
        label: "Backend source",
        href: "https://gitlab.com/wbs-bakti/wbs-back-end/-/tree/development/backend",
      },
    ],
    screenshots: [
      {
        src: "/projects/wbs-bakti/report-form.jpg",
        alt: "WBS BAKTI public complaint submission form",
      },
      {
        src: "/projects/wbs-bakti/landing-page.jpg",
        alt: "WBS BAKTI landing page explaining the three reporting steps",
      },
    ],
  },
];

export const privateProjectBySlug = (slug: string): PrivateProject | undefined =>
  privateProjects.find((project) => project.slug === slug);

export const privateProjectByName = (name: string): PrivateProject | undefined =>
  privateProjects.find((project) => project.name === name);
