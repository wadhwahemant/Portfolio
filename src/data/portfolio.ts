export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  flagship?: boolean;
  description: string;
  technologies: string[];
  features?: string[];
  websiteUrl: string;
  images: {
    src: string;
    alt: string;
    label: string;
  }[];
}

export interface ExpertiseGroup {
  id: string;
  index: string;
  title: string;
  proficiencyNote: string;
  summary: string;
  items: string[];
}

export interface JourneyItem {
  id: string;
  category: string;
  title: string;
  institution: string;
  period: string;
  detail: string;
}

export interface BeyondItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const SITE_IDENTITY = {
  name: "Hemant Wadhwa",
  firstName: "HEMANT",
  lastName: "WADHWA",
  roles: [
    "Software Engineer",
    "AI Web Developer",
    "Computer Science Engineering Student",
  ],
  footerTagline: "Software Engineer · AI Web Developer",
  availability: "OPEN TO INTERNSHIPS & COLLABORATIONS",
  heroHeadline: "I BUILD DIGITAL EXPERIENCES THAT MATTER.",
  heroSupport:
    "Turning ambitious ideas into intelligent, scalable software through clean code and consistency.",
  heroIntro:
    "I'm Hemant Wadhwa, a Software Engineer and AI Web Developer passionate about disciplined programming, AI systems, and shipping real-world products.",
  heroMiniTop: "Consistent Code.\nBuilt to Ship.",
  heroMiniBottom: "Software Engineer &\nAI Web Developer",
  email: "wadhwahemant77@gmail.com",
  githubUrl: "https://github.com/wadhwahemant",
  linkedinUrl: "https://www.linkedin.com/in/hemant-wadhwa-5633b3429/",
  copyrightYear: 2027,
} as const;

