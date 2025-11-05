// File: app/api/seed-admin/route.ts
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

async function createAdmin() {
  await dbConnect();

  // Check if admin already exists
  const existingAdmin = await User.findOne({ role: 'admin' });
  if (existingAdmin) {
    return NextResponse.json(
      { 
        message: 'Admin already exists',
        email: existingAdmin.email,
      },
      { status: 400 }
    );
  }

  // Create admin user
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const admin = await User.create({
    email: adminEmail,
    password: hashedPassword,
    name: 'Admin',
    role: 'admin',
  });

  return NextResponse.json(
    {
      message: 'Admin user created successfully',
      email: admin.email,
      password: adminPassword,
    },
    { status: 201 }
  );
}

export async function GET() {
  try {
    return await createAdmin();
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create admin' },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    return await createAdmin();
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create admin' },
      { status: 500 }
    );
  }
}