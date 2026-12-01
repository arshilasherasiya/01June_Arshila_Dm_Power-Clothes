'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { BlogPost } from '@/types';
import toast from 'react-hot-toast';

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/blog?includeAll=1');
      const data = await res.json();
      setPosts(data.posts || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete article "${title}"?`)) return;
    const res = await fetch(`/api/blog/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || 'Failed to delete article');
      return;
    }
    toast.success('Article deleted');
    loadPosts();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-charcoal">Blog Management</h1>
          <p className="text-sm text-primary-500 mt-1">Create and manage fashion journal articles.</p>
        </div>
        <Link href="/admin/blog/new" className="btn-primary gap-2 text-xs">
          <Plus size={15} /> New Article
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-soft overflow-hidden">
        {loading ? (
          <div className="p-8"><div className="h-40 skeleton rounded" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-beige-50 border-b border-beige-200 text-xs uppercase text-primary-500">
                  <th className="py-3.5 px-4">Title</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Author</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Published</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-100">
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td className="py-3 px-4 font-medium text-charcoal">{post.title}</td>
                    <td className="py-3 px-4 text-primary-600">{post.category}</td>
                    <td className="py-3 px-4 text-primary-500">{post.author}</td>
                    <td className="py-3 px-4 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-full font-medium ${
                          post.is_published
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {post.is_published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs">
                      {new Date(post.published_at).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex gap-2">
                        <Link href={`/admin/blog/${post.id}`} className="p-1.5 text-primary-500 hover:text-primary">
                          <Edit size={16} />
                        </Link>
                        <button type="button" onClick={() => handleDelete(post.id, post.title)} className="p-1.5 text-primary-400 hover:text-red-600">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
