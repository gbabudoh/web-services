import mongoose, { Schema, model, models } from 'mongoose';

export interface IAnalytics {
  _id: string;
  googleAnalytics: {
    enabled: boolean;
    measurementId?: string;
  };
  matomo: {
    enabled: boolean;
    siteId?: string;
    matomoUrl?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const AnalyticsSchema = new Schema<IAnalytics>(
  {
    googleAnalytics: {
      enabled: {
        type: Boolean,
        default: false,
      },
      measurementId: {
        type: String,
        trim: true,
      },
    },
    matomo: {
      enabled: {
        type: Boolean,
        default: false,
      },
      siteId: {
        type: String,
        trim: true,
      },
      matomoUrl: {
        type: String,
        trim: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

const Analytics = models.Analytics || model<IAnalytics>('Analytics', AnalyticsSchema);

export default Analytics;
