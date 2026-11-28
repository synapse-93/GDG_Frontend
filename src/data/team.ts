export type TeamVertical =
  | "Lead & Core"
  | "Dev Vertical"
  | "AI / ML"
  | "Cloud"
  | "Design";

export type PortraitMask =
  | "hexagon"
  | "arch"
  | "clover"
  | "scallop"
  | "squircle"
  | "circle";

export type PortraitMotif =
  | "orbit"
  | "grid"
  | "prism"
  | "stack"
  | "nodes"
  | "wave"
  | "terminal"
  | "mesh"
  | "compass"
  | "kinetic";

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  tier: "leadership" | "vertical";
  vertical: TeamVertical;
  accentColor: "blue" | "red" | "yellow" | "green";
  bio: string;
  askMeAbout: string;
  techStack: string[];
  campusFocus: string;
  portraitMask: PortraitMask;
  portraitMotif: PortraitMotif;
  imagePath?: string;
  links: {
    github?: string;
    linkedin?: string;
    website?: string;
  };
}

export const TEAM_VERTICALS: readonly TeamVertical[] = [
  "Lead & Core",
  "Dev Vertical",
  "AI / ML",
  "Cloud",
  "Design",
] as const;

export const teamMembers: TeamMember[] = [
  {
    id: "karthik-gowda",
    slug: "karthik-gowda",
    name: "Karthik Gowda",
    role: "GDG on Campus Organizer",
    tier: "leadership",
    vertical: "Lead & Core",
    accentColor: "blue",
    bio: "Runs the semester calendar, plans track workshops, and helps RVCE students turn side projects into open-source repos.",
    askMeAbout: "Linux systems & campus sprints",
    techStack: ["TypeScript", "Go", "Linux"],
    campusFocus:
      "Planning the 2026–27 workshop calendar, peer mentoring groups, and starter kits across all RVCE branches.",
    portraitMask: "hexagon",
    portraitMotif: "orbit",
    links: {
      github: "https://github.com/gdg-rvce-demo-karthik",
      linkedin: "https://www.linkedin.com/in/gdg-rvce-demo-karthik",
      website: "https://karthik-demo.example.dev",
    },
  },
  {
    id: "pranav-reddy",
    slug: "pranav-reddy",
    name: "Pranav Reddy",
    role: "Technical Operations Lead",
    tier: "leadership",
    vertical: "Lead & Core",
    accentColor: "blue",
    bio: "Sets up workshop labs, speaker checklists, and starter runbooks so first-year students can jump right in.",
    askMeAbout: "Workshop runbooks & GitHub Actions",
    techStack: ["Python", "GitHub Actions", "Docs-as-Code"],
    campusFocus:
      "Keeping lab setups smooth and writing step-by-step guides so students from every branch can ship on day one.",
    portraitMask: "arch",
    portraitMotif: "grid",
    links: {
      github: "https://github.com/gdg-rvce-demo-pranav",
      linkedin: "https://www.linkedin.com/in/gdg-rvce-demo-pranav",
    },
  },
  {
    id: "sneha-joshi",
    slug: "sneha-joshi",
    name: "Sneha Joshi",
    role: "Web Vertical Lead",
    tier: "vertical",
    vertical: "Dev Vertical",
    accentColor: "blue",
    bio: "Builds fast React apps, debugs tricky CSS layouts, and leads Chrome DevTools performance clinics on campus.",
    askMeAbout: "Next.js perf profiling & a11y",
    techStack: ["Next.js", "React 19", "TypeScript"],
    campusFocus:
      "Running Web Vitals clinics and maintaining open-source frontend starter templates for campus projects.",
    portraitMask: "squircle",
    portraitMotif: "prism",
    links: {
      github: "https://github.com/gdg-rvce-demo-sneha",
      linkedin: "https://www.linkedin.com/in/gdg-rvce-demo-sneha",
      website: "https://sneha-demo.example.dev",
    },
  },
  {
    id: "devika-sharma",
    slug: "devika-sharma",
    name: "Devika Sharma",
    role: "AI / ML Vertical Lead",
    tier: "vertical",
    vertical: "AI / ML",
    accentColor: "green",
    bio: "Builds tool-calling AI agents, automated eval suites, and local model pipelines that hold up in live demos.",
    askMeAbout: "Tool-calling agents & eval suites",
    techStack: ["Python", "Structured Tools", "Eval Harnesses"],
    campusFocus:
      "Teaching structured tool-calling patterns and regression tests during our winter AI workshops.",
    portraitMask: "clover",
    portraitMotif: "nodes",
    links: {
      github: "https://github.com/gdg-rvce-demo-devika",
      linkedin: "https://www.linkedin.com/in/gdg-rvce-demo-devika",
      website: "https://devika-demo.example.dev",
    },
  },
  {
    id: "tanvi-desai",
    slug: "tanvi-desai",
    name: "Tanvi Desai",
    role: "Cloud Vertical Lead",
    tier: "vertical",
    vertical: "Cloud",
    accentColor: "red",
    bio: "Leads Linux container clinics, Kubernetes study jams, and zero-downtime deployment labs on Google Cloud.",
    askMeAbout: "Linux namespaces & GKE Autopilot",
    techStack: ["Linux Kernel", "Kubernetes", "Rust"],
    campusFocus:
      "Leading Linux & Systems Night and helping student teams deploy cleanly on GKE Autopilot.",
    portraitMask: "hexagon",
    portraitMotif: "terminal",
    links: {
      github: "https://github.com/gdg-rvce-demo-tanvi",
      linkedin: "https://www.linkedin.com/in/gdg-rvce-demo-tanvi",
      website: "https://tanvi-demo.example.dev",
    },
  },
  {
    id: "meera-nair",
    slug: "meera-nair",
    name: "Meera Nair",
    role: "Android & Design Lead",
    tier: "vertical",
    vertical: "Design",
    accentColor: "yellow",
    bio: "Crafts Jetpack Compose and Flutter layouts alongside high-contrast WCAG AA Light and Dark design tokens.",
    askMeAbout: "Compose layouts & WCAG AA palettes",
    techStack: ["Jetpack Compose", "Flutter", "Design Tokens"],
    campusFocus:
      "Running mobile UI labs and maintaining accessible design tokens across chapter projects.",
    portraitMask: "scallop",
    portraitMotif: "compass",
    links: {
      github: "https://github.com/gdg-rvce-demo-meera",
      linkedin: "https://www.linkedin.com/in/gdg-rvce-demo-meera",
      website: "https://meera-demo.example.dev",
    },
  },
];

export function getMemberByName(name: string): TeamMember | undefined {
  return teamMembers.find(
    (member) => member.name.toLowerCase() === name.toLowerCase()
  );
}

export function getMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find(
    (member) =>
      member.slug.toLowerCase() === slug.toLowerCase() ||
      member.id.toLowerCase() === slug.toLowerCase()
  );
}
