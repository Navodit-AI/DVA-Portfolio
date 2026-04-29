import { Experience, NavSection, Project, SkillCategory } from "@/types";

export const navSections: NavSection[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const skillBadges = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Python",
  "AI Integrations",
  "System Design",
];

export const projects: Project[] = [
  {
    title: "CollabVerse",
    description: "A real-time collaboration platform for teams to brainstorm and ship ideas faster.",
    techStack: ["Next.js", "TypeScript", "Prisma", "Socket.IO"],
    liveUrl: "https://example.com/collabverse",
    githubUrl: "https://github.com/example/collabverse",
    image: "/projects/project-1.svg",
  },
  {
    title: "FitTopia",
    description: "A modern fitness product suite focused on personalized plans and smart analytics.",
    techStack: ["React", "Node.js", "MongoDB", "Tailwind"],
    liveUrl: "https://example.com/fittopia",
    githubUrl: "https://github.com/example/fittopia",
    image: "/projects/project-2.svg",
  },
  {
    title: "AI Resume Coach",
    description: "An AI assistant that scores resumes and suggests concrete improvements in seconds.",
    techStack: ["Next.js", "OpenAI API", "Vercel", "TypeScript"],
    liveUrl: "https://example.com/ai-resume-coach",
    githubUrl: "https://github.com/example/ai-resume-coach",
    image: "/projects/project-3.svg",
  },
];

export const experiences: Experience[] = [
  {
    role: "Frontend Lead",
    org: "Campus Tech Community",
    period: "2025 - Present",
    summary: "Led a 10-member team, shipped 4 production projects, and mentored junior developers.",
  },
  {
    role: "Public Speaker",
    org: "Dev & AI Meetups",
    period: "2024 - Present",
    summary: "Delivered talks on modern web development, AI tooling, and effective team collaboration.",
  },
  {
    role: "Project Coordinator",
    org: "Hackathon Organizing Team",
    period: "2023 - 2024",
    summary: "Managed cross-functional teams, handled stakeholders, and streamlined event execution.",
  },
];

export const categorizedSkills: SkillCategory[] = [
  {
    title: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Prisma", "PostgreSQL", "REST APIs"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub Actions", "Docker", "Vercel", "Postman"],
  },
  {
    title: "AI",
    skills: ["Prompt Engineering", "RAG", "OpenAI API", "Vector Databases", "LangChain"],
  },
];
