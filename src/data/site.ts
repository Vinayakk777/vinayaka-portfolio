/**
 * Single source of truth for all portfolio content.
 *
 * Links below were taken from the hyperlinks embedded in the resume.
 * Update them here — every section reads from this file.
 */

export const siteConfig = {
  name: "U Vinayaka Prabhu",
  shortName: "UVP",
  title: "AI/ML Developer | Full Stack Developer",
  location: "Bengaluru, Karnataka, India",
  email: "pvinayakk@gmail.com",
  // On Render (via render.yaml) this is wired to the service's RENDER_EXTERNAL_URL.
  // Set it in the Render dashboard if you attach a custom domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.RENDER_EXTERNAL_URL?.trim() ||
    "http://localhost:3000",
  description:
    "Portfolio of U Vinayaka Prabhu, an AI/ML and full-stack developer in Bengaluru building multimodal AI applications, RAG workflows, and production web products.",
  links: {
    github: "https://github.com/Vinayakk777",
    linkedin: "https://www.linkedin.com/in/vinayakaprabhu21",
  },
} as const;

export const navItems = [
  { id: "about", label: "About", index: "01" },
  { id: "skills", label: "Skills", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "projects", label: "Projects", index: "04" },
  { id: "credentials", label: "Credentials", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
] as const;

export const heroStats = [
  { index: "01", label: "Multimodal AI" },
  { index: "02", label: "Full Stack" },
  { index: "03", label: "ML Systems" },
] as const;

export const aboutFocus = [
  "Artificial Intelligence",
  "Generative AI",
  "Machine Learning",
  "Full Stack Development",
  "Product Engineering",
] as const;

export type SkillGroup = {
  index: string;
  title: string;
  skills: string[];
  span: string;
};

export const skillGroups: SkillGroup[] = [
  {
    index: "01",
    title: "Programming",
    skills: ["Python", "SQL", "JavaScript", "TypeScript"],
    span: "md:col-span-5",
  },
  {
    index: "02",
    title: "Machine Learning",
    skills: ["Scikit-learn", "PyTorch", "Pandas", "NumPy"],
    span: "md:col-span-7",
  },
  {
    index: "03",
    title: "Generative AI",
    skills: ["Groq API", "OpenAI SDK", "REST APIs"],
    span: "md:col-span-4",
  },
  {
    index: "04",
    title: "Backend & Databases",
    skills: [
      "Flask",
      "Express.js",
      "PostgreSQL",
      "SQLite",
      "pgvector",
      "Convex",
      "Drizzle ORM",
    ],
    span: "md:col-span-8",
  },
  {
    index: "05",
    title: "Frontend & Tools",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Clerk",
      "BeautifulSoup",
      "Requests",
      "Git",
      "GitHub",
      "Jupyter Notebook",
      "Postman",
    ],
    span: "md:col-span-12",
  },
];

export const experience = {
  company: "SuprMentr",
  role: "Full Stack Development Intern",
  type: "Internship",
  location: "Bengaluru, India",
  period: "Feb 2026 — May 2026",
  summary:
    "Two products, one stack: real-time messaging and fitness tracking, built from the interface down to the database.",
  contributions: [
    "Contributed to end-to-end web application development, working across a real-time chat application and a feature-rich Fitness Tracker.",
    "Contributed to 10+ Fitness Tracker features, including workout tracking, fitness progress monitoring, and diet and meal recommendations.",
    "Worked on frontend–backend integration, authentication workflows, database operations, and REST API integration.",
    "Used Convex and related web technologies to support application functionality.",
  ],
  technologies: ["Convex", "Authentication", "REST APIs", "Database Operations"],
} as const;

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  timeline: string;
  description: string;
  overview: string;
  technologies: string[];
  features: string[];
  githubUrl: string | null;
  liveUrl: string | null;
};

