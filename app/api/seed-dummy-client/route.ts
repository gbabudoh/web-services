import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Client from '@/models/Client';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST() {
  try {
    console.log('Connecting to MongoDB...');
    await connectDB();
    console.log('MongoDB connected successfully');

    // Check if dummy client already exists
    console.log('Checking for existing demo client...');
    const existingClient = await Client.findOne({ email: 'demo@client.com' });
    if (existingClient) {
      console.log('Demo client already exists');
      return NextResponse.json({
        success: true,
        message: 'Dummy client already exists',
        credentials: {
          email: 'demo@client.com',
          password: 'demo123'
        },
        client: {
          id: existingClient._id,
          businessName: existingClient.businessName,
          email: existingClient.email
        }
      });
    }

    console.log('Creating new demo client...');

    // Create dummy client
    const client = await Client.create({
      businessName: 'Demo Business Ltd',
      contactPerson: 'John Demo',
      email: 'demo@client.com',
      phone: '+44 20 1234 5678',
      website: 'https://demobusiness.com',
      status: 'active',
      subscriptionStatus: 'active',
      initialFee: 300,
      monthlyFee: 35,
      paidInitialFee: true,
      hasCRM: true,
      crmFee: 50,
      projectDetails: {
        domain: 'demobusiness.com',
        pages: 5,
        features: ['Contact Form', 'Blog', 'SEO Optimization', 'Analytics'],
        launchDate: new Date('2024-01-15')
      }
    });

    console.log('Demo client created:', client._id);

    // Create user account for the client
    console.log('Creating user account...');
    const hashedPassword = await bcrypt.hash('demo123', 10);
    const user = await User.create({
      email: 'demo@client.com',
      password: hashedPassword,
      name: 'John Demo',
      role: 'client',
      clientId: client._id
    });
    console.log('User account created:', user._id);

    return NextResponse.json({
      success: true,
      message: 'Dummy client created successfully',
      credentials: {
        email: 'demo@client.com',
        password: 'demo123'
      },
      client: {
        id: client._id,
        businessName: client.businessName,
        email: client.email
      }
    });
  } catch (error: any) {
    console.error('Error creating dummy client:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message,
        details: 'Make sure MongoDB is running at mongodb://localhost:27017'
      },
      { status: 500 }
    );
  }
}
