import mongoose, { Schema, model, models } from 'mongoose';

export interface IPortfolio {
  _id: string;
  title: string;
  clientName: string;
  slug: string;
  description: string;
  caseStudy: string;
  achievements: string[];
  category: 'web-development' | 'crm' | 'ecommerce' | 'maintenance' | 'other';
  technologies: string[];
  imageUrl?: string;
  projectUrl?: string;
  featured: boolean;
  completedDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const PortfolioSchema = new Schema<IPortfolio>(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    caseStudy: {
      type: String,
      required: [true, 'Case study is required'],
    },
    achievements: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      enum: ['web-development', 'crm', 'ecommerce', 'maintenance', 'other'],
      required: true,
    },
    technologies: {
      type: [String],
      default: [],
    },
    imageUrl: {
      type: String,
    },
    projectUrl: {
      type: String,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    completedDate: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Create index for slug
PortfolioSchema.index({ slug: 1 });

const Portfolio = models.Portfolio || model<IPortfolio>('Portfolio', PortfolioSchema);

export default Portfolio;
