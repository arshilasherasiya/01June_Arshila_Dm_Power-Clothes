import { Product, BlogPost } from '@/types';
import { siteConfig } from '@/config/site';

interface JsonLdProps {
  data: Record<string, unknown>;
}

function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationSchema() {
  const sameAs = [
    siteConfig.social.instagram,
    siteConfig.social.facebook,
    siteConfig.social.pinterest,
    siteConfig.contact.googleBusinessProfile,
  ].filter(Boolean);

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': ['ClothingStore', 'OnlineStore'],
        '@id': `${siteConfig.url}/#organization`,
        name: siteConfig.websiteName,
        alternateName: siteConfig.brandName,
        url: siteConfig.url,
        logo: {
          '@type': 'ImageObject',
          url: `${siteConfig.url}/images/brand/power-logo.jpg`,
        },
        image: `${siteConfig.url}/images/brand/power-logo.jpg`,
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        priceRange: '₹₹',
        hasMap: siteConfig.contact.googleBusinessProfile,
        sameAs,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Survey No 30, Plot No 2/A, 150 Feet Ring Rd, Opposite Big Bazaar, Nana Mava',
          addressLocality: 'Rajkot',
          addressRegion: 'Gujarat',
          postalCode: '360001',
          addressCountry: 'IN',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '19:00',
          },
        ],
        description: siteConfig.description,
      }}
    />
  );
}

export function WebSiteSchema() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        name: siteConfig.websiteName,
        url: siteConfig.url,
        publisher: {
          '@id': `${siteConfig.url}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${siteConfig.url}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: item.url.startsWith('http') ? item.url : `${siteConfig.url}${item.url}`,
        })),
      }}
    />
  );
}

export function ProductSchema({ product }: { product: Product }) {
  const effectivePrice = product.discounted_price ?? product.price;

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.detailed_description || product.description,
        image: product.images,
        sku: product.sku,
        category: product.category.replace(/-/g, ' '),
        brand: {
          '@type': 'Brand',
          name: siteConfig.brandName,
        },
        offers: {
          '@type': 'Offer',
          url: `${siteConfig.url}/product/${product.slug}`,
          priceCurrency: siteConfig.currency,
          price: effectivePrice,
          availability:
            product.stock > 0
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: {
            '@id': `${siteConfig.url}/#organization`,
          },
        },
      }}
    />
  );
}

export function ArticleSchema({ post }: { post: BlogPost }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        image: [post.featured_image],
        datePublished: post.published_at,
        dateModified: post.updated_at,
        author: {
          '@type': 'Organization',
          name: post.author,
          url: siteConfig.url,
        },
        publisher: {
          '@type': 'Organization',
          name: siteConfig.websiteName,
          url: siteConfig.url,
          logo: {
            '@type': 'ImageObject',
            url: `${siteConfig.url}/images/brand/power-logo.jpg`,
          },
        },
        isPartOf: {
          '@id': `${siteConfig.url}/#website`,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${siteConfig.url}/blog/${post.slug}`,
        },
      }}
    />
  );
}
