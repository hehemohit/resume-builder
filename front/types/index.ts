// User Types
export interface User {
  id: string;
  name: string;
  email: string;
}

// Auth Types
export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

// Resume Types
export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  gpa?: string;
  description?: string;
}

export interface Experience {
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string[];
}

export interface Skill {
  name: string;
  category: 'technical' | 'soft' | 'language' | 'other';
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface Project {
  name: string;
  description: string;
  technologies?: string[];
  url?: string;
  githubUrl?: string;
  startDate?: string;
  endDate?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface Award {
  title: string;
  issuer: string;
  date: string;
  description?: string;
}

export interface Language {
  name: string;
  proficiency: 'native' | 'fluent' | 'conversational' | 'basic';
}

export interface CustomSection {
  title: string;
  items: string[];
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  photo?: string;
}

export interface ResumeSettings {
  colors: {
    primary: string;
    secondary: string;
    text: string;
    background: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  spacing: {
    section: number;
    item: number;
  };
}

export interface Resume {
  _id: string;
  userId: string;
  title: string;
  companyTag?: string;
  templateId: string;
  personalInfo: PersonalInfo;
  sections: {
    education: Education[];
    experience: Experience[];
    skills: Skill[];
    projects: Project[];
    certifications: Certification[];
    awards: Award[];
    languages: Language[];
    custom: CustomSection[];
  };
  sectionOrder: string[];
  settings: ResumeSettings;
  isDraft: boolean;
  createdAt: string;
  updatedAt: string;
}

// Template Types
export interface Template {
  _id: string;
  name: string;
  description: string;
  previewImage: string;
  category: 'modern' | 'classic' | 'creative' | 'minimal';
  isPremium: boolean;
  config: {
    layout: 'single-column' | 'two-column';
    sections: string[];
    colors: string[];
    fonts: string[];
  };
}

// Company Types
export interface CompanyProfile {
  _id: string;
  userId: string;
  companyName: string;
  jobTitle: string;
  jobDescription?: string;
  keywords: string[];
  resumeId?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

