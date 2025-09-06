import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      firebaseUid, 
      email, 
      fullName, 
      phone, 
      role, 
      address, 
      aadhaarNumber, 
      slug, 
      department 
    } = body;

    // Validate required fields
    if (!firebaseUid || !email || !fullName) {
      return NextResponse.json({ 
        error: 'Missing required fields: firebaseUid, email, fullName' 
      }, { status: 400 });
    }

    // Generate slug if not provided
    const userSlug = slug || email.split('@')[0] + '_' + Date.now();

    let user;

    if (role === 'admin') {
      // Create admin user
      user = await prisma.admin.create({
        data: {
          firebaseUid,
          email,
          name: fullName,
          phone: phone || null,
          slug: userSlug,
          role: 'MODERATOR', // Default admin role
          department: department || null,
          verified: false,
        },
      });
    } else {
      // Create citizen user
      user = await prisma.citizen.create({
        data: {
          firebaseUid,
          email,
          name: fullName,
          phone: phone || null,
          slug: userSlug,
          address: address || null,
          aadhaarNumber: aadhaarNumber || null,
          reputation: 0,
        },
      });
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: role,
        slug: user.slug,
      },
    });

  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle Prisma unique constraint errors
    if (error.code === 'P2002') {
      const target = error.meta?.target;
      if (target?.includes('email')) {
        return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
      }
      if (target?.includes('slug')) {
        return NextResponse.json({ error: 'Username already taken' }, { status: 400 });
      }
      if (target?.includes('phone')) {
        return NextResponse.json({ error: 'Phone number already registered' }, { status: 400 });
      }
      if (target?.includes('firebaseUid')) {
        return NextResponse.json({ error: 'User already registered' }, { status: 400 });
      }
    }

    return NextResponse.json({ 
      error: 'Registration failed. Please try again.' 
    }, { status: 500 });
  }
}
