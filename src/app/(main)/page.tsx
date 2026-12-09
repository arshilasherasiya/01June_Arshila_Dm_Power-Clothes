import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { CategorySection } from '@/components/home/CategorySection';
import { ProductSection } from '@/components/home/ProductSection';
import { PromoBanner } from '@/components/home/PromoBanner';
import { BrandStory } from '@/components/home/BrandStory';
import { StoreLocationSection } from '@/components/home/StoreLocationSection';
import { InstagramGallery } from '@/components/home/InstagramGallery';
import {
  products,
  getNewArrivals,
  getBestSellers,
  getFeaturedProducts,
  getProductsByCategory,
} from '@/data';

export const metadata: Metadata = {
  title: {
    absolute: 'POWER CLOTHES — Women’s Clothing Online India',
  },
  description:
    'Shop women’s clothing online in India at POWER CLOTHES — ethnic wear, kurtis, western dresses, casual wear, party gowns, and festive styles.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'POWER CLOTHES — Women’s Clothing Online India',
    description:
      'Shop women’s clothing online in India at POWER CLOTHES — ethnic wear, kurtis, western dresses, casual wear, party gowns, and festive styles.',
  },
};

export default function HomePage() {
  const newArrivals = getNewArrivals().slice(0, 4);
  const trendingNow = products
    .filter((p) => p.status === 'active' && (p.is_featured || p.is_new_arrival))
    .slice(2, 6);
  const bestSellers = getBestSellers().slice(0, 4);
  const featuredCollections = getFeaturedProducts().slice(0, 4);
  const ethnicFashion = getProductsByCategory('ethnic-wear').slice(0, 4);
  const westernFashion = getProductsByCategory('western-wear').slice(0, 4);
  const partyWear = getProductsByCategory('party-wear').slice(0, 4);
  const seasonalFashion = getProductsByCategory('seasonal-collection').slice(0, 4);
  const specialOffers = products
    .filter((p) => p.status === 'active' && (p.discount_percentage ?? 0) >= 22)
    .slice(0, 4);

  return (
    <>
      <HeroSection />

      <CategorySection />

      {/* 1. New Arrivals */}
      <ProductSection
        title="New Arrivals"
        subtitle="Fresh silhouettes and curated styles crafted for effortless confidence."
        products={newArrivals}
        viewAllLink="/new-arrivals"
        viewAllText="View All New Arrivals"
        bgColor="bg-beige"
      />

      {/* 2. Trending Now */}
      <ProductSection
        title="Trending Now"
        subtitle="Most coveted looks turning heads across the season."
        products={trendingNow}
        viewAllLink="/shop/all?sort=recommended"
        viewAllText="Explore Trending"
        bgColor="bg-white"
      />

      {/* 3. Best Sellers */}
      <ProductSection
        title="Best Sellers"
        subtitle="Wardrobe favourites loved for their timeless cuts and comfort."
        products={bestSellers}
        viewAllLink="/best-sellers"
        viewAllText="Shop Best Sellers"
        bgColor="bg-beige"
      />

      {/* 4. Featured Collections */}
      <ProductSection
        title="Featured Collections"
        subtitle="Signature pieces handpicked by our creative studio."
        products={featuredCollections}
        viewAllLink="/collections"
        viewAllText="View Collections"
        bgColor="bg-ivory"
      />

      <PromoBanner />

      {/* 5. Ethnic Fashion */}
      <ProductSection
        title="Ethnic Fashion"
        subtitle="Graceful kurtis, silk kurta sets, flowing anarkalis, and sarees."
        products={ethnicFashion}
        viewAllLink="/shop/ethnic-wear"
        viewAllText="Explore Ethnic Wear"
        bgColor="bg-white"
      />

      {/* 6. Western Fashion */}
      <ProductSection
        title="Western Fashion"
        subtitle="Tailored shirts, fluid wrap dresses, jumpsuits, and co-ord sets."
        products={westernFashion}
        viewAllLink="/shop/western-wear"
        viewAllText="Explore Western Wear"
        bgColor="bg-beige"
      />

      {/* 7. Party Wear Collection */}
      <ProductSection
        title="Party Wear Collection"
        subtitle="Statement velvet gowns, cocktail dresses, and evening glamour."
        products={partyWear}
        viewAllLink="/shop/party-wear"
        viewAllText="Explore Party Wear"
        bgColor="bg-white"
      />

      {/* 8. Seasonal Fashion */}
      <ProductSection
        title="Seasonal Fashion"
        subtitle="Breezy summer essentials and structured winter layers."
        products={seasonalFashion}
        viewAllLink="/shop/seasonal-collection"
        viewAllText="Explore Seasonal Edit"
        bgColor="bg-beige"
      />

      {/* 9. Special Offers */}
      <ProductSection
        title="Special Offers"
        subtitle="Curated wardrobe staples at special celebratory prices."
        products={specialOffers}
        viewAllLink="/shop/all?discount=20"
        viewAllText="Shop All Offers"
        bgColor="bg-ivory"
      />

      <BrandStory />

      <StoreLocationSection />

      <InstagramGallery />
    </>
  );
}
