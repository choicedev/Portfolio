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

export interface ArchLayer {
  name: string;
  tech: string;
  file: string;
  role: string;
  code: string;
}

export interface GitCommit {
  hash: string;
  /** main/root = commit na main · merge = branch entra na main · commit/branch = commits na branch (branch = o primeiro) */
  kind: 'main' | 'root' | 'merge' | 'commit' | 'branch';
  message: string;
  date: string;
  refs?: string[];
  experience?: number;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}
