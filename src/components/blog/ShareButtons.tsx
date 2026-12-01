'use client';

import { Share2, Facebook, MessageCircle, Bookmark, Link as LinkIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { siteConfig } from '@/config/site';

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const url = `${siteConfig.url}/blog/${slug}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Article link copied!');
    } catch {
      toast.error('Could not copy link');
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="text-xs uppercase tracking-wider text-primary-500 flex items-center gap-1.5 mr-1">
        <Share2 size={14} className="text-rose" /> Share:
      </span>
      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 rounded-full bg-beige-100 hover:bg-rose hover:text-white flex items-center justify-center transition-colors"
        aria-label="Share on WhatsApp"
      >
        <MessageCircle size={14} />
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 rounded-full bg-beige-100 hover:bg-rose hover:text-white flex items-center justify-center transition-colors"
        aria-label="Share on Facebook"
      >
        <Facebook size={14} />
      </a>
      <a
        href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 rounded-full bg-beige-100 hover:bg-rose hover:text-white flex items-center justify-center transition-colors"
        aria-label="Share on Pinterest"
      >
        <Bookmark size={14} />
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="w-8 h-8 rounded-full bg-beige-100 hover:bg-rose hover:text-white flex items-center justify-center transition-colors"
        aria-label="Copy article link"
      >
        <LinkIcon size={14} />
      </button>
    </div>
  );
}
