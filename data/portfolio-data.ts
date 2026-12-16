import portfolioJson from "./portfolio.json";

export interface ProfileData {
  fullName: string;
  preferredName: string;
  role: string;
  location: string;
  timezone: string;
  statusText: string;
  bio: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  devto: string;
  website: string;
  resumePdf: string;
}

export interface MetricItem {
  value: string;
  label: string;
  subtext: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  architectureHighlights: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface SkillPill {
  name: string;
  highlight?: boolean;
}

export interface SkillGroup {
  label: string;
  skills: SkillPill[];
}

export interface SkillsData {
  applicationStack: SkillGroup[];
  infrastructureStack: SkillGroup[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  responsibilities: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa?: string;
  details?: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface PortfolioData {
  profile: ProfileData;
  metrics: MetricItem[];
  projects: ProjectItem[];
  skills: SkillsData;
  experience: ExperienceItem[];
  education: EducationItem[];
  leadership: LeadershipItem[];
}

export const PORTFOLIO_DATA: PortfolioData = portfolioJson as PortfolioData;
