import mongoose, { Document, Schema } from 'mongoose';

export interface IEducation {
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  gpa?: string;
  description?: string;
}

export interface IExperience {
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string[];
}

export interface ISkill {
  name: string;
  category: 'technical' | 'soft' | 'language' | 'other';
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface IProject {
  name: string;
  description: string;
  technologies?: string[];
  url?: string;
  githubUrl?: string;
  startDate?: string;
  endDate?: string;
}

export interface ICertification {
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface IAward {
  title: string;
  issuer: string;
  date: string;
  description?: string;
}

export interface ILanguage {
  name: string;
  proficiency: 'native' | 'fluent' | 'conversational' | 'basic';
}

export interface ICustomSection {
  title: string;
  items: string[];
}

export interface IPersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  photo?: string;
}

export interface IResumeSettings {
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

export interface IResume extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  companyTag?: string;
  templateId: string;
  personalInfo: IPersonalInfo;
  sections: {
    education: IEducation[];
    experience: IExperience[];
    skills: ISkill[];
    projects: IProject[];
    certifications: ICertification[];
    awards: IAward[];
    languages: ILanguage[];
    custom: ICustomSection[];
  };
  sectionOrder: string[];
  settings: IResumeSettings;
  isDraft: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const EducationSchema = new Schema({
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  fieldOfStudy: String,
  startDate: { type: String, required: true },
  endDate: String,
  current: { type: Boolean, default: false },
  gpa: String,
  description: String,
});

const ExperienceSchema = new Schema({
  company: { type: String, required: true },
  position: { type: String, required: true },
  location: String,
  startDate: { type: String, required: true },
  endDate: String,
  current: { type: Boolean, default: false },
  description: [String],
});

const SkillSchema = new Schema({
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ['technical', 'soft', 'language', 'other'],
    default: 'other',
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced', 'expert'],
  },
});

const ProjectSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [String],
  url: String,
  githubUrl: String,
  startDate: String,
  endDate: String,
});

const CertificationSchema = new Schema({
  name: { type: String, required: true },
  issuer: { type: String, required: true },
  issueDate: { type: String, required: true },
  expiryDate: String,
  credentialId: String,
  url: String,
});

const AwardSchema = new Schema({
  title: { type: String, required: true },
  issuer: { type: String, required: true },
  date: { type: String, required: true },
  description: String,
});

const LanguageSchema = new Schema({
  name: { type: String, required: true },
  proficiency: {
    type: String,
    enum: ['native', 'fluent', 'conversational', 'basic'],
    required: true,
  },
});

const CustomSectionSchema = new Schema({
  title: { type: String, required: true },
  items: [String],
});

const PersonalInfoSchema = new Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: String,
  linkedin: String,
  github: String,
  website: String,
  photo: String,
});

const SettingsSchema = new Schema({
  colors: {
    primary: { type: String, default: '#000000' },
    secondary: { type: String, default: '#666666' },
    text: { type: String, default: '#000000' },
    background: { type: String, default: '#ffffff' },
  },
  fonts: {
    heading: { type: String, default: 'Arial' },
    body: { type: String, default: 'Arial' },
  },
  spacing: {
    section: { type: Number, default: 20 },
    item: { type: Number, default: 10 },
  },
});

const ResumeSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a resume title'],
      trim: true,
    },
    companyTag: {
      type: String,
      trim: true,
    },
    templateId: {
      type: String,
      required: true,
      default: 'template-1',
    },
    personalInfo: {
      type: PersonalInfoSchema,
      required: true,
    },
    sections: {
      education: [EducationSchema],
      experience: [ExperienceSchema],
      skills: [SkillSchema],
      projects: [ProjectSchema],
      certifications: [CertificationSchema],
      awards: [AwardSchema],
      languages: [LanguageSchema],
      custom: [CustomSectionSchema],
    },
    sectionOrder: {
      type: [String],
      default: ['experience', 'education', 'skills', 'projects'],
    },
    settings: {
      type: SettingsSchema,
      default: {},
    },
    isDraft: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
ResumeSchema.index({ userId: 1, createdAt: -1 });
ResumeSchema.index({ userId: 1, companyTag: 1 });

const Resume = mongoose.model<IResume>('Resume', ResumeSchema);

export default Resume;

