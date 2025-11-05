// File: app/api/tickets/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Ticket from '@/models/Ticket';

// GET tickets
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    let tickets;

    if (session.user.role === 'admin') {
      // Admin sees all tickets
      tickets = await Ticket.find({})
        .populate('clientId', 'businessName email')
        .sort({ createdAt: -1 });
    } else {
      // Client sees only their tickets
      tickets = await Ticket.find({ clientId: session.user.clientId }).sort({
        createdAt: -1,
      });
    }

    return NextResponse.json({ tickets }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch tickets' },
      { status: 500 }
    );
  }
}

// POST create ticket
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { subject, description, priority } = body;

    if (!subject || !description) {
      return NextResponse.json(
        { error: 'Subject and description are required' },
        { status: 400 }
      );
    }

    await dbConnect();

    const ticket = await Ticket.create({
      clientId: session.user.clientId,
      subject,
      description,
      priority: priority || 'medium',
      status: 'open',
    });

    return NextResponse.json(
      { ticket, message: 'Ticket created successfully' },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create ticket' },
      { status: 500 }
    );
  }
}