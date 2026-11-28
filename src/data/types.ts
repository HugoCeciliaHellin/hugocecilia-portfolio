export interface Project {
  slug: string;
  name: string;
  context: string; // e.g. "Final Year Project · 2025–2026"
  summary: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  caseStudy?: string; // path without locale, e.g. "projects/asterion-one/"
  featured: boolean;
}

export interface Experience {
  role: string;
  company: string;
  companyNote?: string;
  location: string;
  period: string;
  datetime: { start: string; end: string };
  bullets: string[];
}

export interface Education {
  title: string;
  school: string;
  location: string;
  period: string;
  details: string[];
}

export interface CaseStudy {
  title: string;
  subtitle: string;
  description: string;
  problem: string[];
  layers: { name: string; tech: string; text: string }[];
  decisions: { title: string; text: string }[];
  results: { value: string; label: string }[];
  resultsNote: string;
  stack: string[];
  repo: string;
}

export interface Content {
  about: string[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  skills: {
    languages: string[];
    frameworks: string[];
    tools: string[];
    spoken: string[];
  };
  asterion: CaseStudy;
  padeliox: PadelioxCase;
}

export interface PadelioxCase {
  title: string;
  context: string;
  subtitle: string;
  description: string;
  problem: string[];
  layers: { name: string; tech: string; text: string }[];
  dataModelIntro: string;
  dataModelNote: string;
  useCases: { actor: string; items: string[] }[];
  paymentFlow: string[];
  decisions: { title: string; text: string }[];
  testing: string[];
  results: { value: string; label: string }[];
  lessons: string[];
  stack: string[];
  repo: string;
}