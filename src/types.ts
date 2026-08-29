export type Lang = "fr" | "ar";

export interface WorkExp {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  year: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1–5
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link: string;
  technologies: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link: string;
}

export interface LangEntry {
  id: string;
  lang: string;
  level: string;
}

export interface CVData {
  photo: string;
  name: string;
  title: string;           // Titre / Accroche
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  drivingLicense: string;  // Permis de conduire
  availability: string;    // Disponibilité
  summary: string;         // Objectif professionnel
  experience: WorkExp[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  languages: LangEntry[];
  interests: string[];
}

export const EMPTY_CV: CVData = {
  photo: "",
  name: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  linkedin: "",
  drivingLicense: "",
  availability: "",
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  interests: [],
};

export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}