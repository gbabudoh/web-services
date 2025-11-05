// File: app/api/tickets/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Ticket from '@/models/Ticket';

// GET single ticket
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    console.log('API: Fetching ticket with ID:', id);

    await dbConnect();

    const ticket = await Ticket.findById(id).populate(
      'clientId',
      'businessName email'
    );

    console.log('API: Ticket found:', ticket ? 'Yes' : 'No');

    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }

    // Clients can only view their own tickets
    if (
      session.user.role === 'client' &&
      ticket.clientId._id.toString() !== session.user.clientId
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    return NextResponse.json({ ticket }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch ticket' },
      { status: 500 }
    );
  }
}

// PUT update ticket (status or add response)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { status, response } = body;

    await dbConnect();

    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }

    // Update status (admin only)
    if (status && session.user.role === 'admin') {
      ticket.status = status;
    }

    // Add response
    if (response) {
      ticket.responses = ticket.responses || [];
      ticket.responses.push({
        message: response,
        author: session.user.role === 'admin' ? 'admin' : 'client',
        createdAt: new Date(),
      });
    }

    await ticket.save();

    return NextResponse.json(
      { ticket, message: 'Ticket updated successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to update ticket' },
      { status: 500 }
    );
  }
}