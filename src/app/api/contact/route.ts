import { NextRequest, NextResponse } from 'next/server';
import { saveContactSubmission } from '@/lib/store-data';
import { requireAdmin } from '@/lib/auth';
import { createServiceRoleSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
  if (!db) return NextResponse.json({ submissions: [] });

  const { data, error } = await db
    .from('contact_submissions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ submissions: data || [] });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const fullName = String(body.full_name || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();

    if (!fullName || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Please complete all required fields.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Message must be at least 10 characters long.' },
        { status: 400 }
      );
    }

    const result = await saveContactSubmission({
      full_name: fullName,
      email,
      phone,
      subject,
      message,
    });

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        persistedToDb: result.persistedToDb,
        message: 'Thank you for reaching out! Our team has received your inquiry and will reply shortly.',
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to submit contact form' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id, is_read } = await request.json();
    const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
    if (!db) return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });

    const { error } = await db
      .from('contact_submissions')
      .update({ is_read: Boolean(is_read) })
      .eq('id', id);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ updated: true });
  } catch {
    return NextResponse.json({ error: 'Failed to update contact status' }, { status: 500 });
  }
}
