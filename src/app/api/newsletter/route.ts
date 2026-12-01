import { NextRequest, NextResponse } from 'next/server';
import { saveNewsletterEmail } from '@/lib/store-data';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    const trimmed = String(email || '').trim().toLowerCase();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    const result = await saveNewsletterEmail(trimmed);
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'Welcome to the POWER Circle! Check your inbox for style inspiration.',
    });
  } catch {
    return NextResponse.json({ error: 'Failed to subscribe.' }, { status: 500 });
  }
}
