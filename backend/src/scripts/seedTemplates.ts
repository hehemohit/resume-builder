import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Template from '../models/Template';
import connectDB from '../config/database';

dotenv.config();

const templates = [
  {
    name: 'Modern Professional',
    description: 'A clean, modern template perfect for tech professionals',
    previewImage: '/templates/modern-professional.png',
    category: 'modern',
    isPremium: false,
    config: {
      layout: 'single-column',
      sections: ['experience', 'education', 'skills', 'projects'],
      colors: ['#000000', '#333333', '#0066cc', '#ffffff'],
      fonts: ['Arial', 'Helvetica'],
    },
  },
  {
    name: 'Classic Elegant',
    description: 'A traditional, elegant template suitable for all industries',
    previewImage: '/templates/classic-elegant.png',
    category: 'classic',
    isPremium: false,
    config: {
      layout: 'single-column',
      sections: ['experience', 'education', 'skills', 'certifications'],
      colors: ['#1a1a1a', '#4a4a4a', '#8b7355', '#ffffff'],
      fonts: ['Times New Roman', 'Georgia'],
    },
  },
  {
    name: 'Creative Designer',
    description: 'A bold, creative template for designers and artists',
    previewImage: '/templates/creative-designer.png',
    category: 'creative',
    isPremium: false,
    config: {
      layout: 'two-column',
      sections: ['experience', 'education', 'skills', 'projects', 'awards'],
      colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffffff'],
      fonts: ['Montserrat', 'Open Sans'],
    },
  },
  {
    name: 'Minimal Clean',
    description: 'A minimal, clean template focusing on content',
    previewImage: '/templates/minimal-clean.png',
    category: 'minimal',
    isPremium: false,
    config: {
      layout: 'single-column',
      sections: ['experience', 'education', 'skills'],
      colors: ['#2c3e50', '#34495e', '#7f8c8d', '#ecf0f1'],
      fonts: ['Roboto', 'Lato'],
    },
  },
];

const seedTemplates = async () => {
  try {
    await connectDB();

    // Clear existing templates
    await Template.deleteMany({});
    console.log('Cleared existing templates');

    // Insert new templates
    await Template.insertMany(templates);
    console.log('Templates seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding templates:', error);
    process.exit(1);
  }
};

seedTemplates();

