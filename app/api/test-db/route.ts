import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Client from '@/models/Client';
import User from '@/models/User';

export async function GET() {
  try {
    await connectDB();
    
    const clientCount = await Client.countDocuments();
    const userCount = await User.countDocuments();
    
    return NextResponse.json({
      success: true,
      message: 'Database connected successfully',
      stats: {
        clients: clientCount,
        users: userCount
      }
    });
  } catch (error: any) {
    return NextResponse.json(
      { 
        success: false, 
        error: error.message,
        details: 'Make sure MongoDB is running on mongodb://localhost:27017'
      },
      { status: 500 }
    );
  }
}
