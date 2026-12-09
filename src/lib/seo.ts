import type { Metadata } from 'next';
import { Product } from '@/types';
import { siteConfig } from '@/config/site';

/**
 * Shared noindex metadata builder for private, transactional, search, and auth pages.
 */
export function createNoIndexMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    robots: { index: false, follow: false },
  };
}

/**
 * Converts a hyphenated category slug (e.g. "ethnic-wear") to Title Case ("Ethnic Wear").
 */
export function formatCategoryTitle(slug: string): string {
  return slug
    .split('-')
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : ''))
    .join(' ');
}

/**
 * Fits a meta description cleanly within 120–160 characters without cutting words.
 */
export function clampMetaDescription(text: string, min = 120, max = 160, suffix = ''): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length >= min && clean.length <= max) return clean;

  if (clean.length < min && suffix) {
    const combined = `${clean} ${suffix}`.replace(/\s+/g, ' ').trim();
    if (combined.length <= max) return combined;
    return truncateOnWord(combined, max);
  }

  return truncateOnWord(clean, max);
}

function truncateOnWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = lastSpace > 80 ? slice.slice(0, lastSpace) : slice;
  return `${trimmed.replace(/[,:;.\s-]+$/, '')}.`;
}

/**
 * Builds a unique 120–160 character SEO meta description from verified product facts.
 */
export function buildProductMetaDescription(product: Product): string {
  const effectivePrice = product.discounted_price ?? product.price;
  const formattedPrice = `₹${effectivePrice.toLocaleString('en-IN')}`;
  const categoryName = formatCategoryTitle(product.category);
  const extraParts = [
    product.fabric ? `Crafted in ${product.fabric}` : `Shop ${categoryName} online`,
    `at ${formattedPrice} at ${siteConfig.websiteName}.`,
  ];
  return clampMetaDescription(product.description, 120, 160, extraParts.join(' '));
}
