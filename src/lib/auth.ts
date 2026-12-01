import { NextResponse } from 'next/server';
import { createServerSupabaseClient, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { User } from '@/types';

export interface AuthSessionResult {
  user: User | null;
  errorResponse?: NextResponse;
}

export async function getCurrentUser(): Promise<User | null> {
  if (!isSupabaseServerConfigured()) return null;
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user: authUser },
    error,
  } = await supabase.auth.getUser();

  if (error || !authUser) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', authUser.id)
    .single();

  return {
    id: authUser.id,
    email: authUser.email || '',
    full_name: profile?.full_name || authUser.user_metadata?.full_name || '',
    phone: profile?.phone || null,
    role: profile?.role === 'admin' ? 'admin' : 'customer',
    avatar_url: profile?.avatar_url || null,
    created_at: profile?.created_at || authUser.created_at,
  };
}

export async function requireAdmin(): Promise<AuthSessionResult> {
  if (!isSupabaseServerConfigured()) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        {
          error:
            'Supabase authentication is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to access admin endpoints.',
        },
        { status: 503 }
      ),
    };
  }

  const user = await getCurrentUser();
  if (!user) {
    return {
      user: null,
      errorResponse: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }),
    };
  }

  if (user.role !== 'admin') {
    return {
      user: null,
      errorResponse: NextResponse.json(
        { error: 'Forbidden: Admin privileges required.' },
        { status: 403 }
      ),
    };
  }

  return { user };
}
