import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const email = url.searchParams.get('email');
    const firebaseUid = url.searchParams.get('firebaseUid');
    
    if (!email && !firebaseUid) {
      return NextResponse.json({ error: 'Email or firebaseUid parameter required' }, { status: 400 });
    }

    // Try to find user in Admin table first
    let user = await prisma.admin.findFirst({
      where: { 
        OR: [
          { email: email },
          { firebaseUid: firebaseUid }
        ]
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        lastLogin: true,
        createdAt: true,
      },
    });

    if (user) {
      // Update last login
      await prisma.admin.update({
        where: { id: user.id },
        data: { lastLogin: new Date() },
      });

      return NextResponse.json({
        ...user,
        role: 'admin',
        adminRole: user.role,
      });
    }

    // Try to find user in Citizen table
    user = await prisma.citizen.findFirst({
      where: { 
        OR: [
          { email: email },
          { firebaseUid: firebaseUid }
        ]
      },
      select: {
        id: true,
        name: true,
        slug: true,
        email: true,
        address: true,
        phone: true,
        reputation: true,
        aadhaarNumber: true,
        verifiedAadhaar: true,
        wardId: true,
        ward: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        createdAt: true,
      },
    });

    if (user) {
      return NextResponse.json({
        ...user,
        role: 'citizen',
      });
    }

    // User not found in database
    return NextResponse.json({ 
      error: 'User profile not found' 
    }, { status: 404 });

  } catch (error) {
    console.error('Profile fetch error:', error);
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 });
  }
}