export const NAV_ITEMS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Expertise", href: "#expertise", id: "expertise" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const ABOUT_CONTENT = {
  sectionLabel: "01 / THE PERSON BEHIND THE CODE",
  headline: "Curiosity drives everything I build.",
  leadParagraph:
    "I approach software engineering as a craft of precision and consistency — where disciplined programming, modern web architecture, and artificial intelligence solve real problems.",
  paragraphs: [
    "As a Computer Science Engineering student, my curiosity keeps me focused on full-stack web engineering, artificial intelligence, and emerging software systems. I believe growth comes from showing up every day, writing clean code, and building real projects from scratch until every detail works reliably.",
    "Whether engineering an AI-powered reading and narration platform or building crisp developer utilities, I focus on creating purposeful software that feels fast, intuitive, and dependable.",
    "Beyond the codebase, public speaking, clear communication, leadership, and collaborative problem-solving shape how I work with teams to turn complex technical goals into shipped products.",
  ],
  portrait: {
    src: "/images/hemant-portrait-cutout.png",
    alt: "Monochrome portrait of Hemant Wadhwa",
    caption: "HEMANT WADHWA — SOFTWARE ENGINEER & AI WEB DEVELOPER",
    location: "DELHI-NCR, INDIA",
  },
  pillars: [
    {
      title: "Consistent Execution",
      description:
        "Growing every day through disciplined programming, clean commits, and shipping real-world web applications.",
    },
    {
      title: "AI Web Engineering",
      description:
        "Integrating Large Language Models, AI APIs, and modern React/Next.js architecture into practical products.",
    },
    {
      title: "Leadership & Clarity",
      description:
        "Combining public speaking, clear technical communication, and collaborative problem-solving with engineering.",
    },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "reamora",
    number: "01",
    title: "REAMORA",
    category: "Flagship · AI Reading & Audiobook Platform",
    flagship: true,
    description:
      "An AI-powered reading and audiobook platform that transforms how people experience books through intelligent narration, document understanding and immersive visual storytelling.",
    technologies: [
      "Next.js",
      "React",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "Sarvam AI",
    ],
    features: [
      "AI-powered narration",
      "Intelligent document understanding",
      "Visual Reader",
      "Cinematic Read experience",
      "Immersive reading interface",
    ],
    websiteUrl: "https://reamora.vercel.app",
    images: [
      {
        src: "/images/projects/reamora-hero.png",
        alt: "Reamora landing showcase with 3D floating classic books",
        label: "Landing & 3D Book Tunnel",
      },
      {
        src: "/images/projects/reamora-cinematic.png",
        alt: "Reamora Cinematic Read open book over illustrated scene",
        label: "Cinematic Read",
      },
      {
        src: "/images/projects/reamora-explore.png",
        alt: "Reamora Explore library interface and audio player",
        label: "Library Explorer",
      },
    ],
  },
  {
    id: "weatherly",
    number: "02",
    title: "WEATHERLY",
    category: "Web Application · Real-Time Weather Experience",
    description:
      "A modern weather experience designed to make everyday weather information accessible through a clean and responsive interface.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Open-Meteo API"],
    websiteUrl: "https://weatherly-hemantwadhwa.vercel.app/",
    images: [
      {
        src: "/images/projects/weatherly.png",
        alt: "Weatherly dark monochrome weather dashboard displaying real-time conditions and forecast",
        label: "Live Weather Dashboard",
      },
    ],
  },
  {
    id: "github-data-fetcher",
    number: "03",
    title: "GITHUB DATA FETCHER",
    category: "Developer Tool · Profile & Repository Explorer",
    description:
      "An interactive application for exploring GitHub profiles and repository information.",
    technologies: ["JavaScript", "GitHub REST API", "HTML5", "CSS3"],
    websiteUrl: "https://githubfetcher-hemantwadhwa.netlify.app/",
    images: [
      {
        src: "/images/projects/github-fetcher.png",
        alt: "GitHub Data Fetcher dark interface displaying live developer profile insights",
        label: "Profile Overview",
      },
    ],
  },
];

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming",
    proficiencyNote: "Core Languages",
    summary:
      "Strong problem-solving foundation across systems thinking, algorithms, and web scripting.",
    items: ["C", "C++", "Python", "JavaScript"],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Development",
    proficiencyNote: "Primary Craft",
    summary:
      "Building responsive, accessible, modern interfaces with clean component architecture.",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    id: "exploring",
    index: "03",
    title: "Currently Exploring",
    proficiencyNote: "Active Deep Dive",
    summary:
      "Advancing full-stack React architecture, App Router patterns, and type-safe application design.",
    items: ["Next.js", "TypeScript"],
  },
  {
    id: "backend",
    index: "04",
    title: "Backend Technologies",
    proficiencyNote: "Learning / Hands-on Exploration",
    summary:
      "Building practical familiarity with server architectures, modular controllers, and API design.",
    items: ["Node.js", "Express.js", "NestJS", "REST APIs"],
  },
  {
    id: "databases",
    index: "05",
    title: "Databases & Data",
    proficiencyNote: "Applied Persistence",
    summary:
      "Designing structured relational schemas and working with managed cloud database workflows.",
    items: ["PostgreSQL", "MySQL", "Supabase", "Prisma ORM"],
  },
  {
    id: "ai",
    index: "06",
    title: "Artificial Intelligence",
    proficiencyNote: "Applied Exploration",
    summary:
      "Integrating language models, structured prompts, and agentic workflows into usable products.",
    items: [
      "Generative AI",
      "Large Language Models",
      "AI Agents",
      "Prompt Engineering",
      "AI API Integration",
    ],
  },
  {
    id: "tools",
    index: "07",
    title: "Development Tools",
    proficiencyNote: "Daily Workflow",
    summary:
      "Version control, collaborative workflows, rapid prototyping, and production web deployment.",
    items: ["Git", "GitHub", "VS Code", "Antigravity", "Vercel"],
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: "btech",
    category: "HIGHER EDUCATION",
    title: "B.Tech — Computer Science and Engineering",
    institution: "SRM University Delhi-NCR, Sonepat",
    period: "Present",
    detail:
      "Pursuing undergraduate studies in Computer Science & Engineering while building AI-powered and full-stack web applications.",
  },
  {
    id: "swoc",
    category: "COMMUNITY & OPEN SOURCE",
    title: "Selected Contributor — Social Winter of Code (SWOC)",
    institution: "Open Source Program",
    period: "Community",
    detail:
      "Selected to collaborate with maintainers and fellow developers through open-source contributions and iterative code reviews.",
  },
  {
    id: "class-xii",
    category: "SENIOR SECONDARY",
    title: "Class XII",
    institution: "Nishan Public School, Karnal",
    period: "2024",
    detail: "Completed senior secondary schooling in Karnal.",
  },
  {
    id: "class-x",
    category: "SECONDARY",
    title: "Class X",
    institution: "Saral Satya School, Barota, Karnal",
    period: "2022",
    detail: "Completed secondary schooling in Barota, Karnal.",
  },
];

export const BEYOND_ITEMS: BeyondItem[] = [
  {
    id: "speaking",
    index: "01",
    title: "Public Speaking",
    subtitle: "Stage Presence & Clarity",
    description:
      "Articulating technical ideas and product stories clearly to diverse audiences with confidence and poise.",
  },
  {
    id: "communication",
    index: "02",
    title: "Communication",
    subtitle: "Structured Expression",
    description:
      "Translating complex engineering concepts into clear, structured explanations across teams and collaborators.",
  },
  {
    id: "leadership",
    index: "03",
    title: "Leadership",
    subtitle: "Ownership & Consistency",
    description:
      "Taking initiative, staying consistent through challenges, and helping teams ship finished execution.",
  },
  {
    id: "creativity",
    index: "04",
    title: "Creative Thinking",
    subtitle: "Engineering Perspective",
    description:
      "Looking beyond conventional approaches to architect thoughtful, reliable software experiences.",
  },
  {
    id: "collaboration",
    index: "05",
    title: "Collaborative Problem-Solving",
    subtitle: "Team Synergy",
    description:
      "Working openly with engineers, designers, and mentors to iterate thoughtfully and solve hard problems.",
  },
];
