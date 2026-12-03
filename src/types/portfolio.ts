export type ProjectCategory = "All" | "Cloud & Web" | "Systems" | "Automation";

export interface Project {
  title: string;
  meta: string;
  description: string;
  tags: string[];
  category: Exclude<ProjectCategory, "All">;
  image?: string;
  imageAlt?: string;
  highlights?: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  location?: string;
  detail: string;
}

export interface SkillGroup {
  number: string;
  title: string;
  skills: string[];
}

export interface FactItem {
  label: string;
  value: string;
}

export interface NavItem {
  label: string;
  href: string;
}
