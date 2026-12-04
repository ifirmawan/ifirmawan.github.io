export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  summary?: string;
}

export interface Service {
  title: string;
  description: string;
  emoji: string;
}

export type TestimonialTint = "amber" | "sky" | "rose";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  tint: TestimonialTint;
}

export const about: { paragraphs: string[] } = {
  paragraphs: [
    "I'm Iwan Firmawan, a full-stack web developer based in Purbalingga, Indonesia, with over 6 years in the game. It all started with geeking out over creating cool digital stuff, which eventually led me down the full-stack rabbit hole.",
    "I've had my hands in all sorts of projects — from building online shops to setting up monitoring systems and ERPs. I thrive on transforming ideas into reality, whether that's crafting digital interfaces, building web applications, or creating solutions that feel effortless to use.",
    "I'm always excited about new opportunities to collaborate and brainstorm ideas for innovative digital products. If you'd like to discuss a project or just exchange ideas, feel free to reach out.",
  ],
};

// TODO: replace with real work history
export const experience: ExperienceEntry[] = [
  {
    role: "Full-stack Developer",
    company: "Akvo Foundation",
    period: "2021 — Present",
    summary:
      "Building open-source data platforms for international development — monitoring systems, charting tools, and reporting platforms used by NGOs worldwide.",
  },
  {
    role: "Web Developer",
    company: "Freelance",
    period: "2018 — 2021",
    summary:
      "Designed and delivered websites and web applications for clients — from e-commerce storefronts to custom business tools.",
  },
  {
    role: "Junior Developer",
    company: "First gig",
    period: "2018",
    summary:
      "Where it all started: tinkering with digital products and falling down the full-stack rabbit hole.",
  },
];

export const services: Service[] = [
  {
    title: "Web Development",
    emoji: "🖥️",
    description:
      "Full-stack web applications — from polished frontends to robust APIs and databases, built with modern tooling.",
  },
  {
    title: "Data Platforms",
    emoji: "📊",
    description:
      "Monitoring & evaluation systems, dashboards, and reporting tools that make complex data easy to collect, explore, and act on.",
  },
  {
    title: "Product Design",
    emoji: "🎨",
    description:
      "User-friendly interfaces designed with care — from wireframes to pixel-perfect implementations that feel effortless to use.",
  },
  {
    title: "Consulting",
    emoji: "💬",
    description:
      "Brainstorming sessions and technical guidance to help you pick the right approach for your next digital product.",
  },
];

// TODO: replace with real testimonials
export const testimonials: Testimonial[] = [
  {
    quote:
      "Iwan transformed our complex requirements into an elegant, intuitive platform. His ability to understand both the technical and the human side of a problem made all the difference.",
    name: "Placeholder Name",
    role: "Programme Manager",
    tint: "amber",
  },
  {
    quote:
      "Working with Iwan was an absolute pleasure. He communicates clearly, iterates quickly, and delivers work that is both beautiful and reliable.",
    name: "Placeholder Name",
    role: "Product Lead",
    tint: "sky",
  },
  {
    quote:
      "Iwan's attention to detail and commitment to quality shine through in everything he builds. Highly recommended for any web project.",
    name: "Placeholder Name",
    role: "Founder",
    tint: "rose",
  },
];

export const footerCredit = {
  label: "SimpleFolio",
  url: "https://simplefolio.framer.ai",
};
