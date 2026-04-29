export type NavSection = {
  id: string;
  label: string;
};

export type Project = {
  title: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  summary: string;
};

export type SkillCategory = {
  title: string;
  skills: string[];
};
