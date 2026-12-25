export type TemplateId = 'modern' | 'classic' | 'executive' | 'minimal';
export type FontFamilyId = 'inter' | 'merriweather' | 'jakarta';
export type FontSizeId = 'sm' | 'md' | 'lg';
export type PaperSizeId = 'a4' | 'letter';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  photoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: number; // 1 a 5
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  link: string;
  description: string;
  technologies: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface SectionVisibility {
  photo: boolean;
  summary: boolean;
  experience: boolean;
  education: boolean;
  skills: boolean;
  languages: boolean;
  projects: boolean;
  certifications: boolean;
}

export interface CVDesignConfig {
  template: TemplateId;
  accentColor: string;
  fontFamily: FontFamilyId;
  fontSize: FontSizeId;
  paperSize: PaperSizeId;
}

export interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  languages: LanguageItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  sectionVisibility: SectionVisibility;
}

export interface CVDocument {
  data: CVData;
  design: CVDesignConfig;
  updatedAt: string;
}
