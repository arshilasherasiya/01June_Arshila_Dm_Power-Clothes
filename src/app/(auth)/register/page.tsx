'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { createBrowserSupabaseClient, isSupabaseBrowserConfigured } from '@/lib/supabase/client';
import { BrandLogo } from '@/components/ui/BrandLogo';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const supabaseConfigured = isSupabaseBrowserConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (!supabaseConfigured) {
      setError(
        'Supabase Authentication is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.'
      );
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: fullName.trim() },
        },
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      toast.success('Account created! Please check your email if verification is enabled.');
      router.push('/account');
      router.refresh();
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-beige flex flex-col justify-center items-center px-4 py-12">
      <div className="mb-8">
        <BrandLogo size="lg" />
      </div>

      <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-xl shadow-soft">
        <h1 className="font-heading text-2xl md:text-3xl text-charcoal mb-2 text-center">
          Join POWER
        </h1>
        <p className="text-sm text-primary-500 text-center mb-6">
          Create your account to save favourites, track orders, and write reviews.
        </p>

        {!supabaseConfigured && (
          <div className="mb-5 bg-beige-100 border border-beige-300 text-charcoal px-4 py-3 rounded-lg text-xs">
            <strong>Setup Required:</strong> Add Supabase environment variables in{' '}
            <code>.env.local</code> to enable customer sign-ups.
          </div>
        )}

        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-xs flex items-start gap-2">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-400" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="input-field pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-field pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-400" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="input-field pl-10"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center gap-2 py-3.5 disabled:opacity-60"
          >
            {loading ? 'Creating Account...' : 'Create Account'} <ArrowRight size={15} />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-beige-200 text-center text-sm text-primary-500">
          Already have an account?{' '}
          <Link href="/login" className="text-rose font-medium hover:underline">
            Sign In
          </Link>
        </div>

        <div className="mt-4 text-center">
          <Link href="/" className="text-xs text-primary-400 hover:text-charcoal">
            &larr; Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
