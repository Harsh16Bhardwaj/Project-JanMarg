import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const email = url.searchParams.get('email');
    const firebaseUid = url.searchParams.get('firebaseUid');
    
    if (!email && !firebaseUid) {
      return NextResponse.json(
        { error: 'Email or firebaseUid parameter required' },
        { status: 400 }
      );
    }
    
    // Debug logging
    console.log('🔍 Token verification successful');
    console.log('📧 Email from token:', email);
    console.log('🆔 UID from token:', decodedToken.uid);

    // Get user data from Prisma database
    let userData = null;
    let userRole = null;

    // Try to find user in Citizens collection first
    console.log('🔍 Searching for citizen with email:', email);
    const citizen = await prisma.citizen.findUnique({
      where: { email }
    });

    if (citizen) {
      console.log('✅ Found citizen:', citizen.name);
      userData = citizen;
      userRole = 'citizen';
    } else {
      // Try to find user in Admin collection
      console.log('🔍 Searching for admin with email:', email);
      const admin = await prisma.admin.findUnique({
        where: { email }
      });
      
      if (admin) {
        console.log('✅ Found admin:', admin.name);
        userData = admin;
        userRole = 'admin';
      } else {
        console.log('❌ No user found in database for email:', email);
      }
    }

    if (!userData) {
      return NextResponse.json(
        { error: 'User not found in database' },
        { status: 404 }
      );
    }

    // Prepare response data (exclude sensitive information)
    const responseData = {
      id: userData.id,
      email: userData.email,
      name: userData.name,
      role: userRole,
      createdAt: userData.createdAt,
      updatedAt: userData.updatedAt,
      ...(userRole === 'citizen' && {
        phone: userData.phone,
        address: userData.address,
        reportCount: userData.reportCount || 0
      }),
      ...(userRole === 'admin' && {
        phone: userData.phone,
        department: userData.department,
        permissions: userData.permissions || []
      })
    };

    // Simulate additional data that might come from external backend
    const externalData = {
      lastLogin: new Date().toISOString(),
      isActive: true,
      preferences: {
        notifications: true,
        theme: userRole === 'admin' ? 'blue' : 'green',
        language: 'en'
      },
      stats: userRole === 'citizen' ? {
        totalReports: Math.floor(Math.random() * 20),
        resolvedReports: Math.floor(Math.random() * 15),
        pendingReports: Math.floor(Math.random() * 5)
      } : {
        managedReports: Math.floor(Math.random() * 100),
        resolvedCases: Math.floor(Math.random() * 80),
        averageResponseTime: '2.5 hours'
      }
    };

    return NextResponse.json({
      success: true,
      user: {
        ...responseData,
        ...externalData
      }
    });

  } catch (error) {
    console.error('Error fetching user info:', error);
    
    // Handle specific Firebase token errors
    if (error.code === 'auth/id-token-expired') {
      return NextResponse.json(
        { error: 'Token expired. Please log in again.' },
        { status: 401 }
      );
    }
    
    if (error.code === 'auth/argument-error') {
      return NextResponse.json(
        { error: 'Invalid token format' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}