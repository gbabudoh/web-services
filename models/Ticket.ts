// File: models/Ticket.ts
import mongoose, { Schema, model, models } from 'mongoose';

export interface ITicket {
  _id: string;
  clientId: string;
  subject: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  responses?: {
    message: string;
    author: 'admin' | 'client';
    createdAt: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const TicketSchema = new Schema<ITicket>(
  {
    clientId: {
      type: Schema.Types.ObjectId as any,
      ref: 'Client',
      required: true,
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'resolved', 'closed'],
      default: 'open',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    responses: [
      {
        message: String,
        author: {
          type: String,
          enum: ['admin', 'client'],
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Ticket = models.Ticket || model<ITicket>('Ticket', TicketSchema);

export default Ticket;