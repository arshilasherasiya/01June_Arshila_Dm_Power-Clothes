import { BlogForm } from '@/components/admin/BlogForm';

export default function NewBlogPostPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-charcoal">Create Blog Article</h1>
        <p className="text-sm text-primary-500 mt-1">Write a new SEO-friendly fashion story or styling guide.</p>
      </div>
      <BlogForm mode="create" />
    </div>
  );
}
