import { notFound } from 'next/navigation';
import { listBlogPosts } from '@/lib/store-data';
import { BlogForm } from '@/components/admin/BlogForm';

export const dynamic = 'force-dynamic';

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const posts = await listBlogPosts(true);
  const post = posts.find((p) => p.id === id);
  if (!post) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-charcoal">Edit Article</h1>
        <p className="text-sm text-primary-500 mt-1">{post.title}</p>
      </div>
      <BlogForm initialPost={post} mode="edit" />
    </div>
  );
}
