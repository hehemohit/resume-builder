import mongoose, { Document, Schema } from 'mongoose';

export interface ITemplate extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const TemplateSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    },
    previewImage: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['modern', 'classic', 'creative', 'minimal'],
      default: 'modern',
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
    config: {
      layout: {
        type: String,
        enum: ['single-column', 'two-column'],
        default: 'single-column',
      },
      sections: [String],
      colors: [String],
      fonts: [String],
    },
  },
  {
    timestamps: true,
  }
);

const Template = mongoose.model<ITemplate>('Template', TemplateSchema);

export default Template;