export const projects: Project[] = [
  {
    slug: "medai",
    index: "01",
    title: "MedAI",
    subtitle: "AI-Powered Healthcare Assistant",
    category: "HealthTech",
    timeline: "Oct 2026 — Nov 2026",
    description:
      "A multimodal healthcare assistant that brings conversational consultations, structured symptom analysis, and medical image interpretation into one real-time interface.",
    overview:
      "MedAI combines large language models with multimodal inputs for conversational consultations, structured symptom analysis, and medical image interpretation. Responses stream in real time, while RAG workflows ground answers in ingested medical documents and clinical guidelines. Safety layers sit around the model to catch dangerous symptoms and medication risks.",
    technologies: [
      "TypeScript",
      "React 19",
      "Express 5",
      "Groq API",
      "PostgreSQL",
      "Drizzle ORM",
      "Clerk",
      "Server-Sent Events",
    ],
    features: [
      "Multimodal AI healthcare assistant.",
      "Conversational consultations and structured symptom analysis.",
      "Medical image interpretation.",
      "Real-time streaming AI responses.",
      "RAG workflows for medical documents and clinical guideline retrieval.",
      "AI safety workflows for dangerous-symptom detection and medication safety.",
    ],
    githubUrl: "https://github.com/Vinayakk777/MedAI",
    // Add a live demo URL here when one is published.
    liveUrl: null,
  },
  {
    slug: "winku",
    index: "02",
    title: "Winku",
    subtitle: "Real-Time Team Chat Platform",
    category: "Communication",
    timeline: "Feb 2026 — May 2026",
    description:
      "A real-time team chat platform with rooms, direct messages, presence, typing indicators, and membership-based access controls.",
    overview:
      "Winku is a real-time team messaging application built on Convex's reactive data layer. It supports chat rooms, direct messaging, friend requests, online presence, typing indicators, unread counts, and read receipts — with membership-based access controls behind Clerk authentication.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Convex",
      "Clerk",
      "Tailwind CSS",
      "Framer Motion",
    ],
    features: [
      "Real-time team messaging.",
      "Chat rooms and direct messaging.",
      "Authentication and friend-request workflows.",
      "Online presence and typing indicators.",
      "Unread message notifications and read receipts.",
      "Membership-based access controls.",
    ],
    githubUrl: "https://github.com/Vinayakk777/WINKU-Main",
    // Add a live demo URL here when one is published.
    liveUrl: null,
  },
  {
    slug: "phishguard",
    index: "03",
    title: "PhishGuard",
    subtitle: "Machine Learning-Based Phishing Detection System",
    category: "Cybersecurity",
    timeline: "Sep 2025 — Feb 2026",
    description:
      "A phishing detection system built on 30 engineered URL, domain, and webpage features, evaluated across 10 machine learning classifiers.",
    overview:
      "PhishGuard classifies phishing websites from URL, domain, and page-level signals. I engineered 30 features using regular expressions, URL parsing, HTML analysis, and WHOIS metadata, then evaluated 10 classifiers on an 11,054-record labeled dataset. The selected Gradient Boosting model runs inside a Flask application with scan history, confidence scores, and feature-level indicators.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Flask",
      "BeautifulSoup",
      "SQLite",
    ],
    features: [
      "Engineered 30 URL, domain, and webpage features.",
      "Evaluated 10 machine learning classifiers.",
      "Worked with an 11,054-record labeled dataset.",
      "Selected Gradient Boosting for phishing classification.",
      "Flask-based prediction application with scan history, confidence scores, and feature-level indicators.",
    ],
    githubUrl: "https://github.com/Vinayakk777/PhishGuard_URL_Based",
    // Add a live demo URL here when one is published.
    liveUrl: null,
  },
];

export const certifications = [
  {
    name: "AI Engineer Career Path",
    issuer: "Codecademy",
    url: "https://www.codecademy.com/profiles/UVInayakaPrabhu/certificates/d71aa6cd51ca461b9d84ec55441e34bf",
  },
  {
    name: "Generative AI with LLMs",
    issuer: "DeepLearning.AI",
    url: "https://coursera.org/share/4c5e132a0f1536b67580d24329edd558",
  },
  {
    name: "Web Development",
    issuer: "Internshala",
    url: "https://trainings.internshala.com/view_certificate/ekvt0l2dpd4/gxr24qf1fjn/",
  },
] as const;

export const education = {
  institution: "K S Institute of Technology",
  location: "Bengaluru, Karnataka",
  degree: "Bachelor of Engineering",
  field: "Computer Science and Design",
  period: "Nov 2022 — Oct 2026",
  cgpa: "7.8",
} as const;
