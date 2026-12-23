export const site = {
  name: "Charbel Moutran",
  url: "https://charbelmoutran.net",
  domain: "charbelmoutran.net",
  tagline: "building AI for real problems • CS @ Stanford",
  description:
    "Stanford CS (AI) student and Stanford AI Lab researcher. I build AI systems for problems I've seen firsthand in Lebanon: building safety, road safety and elder care.",
  email: "cmoutran@stanford.edu",
  resume: "/charbel-moutran-resume.pdf",
  repo: "https://github.com/CharbelMichelMoutran/charbelmoutran.net",
  socials: {
    x: { handle: "charbelmoutran_", url: "https://x.com/charbelmoutran_" },
    github: { handle: "CharbelMichelMoutran", url: "https://github.com/CharbelMichelMoutran" },
    linkedin: { handle: "charbelmoutran", url: "https://www.linkedin.com/in/charbelmoutran" },
  },
};

export type Highlight = { emoji: string; text: string; strong: string; after?: string; href?: string };

// "Here are the coolest things I've done"
export const highlights: Highlight[] = [
  {
    emoji: "🏚️",
    text: "Mapped",
    strong: "4,595 buildings",
    after: "in Zahlé for post-earthquake safety checks with the Red Cross.",
    href: "/projects/zahle-on-record",
  },
  {
    emoji: "🚗",
    text: "Built a detector that mapped",
    strong: "186 roadside displays",
    after: "from a single drive.",
    href: "/projects/1302",
  },
  {
    emoji: "🧠",
    text: "Research on mixture-of-experts world models at",
    strong: "SAIL",
    after: "with Prof. Dan Yamins.",
    href: "#research",
  },
  {
    emoji: "⚡",
    text: "Traced GPU slowdowns to",
    strong: "CUDA scheduling and clock behavior",
    after: "at AUB.",
    href: "#research",
  },
  {
    emoji: "🚑",
    text: "Answered",
    strong: "600+ emergency calls",
    after: "as a Lebanese Red Cross EMT.",
  },
  {
    emoji: "🏃",
    text: "Raised",
    strong: "$20K",
    after: "by organizing the first marathon in my city.",
  },
  {
    emoji: "📰",
    text: "Founded",
    strong: "Lebanon's largest under-18 science journal",
    after: "(200+ contributors).",
  },
];

export type ResearchEntry = {
  org: string;
  unit?: string;
  role: string;
  dates: string;
  description: string;
};

export const research: ResearchEntry[] = [
  {
    org: "Stanford AI Lab (SAIL)",
    unit: "NeuroAI Lab",
    role: "Research Assistant · Prof. Dan Yamins",
    dates: "Dec 2026 – now",
    description:
      "Interpretability of a multimodal mixture-of-experts world model (vision, audio, language, robotics): how the router assigns tokens to experts, and whether experts specialize by modality.",
  },
  {
    org: "Oreyeon",
    unit: "Coimbra",
    role: "Computer Vision Intern",
    dates: "Jun – Aug 2026",
    description:
      "Worked on the pipeline that detects surface defects in imagery captured from vehicles on runways and roads, preparing and evaluating data and models in PyTorch for messy field conditions.",
  },
  {
    org: "American University of Beirut",
    unit: "GPU performance",
    role: "Research Assistant · Prof. Izzat El Hajj",
    dates: "Jun – Dec 2025",
    description:
      "Measured run-to-run variability of CUDA kernels across full runtime distributions instead of averages, and traced slowdowns to GPU scheduling and clock-frequency behavior with NVIDIA profilers.",
  },
];
