'use client';

import { useState } from 'react';
import { Database } from 'lucide-react';
import toast from 'react-hot-toast';

export function SeedDatabaseButton({ enabled }: { enabled: boolean }) {
  const [seeding, setSeeding] = useState(false);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const res = await fetch('/api/admin/seed', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not seed database');
        return;
      }
      toast.success(
        `Seeded ${data.counts.categories} categories, ${data.counts.products} products & ${data.counts.blogPosts} articles`
      );
    } catch {
      toast.error('Network error while seeding database');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleSeed}
      disabled={!enabled || seeding}
      className="btn-primary gap-2 text-xs py-2.5 px-5 disabled:opacity-50"
    >
      <Database size={14} />
      {seeding ? 'Seeding Catalog...' : 'Seed Catalog to Supabase'}
    </button>
  );
}
