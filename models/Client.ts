// File: models/Client.ts
import mongoose, { Schema, model, models } from 'mongoose';

export interface IClient {
  _id: string;
  businessName: string;
  contactPerson: string;
  email: string;
  phone?: string;
  website?: string;
  status: 'active' | 'pending' | 'suspended' | 'cancelled';
  subscriptionStatus: 'active' | 'past_due' | 'cancelled' | 'trialing';
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  initialFee: number;
  monthlyFee: number;
  paidInitialFee: boolean;
  hasCRM: boolean;
  crmFee?: number;
  projectDetails?: {
    domain?: string;
    pages?: number;
    features?: string[];
    launchDate?: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

const ClientSchema = new Schema<IClient>(
  {
    businessName: {
      type: String,
      required: [true, 'Business name is required'],
    },
    contactPerson: {
      type: String,
      required: [true, 'Contact person is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: String,
    website: String,
    status: {
      type: String,
      enum: ['active', 'pending', 'suspended', 'cancelled'],
      default: 'pending',
    },
    subscriptionStatus: {
      type: String,
      enum: ['active', 'past_due', 'cancelled', 'trialing'],
      default: 'trialing',
    },
    stripeCustomerId: String,
    stripeSubscriptionId: String,
    initialFee: {
      type: Number,
      default: 300,
    },
    monthlyFee: {
      type: Number,
      default: 35,
    },
    paidInitialFee: {
      type: Boolean,
      default: false,
    },
    hasCRM: {
      type: Boolean,
      default: false,
    },
    crmFee: Number,
    projectDetails: {
      domain: String,
      pages: Number,
      features: [String],
      launchDate: Date,
    },
  },
  {
    timestamps: true,
  }
);

const Client = models.Client || model<IClient>('Client', ClientSchema);

export default Client;