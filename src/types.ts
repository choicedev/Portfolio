export interface Experience {
  title: string;
  company: string;
  link: string;
  period: string;
  duration: string;
  place: string;
  summary: string;
  bullets: string[];
  technologies: string[];
}

export interface Project {
  title: string;
  category: 'Android' | 'Infra';
  description: string;
  techStack: string[];
  link: string;
  featured?: boolean;
  image?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}
