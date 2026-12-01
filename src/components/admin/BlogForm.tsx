'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BlogPost } from '@/types';
import toast from 'react-hot-toast';

const BLOG_CATEGORIES = [
  'Fashion Trends',
  'Styling Tips',
  'Ethnic Fashion',
  'Western Fashion',
  'Outfit Inspiration',
  'Seasonal Fashion',
];

export function BlogForm({ initialPost, mode }: { initialPost?: BlogPost; mode: 'create' | 'edit' }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState(initialPost?.title || '');
  const [category, setCategory] = useState(initialPost?.category || BLOG_CATEGORIES[0]);
  const [author, setAuthor] = useState(initialPost?.author || 'POWER Editorial');
  const [featuredImage, setFeaturedImage] = useState(initialPost?.featured_image || '');
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || '');
  const [content, setContent] = useState(initialPost?.content || '');
  const [tagsText, setTagsText] = useState(initialPost?.tags.join(', ') || '');
  const [isPublished, setIsPublished] = useState(initialPost?.is_published ?? true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title,
        category,
        author,
        featured_image: featuredImage,
        excerpt,
        content,
        tags: tagsText.split(',').map((t) => t.trim()).filter(Boolean),
        is_published: isPublished,
      };
      const endpoint = mode === 'create' ? '/api/blog' : `/api/blog/${initialPost?.id}`;
      const res = await fetch(endpoint, {
        method: mode === 'create' ? 'POST' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to save article');
        return;
      }
      toast.success(mode === 'create' ? 'Article published' : 'Article updated');
      router.push('/admin/blog');
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-xl shadow-soft space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="text-xs uppercase font-medium block mb-1.5">Article Title *</label>
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase font-medium block mb-1.5">Blog Category *</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field">
            {BLOG_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs uppercase font-medium block mb-1.5">Author Name</label>
          <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} className="input-field" />
        </div>
        <div className="md:col-span-2">
          <label className="text-xs uppercase font-medium block mb-1.5">Featured Image URL</label>
          <input type="url" value={featuredImage} onChange={(e) => setFeaturedImage(e.target.value)} placeholder="https://..." className="input-field" />
        </div>
      </div>

      <div>
        <label className="text-xs uppercase font-medium block mb-1.5">SEO Excerpt</label>
        <textarea rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="input-field" />
      </div>

      <div>
        <label className="text-xs uppercase font-medium block mb-1.5">Article Content (Markdown headings supported) *</label>
        <textarea rows={10} required value={content} onChange={(e) => setContent(e.target.value)} className="input-field font-mono text-xs" />
      </div>

      <div>
        <label className="text-xs uppercase font-medium block mb-1.5">Keywords / Tags (comma-separated)</label>
        <input type="text" value={tagsText} onChange={(e) => setTagsText(e.target.value)} className="input-field" />
      </div>

      <label className="flex items-center gap-2 text-sm cursor-pointer">
        <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="rounded text-primary focus:ring-rose" />
        Publish article publicly
      </label>

      <div className="flex gap-3 pt-4 border-t border-beige-200">
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? 'Saving...' : mode === 'create' ? 'Create Article' : 'Save Changes'}
        </button>
        <button type="button" onClick={() => router.push('/admin/blog')} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}
