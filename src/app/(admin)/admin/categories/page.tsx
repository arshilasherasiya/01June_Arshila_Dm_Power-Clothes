'use client';

import { useEffect, useState } from 'react';
import { Category } from '@/types';
import toast from 'react-hot-toast';
import { Plus } from 'lucide-react';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const loadCategories = async () => {
    const res = await fetch('/api/categories');
    const data = await res.json();
    setCategories(data.categories || []);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          description,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to add category');
        return;
      }
      toast.success('Category added');
      setName('');
      setSlug('');
      setDescription('');
      loadCategories();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-charcoal">Category Management</h1>
        <p className="text-sm text-primary-500 mt-1">Manage main clothing categories and subcategories.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-white p-5 rounded-xl shadow-soft">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-heading text-xl text-charcoal">{cat.name}</h2>
                  <p className="text-xs text-primary-400">Slug: {cat.slug}</p>
                  <p className="text-sm text-primary-600 mt-2">{cat.description}</p>
                </div>
              </div>
              {cat.subcategories && cat.subcategories.length > 0 && (
                <div className="mt-4 pt-3 border-t border-beige-200 flex flex-wrap gap-2">
                  {cat.subcategories.map((sub) => (
                    <span key={sub.id} className="text-xs px-2.5 py-1 bg-beige-100 rounded text-charcoal">
                      {sub.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleAdd} className="lg:col-span-4 bg-white p-6 rounded-xl shadow-soft space-y-4">
          <h2 className="font-heading text-xl text-charcoal flex items-center gap-2">
            <Plus size={18} className="text-rose" /> Add Category
          </h2>
          <div>
            <label className="text-xs uppercase font-medium block mb-1">Category Name *</label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="text-xs uppercase font-medium block mb-1">Slug</label>
            <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="auto-generated" className="input-field" />
          </div>
          <div>
            <label className="text-xs uppercase font-medium block mb-1">Description</label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="input-field" />
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full justify-center py-3 text-xs">
            {saving ? 'Adding...' : 'Create Category'}
          </button>
        </form>
      </div>
    </div>
  );
}
