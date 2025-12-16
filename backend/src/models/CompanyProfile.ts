import mongoose, { Document, Schema } from 'mongoose';

export interface ICompanyProfile extends Document {
  userId: mongoose.Types.ObjectId;
  companyName: string;
  jobTitle: string;
  jobDescription?: string;
  keywords: string[];
  resumeId?: mongoose.Types.ObjectId;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CompanyProfileSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    companyName: {
      type: String,
      required: [true, 'Please provide a company name'],
      trim: true,
    },
    jobTitle: {
      type: String,
      required: [true, 'Please provide a job title'],
      trim: true,
    },
    jobDescription: {
      type: String,
    },
    keywords: {
      type: [String],
      default: [],
    },
    resumeId: {
      type: Schema.Types.ObjectId,
      ref: 'Resume',
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
CompanyProfileSchema.index({ userId: 1, createdAt: -1 });

const CompanyProfile = mongoose.model<ICompanyProfile>(
  'CompanyProfile',
  CompanyProfileSchema
);

export default CompanyProfile;

