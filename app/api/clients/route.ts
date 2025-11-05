// File: app/api/clients/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Client from '@/models/Client';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

// GET all clients (admin only)
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const clients = await Client.find({}).sort({ createdAt: -1 });

    return NextResponse.json({ clients }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch clients' },
      { status: 500 }
    );
  }
}

// POST create new client (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      businessName,
      contactPerson,
      email,
      phone,
      website,
      initialFee,
      monthlyFee,
      hasCRM,
      crmFee,
      projectDetails,
    } = body;

    await dbConnect();

    // Check if client already exists
    const existingClient = await Client.findOne({ email });
    if (existingClient) {
      return NextResponse.json(
        { error: 'Client with this email already exists' },
        { status: 400 }
      );
    }

    // Create client
    const client = await Client.create({
      businessName,
      contactPerson,
      email,
      phone,
      website,
      initialFee: initialFee || 300,
      monthlyFee: monthlyFee || 35,
      hasCRM: hasCRM || false,
      crmFee,
      projectDetails,
      status: 'pending',
    });

    // Create user account for client
    const tempPassword = Math.random().toString(36).slice(-8);
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    await User.create({
      email: client.email,
      password: hashedPassword,
      name: contactPerson,
      role: 'client',
      clientId: client._id,
    });

    return NextResponse.json(
      {
        client,
        tempPassword,
        message: 'Client created successfully',
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create client' },
      { status: 500 }
    );
  }
}