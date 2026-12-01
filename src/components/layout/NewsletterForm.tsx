'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not subscribe. Please try again.');
        return;
      }
      toast.success(data.message || 'Welcome to the POWER Circle!');
      setEmail('');
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email address"
        className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm rounded-sm focus:outline-none focus:border-rose"
        required
      />
      <button
        type="submit"
        disabled={submitting}
        className="px-6 py-3 bg-rose hover:bg-rose-600 disabled:opacity-60 text-white text-sm font-medium tracking-widest uppercase transition-colors rounded-sm"
      >
        {submitting ? 'Joining...' : 'Subscribe'}
      </button>
    </form>
  );
}
