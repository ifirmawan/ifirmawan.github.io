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
  link?: string;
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

export const testimonials: Testimonial[] = [
  {
    quote:
      "I highly recommend Iwan Firmawan as a talented Full-stack Developer. He has strong technical expertise in React.js, Django, and modern web development, consistently delivering clean, scalable, and reliable solutions. Beyond his technical skills, Iwan is collaborative, proactive, and dependable. He's someone who takes ownership of his work and is always a pleasure to work with. I believe he will be a valuable asset to any engineering team.",
    name: "Muhammad Fatih Darmawan",
    role: "Digital Marketer & AI Search Strategist",
    tint: "rose",
    link: "https://www.linkedin.com/in/masfatihdrmwn/",
  },
  {
    quote:
      "Iwan is great leader. Friendly and good attitude. I work with \"Ramnite\" team with iwan. He is skilled programmer, genius thinking, and he have a lot experience. I think Iwan is best soldier on that company.",
    name: "Iqbal Ahdagita Elbadra",
    role: "Full-Stack Engineer & AI Developer",
    tint: "amber",
    link: "https://www.linkedin.com/in/iqbal-ahdagita/",
  },
  {
    quote:
      "Untuk analisa dan pemecahan masalah terhadap suatu kasus, bisa langsung ke iwan :D",
    name: "Dian Mukti Wibowo",
    role: "Software Engineer",
    tint: "sky",
    link: "https://www.linkedin.com/in/dian-mukti-wibowo-83094a179/",
  },
  {
    quote:
      "He is an extraordinary partner, very detailed, work oriented, smart, young and great programmer.",
    name: "Sarin Sinaga",
    role: "Procurement & Supply Chain Specialist",
    tint: "rose",
    link: "https://www.linkedin.com/in/sarin-sinaga-391b36a1/",
  },
  {
    quote:
      "You've really grown into the Eswatini tech leadership role. You give the team clear guidance while staying open to questions and brainstorming, which creates a collaborative dynamic that works well.",
    name: "Lotte",
    role: "Eswatini Project Lead, Akvo",
    tint: "amber",
  },
  {
    quote:
      "Iwan knows his stuff technically and always hits his deadlines without missing a beat. He's super reliable when it comes to tackling complex code.",
    name: "Egor",
    role: "Designer/Front End Dev, Akvo",
    tint: "sky",
  },
  {
    quote:
      "Iwan has a solid command of both front-end and back-end development, from interfaces and APIs to databases and the wider architecture. His work requires few fixes after release, and he is always ready to provide reliable solutions.",
    name: "Eric",
    role: "Project Manager, Akvo",
    tint: "rose",
  },
  {
    quote:
      "He is very responsible, motivated, and proactively takes steps. Even when we are not on the same project, I can see how he manages problems and bugs on the project channel. That is very great.",
    name: "Galih",
    role: "Software Engineer, Akvo",
    tint: "amber",
  },
  {
    quote:
      "What I particularly appreciated is how Iwan made his work easier for others to verify, giving record counts, explaining what needed checking, and providing before-and-after evidence. As a non-technical project manager, this lets me verify deliverables with confidence.",
    name: "Ima",
    role: "Project Manager, Akvo",
    tint: "sky",
  },
];

export const footerCredit = {
  label: "SimpleFolio",
  url: "https://simplefolio.framer.ai",
};
