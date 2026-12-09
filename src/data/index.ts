import { Product, Category, BlogPost } from '@/types';

// ============================================================
// CATEGORIES
// ============================================================
export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Ethnic Wear',
    slug: 'ethnic-wear',
    description: 'Shop ethnic wear for women online at POWER CLOTHES — embroidered kurtis, silk kurta sets, flowing anarkali suits, salwar suits, and sarees.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
    parent_id: null,
    subcategories: [
      { id: 'sub-1', name: 'Kurtis', slug: 'kurtis', description: 'Elegant everyday kurtis', image: '', parent_id: 'cat-1' },
      { id: 'sub-2', name: 'Kurta Sets', slug: 'kurta-sets', description: 'Complete kurta sets', image: '', parent_id: 'cat-1' },
      { id: 'sub-3', name: 'Anarkali Dresses', slug: 'anarkali-dresses', description: 'Flowing anarkali styles', image: '', parent_id: 'cat-1' },
      { id: 'sub-4', name: 'Salwar Suits', slug: 'salwar-suits', description: 'Classic salwar suits', image: '', parent_id: 'cat-1' },
      { id: 'sub-5', name: 'Sarees', slug: 'sarees', description: 'Traditional & modern sarees', image: '', parent_id: 'cat-1' },
      { id: 'sub-6', name: 'Lehengas', slug: 'lehengas', description: 'Statement lehengas', image: '', parent_id: 'cat-1' },
    ],
  },
  {
    id: 'cat-2',
    name: 'Western Wear',
    slug: 'western-wear',
    description: 'Discover contemporary western wear for women — trendy tops, linen shirts, wrap dresses, jumpsuits, skirts, and matching co-ord sets online.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    parent_id: null,
    subcategories: [
      { id: 'sub-7', name: 'Tops', slug: 'tops', description: 'Stylish tops', image: '', parent_id: 'cat-2' },
      { id: 'sub-8', name: 'Shirts', slug: 'shirts', description: 'Classic & trendy shirts', image: '', parent_id: 'cat-2' },
      { id: 'sub-9', name: 'Dresses', slug: 'dresses', description: 'Beautiful dresses', image: '', parent_id: 'cat-2' },
      { id: 'sub-10', name: 'Jumpsuits', slug: 'jumpsuits', description: 'Modern jumpsuits', image: '', parent_id: 'cat-2' },
      { id: 'sub-11', name: 'Co-ord Sets', slug: 'co-ord-sets', description: 'Matching co-ord sets', image: '', parent_id: 'cat-2' },
      { id: 'sub-12', name: 'Skirts', slug: 'skirts', description: 'Trendy skirts', image: '', parent_id: 'cat-2' },
    ],
  },
  {
    id: 'cat-3',
    name: 'Casual Wear',
    slug: 'casual-wear',
    description: 'Shop effortless casual wear for women — breathable cotton t-shirts, boho tops, stretch jeans, palazzo trousers, and relaxed everyday dresses.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    parent_id: null,
    subcategories: [
      { id: 'sub-13', name: 'T-Shirts', slug: 't-shirts', description: 'Casual t-shirts', image: '', parent_id: 'cat-3' },
      { id: 'sub-14', name: 'Casual Tops', slug: 'casual-tops', description: 'Casual everyday tops', image: '', parent_id: 'cat-3' },
      { id: 'sub-15', name: 'Jeans', slug: 'jeans', description: 'Premium denim jeans', image: '', parent_id: 'cat-3' },
      { id: 'sub-16', name: 'Trousers', slug: 'trousers', description: 'Comfortable trousers', image: '', parent_id: 'cat-3' },
      { id: 'sub-17', name: 'Everyday Dresses', slug: 'everyday-dresses', description: 'Easy everyday dresses', image: '', parent_id: 'cat-3' },
    ],
  },
  {
    id: 'cat-4',
    name: 'Party Wear',
    slug: 'party-wear',
    description: 'Turn heads with party wear dresses for women at POWER CLOTHES — sequin bodycon dresses, floor-length velvet gowns, and designer cape outfits.',
    image: 'https://images.unsplash.com/photo-1518577915332-c2a19f149a75?w=800&q=80',
    parent_id: null,
    subcategories: [
      { id: 'sub-18', name: 'Party Dresses', slug: 'party-dresses', description: 'Stunning party dresses', image: '', parent_id: 'cat-4' },
      { id: 'sub-19', name: 'Gowns', slug: 'gowns', description: 'Elegant gowns', image: '', parent_id: 'cat-4' },
      { id: 'sub-20', name: 'Designer Wear', slug: 'designer-wear', description: 'Premium designer pieces', image: '', parent_id: 'cat-4' },
    ],
  },
  {
    id: 'cat-5',
    name: 'Traditional Wear',
    slug: 'traditional-wear',
    description: 'Celebrate festivals in traditional dresses for women — brocade suit sets, bridal lehengas, wedding guest outfits, and artisan handloom sets.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80',
    parent_id: null,
    subcategories: [
      { id: 'sub-21', name: 'Festive Outfits', slug: 'festive-outfits', description: 'Festive celebration wear', image: '', parent_id: 'cat-5' },
      { id: 'sub-22', name: 'Wedding Collection', slug: 'wedding-collection', description: 'Wedding guest & bridal wear', image: '', parent_id: 'cat-5' },
      { id: 'sub-23', name: 'Traditional Sets', slug: 'traditional-sets', description: 'Complete traditional sets', image: '', parent_id: 'cat-5' },
    ],
  },
  {
    id: 'cat-6',
    name: 'Seasonal Collection',
    slug: 'seasonal-collection',
    description: 'Shop seasonal women’s fashion at POWER CLOTHES — breezy cotton voile dresses for Indian summers and tailored wool-blend coats for crisp winters.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    parent_id: null,
    subcategories: [
      { id: 'sub-24', name: 'Summer Collection', slug: 'summer-collection', description: 'Breezy summer fashion', image: '', parent_id: 'cat-6' },
      { id: 'sub-25', name: 'Winter Collection', slug: 'winter-collection', description: 'Warm winter styles', image: '', parent_id: 'cat-6' },
    ],
  },
];

// ============================================================
// PRODUCTS (28 products across all categories)
// ============================================================
export const products: Product[] = [
  // ---- ETHNIC WEAR ----
  {
    id: 'prod-1',
    name: 'Embroidered Floral Kurti',
    slug: 'embroidered-floral-kurti',
    description: 'A beautifully embroidered floral kurti in soft cotton fabric. Perfect for everyday elegance.',
    detailed_description: 'This exquisite kurti features delicate floral embroidery on premium cotton fabric. The A-line silhouette flatters every body type, while the mandarin collar adds a touch of sophistication. Pair it with palazzos or churidars for a complete ethnic look.',
    price: 1999,
    discounted_price: 1499,
    discount_percentage: 25,
    category: 'ethnic-wear',
    subcategory: 'kurtis',
    sku: 'PW-ETH-KRT-001',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Dusty Rose', hex: '#DCAE96' },
      { name: 'Sage Green', hex: '#9CAF88' },
      { name: 'Navy Blue', hex: '#1B2A4A' },
    ],
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    ],
    stock: 45,
    rating: 4.5,
    review_count: 128,
    status: 'active',
    is_featured: true,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: '100% Cotton',
    fit: 'Regular Fit',
    care_instructions: 'Machine wash cold. Do not bleach. Iron on medium heat.',
    created_at: '2026-10-15T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-2',
    name: 'Silk Kurta Set — Rose Garden',
    slug: 'silk-kurta-set-rose-garden',
    description: 'Luxurious silk kurta set with matching palazzo pants. A statement piece for festive occasions.',
    detailed_description: 'Crafted from premium silk, this kurta set features intricate rose garden prints with gold accents. The kurta has a flattering straight cut with side slits, paired with flowing palazzo pants for effortless movement. Ideal for festivals, family gatherings, and special events.',
    price: 4999,
    discounted_price: 3999,
    discount_percentage: 20,
    category: 'ethnic-wear',
    subcategory: 'kurta-sets',
    sku: 'PW-ETH-KRS-001',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blush Pink', hex: '#F4C2C2' },
      { name: 'Champagne', hex: '#F7E7CE' },
    ],
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    ],
    stock: 20,
    rating: 4.8,
    review_count: 56,
    status: 'active',
    is_featured: true,
    is_new_arrival: false,
    is_bestseller: true,
    fabric: 'Pure Silk',
    fit: 'Relaxed Fit',
    care_instructions: 'Dry clean only. Store in garment bag.',
    created_at: '2026-09-20T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-3',
    name: 'Royal Anarkali — Midnight Blue',
    slug: 'royal-anarkali-midnight-blue',
    description: 'A flowing anarkali dress in rich midnight blue with gold thread work. Regal and timeless.',
    detailed_description: 'This magnificent anarkali features a fitted bodice with a gracefully flared skirt that cascades beautifully. Adorned with intricate gold thread work and sequin detailing, it is perfect for weddings, receptions, and grand celebrations. Comes with a matching dupatta.',
    price: 6999,
    discounted_price: 5499,
    discount_percentage: 21,
    category: 'ethnic-wear',
    subcategory: 'anarkali-dresses',
    sku: 'PW-ETH-ANK-001',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Midnight Blue', hex: '#191970' },
      { name: 'Wine Red', hex: '#722F37' },
    ],
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80',
    ],
    stock: 15,
    rating: 4.9,
    review_count: 34,
    status: 'active',
    is_featured: true,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Georgette with Silk Lining',
    fit: 'Flared',
    care_instructions: 'Dry clean only.',
    created_at: '2026-11-01T10:00:00Z',
    updated_at: '2026-11-15T10:00:00Z',
  },
  {
    id: 'prod-4',
    name: 'Classic Salwar Suit — Ivory Elegance',
    slug: 'classic-salwar-suit-ivory-elegance',
    description: 'Timeless ivory salwar suit with delicate chikankari embroidery. Understated luxury at its finest.',
    detailed_description: 'This classic salwar suit showcases the art of Lucknowi chikankari embroidery on fine cotton fabric. The ivory colour palette makes it versatile for both daytime events and evening celebrations. Includes kameez, salwar, and a matching chiffon dupatta.',
    price: 3499,
    discounted_price: 2799,
    discount_percentage: 20,
    category: 'ethnic-wear',
    subcategory: 'salwar-suits',
    sku: 'PW-ETH-SLW-001',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Ivory', hex: '#FFFFF0' },
      { name: 'Peach', hex: '#FFDAB9' },
    ],
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    ],
    stock: 30,
    rating: 4.6,
    review_count: 72,
    status: 'active',
    is_featured: false,
    is_new_arrival: false,
    is_bestseller: true,
    fabric: 'Cotton with Chiffon Dupatta',
    fit: 'Regular Fit',
    care_instructions: 'Hand wash cold. Iron on low heat.',
    created_at: '2026-08-15T10:00:00Z',
    updated_at: '2026-10-20T10:00:00Z',
  },
  // ---- WESTERN WEAR ----
  {
    id: 'prod-5',
    name: 'Ruffle Sleeve Peplum Top',
    slug: 'ruffle-sleeve-peplum-top',
    description: 'A chic peplum top with statement ruffle sleeves. Elevated everyday dressing.',
    detailed_description: 'This charming peplum top features playful ruffle sleeves and a flattering cinched waist. Made from breathable polyester blend, it transitions effortlessly from office to evening outings. Pair with high-waisted trousers or a pencil skirt for a polished look.',
    price: 1299,
    discounted_price: 999,
    discount_percentage: 23,
    category: 'western-wear',
    subcategory: 'tops',
    sku: 'PW-WST-TOP-001',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#171717' },
      { name: 'Coral', hex: '#FF7F7F' },
    ],
    images: [
      'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    stock: 60,
    rating: 4.3,
    review_count: 95,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Polyester Blend',
    fit: 'Slim Fit',
    care_instructions: 'Machine wash cold. Tumble dry low.',
    created_at: '2026-11-05T10:00:00Z',
    updated_at: '2026-11-20T10:00:00Z',
  },
  {
    id: 'prod-6',
    name: 'Oversized Linen Shirt — Sand',
    slug: 'oversized-linen-shirt-sand',
    description: 'Effortlessly cool oversized linen shirt in warm sand tones. Weekend staple.',
    detailed_description: 'This luxuriously soft linen shirt in a relaxed oversized silhouette is your go-to for laid-back elegance. The sand colour pairs beautifully with everything from white jeans to tailored trousers. Features a classic collar, chest pocket, and curved hem.',
    price: 1799,
    discounted_price: null,
    discount_percentage: null,
    category: 'western-wear',
    subcategory: 'shirts',
    sku: 'PW-WST-SHT-001',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sand', hex: '#C2B280' },
      { name: 'Olive', hex: '#808000' },
    ],
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    ],
    stock: 35,
    rating: 4.4,
    review_count: 48,
    status: 'active',
    is_featured: false,
    is_new_arrival: false,
    is_bestseller: false,
    fabric: '100% Linen',
    fit: 'Oversized',
    care_instructions: 'Machine wash cold. Hang dry. Iron while damp.',
    created_at: '2026-10-01T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-7',
    name: 'Midi Wrap Dress — Emerald',
    slug: 'midi-wrap-dress-emerald',
    description: 'A flattering midi wrap dress in rich emerald. Effortless sophistication for any occasion.',
    detailed_description: 'This stunning wrap dress flatters every figure with its adjustable waist tie and flowing midi length. The rich emerald colour is both striking and elegant. Made from smooth crepe fabric, it drapes beautifully and is perfect for dinners, brunches, or the office.',
    price: 2499,
    discounted_price: 1999,
    discount_percentage: 20,
    category: 'western-wear',
    subcategory: 'dresses',
    sku: 'PW-WST-DRS-001',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Emerald', hex: '#50C878' },
      { name: 'Burgundy', hex: '#800020' },
      { name: 'Midnight', hex: '#191970' },
    ],
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    stock: 25,
    rating: 4.7,
    review_count: 83,
    status: 'active',
    is_featured: true,
    is_new_arrival: false,
    is_bestseller: true,
    fabric: 'Crepe',
    fit: 'Regular Fit',
    care_instructions: 'Hand wash cold. Iron on low heat.',
    created_at: '2026-09-15T10:00:00Z',
    updated_at: '2026-11-10T10:00:00Z',
  },
  {
    id: 'prod-8',
    name: 'Wide-Leg Jumpsuit — Noir',
    slug: 'wide-leg-jumpsuit-noir',
    description: 'Sleek wide-leg jumpsuit in classic noir. One piece, endless style.',
    detailed_description: 'This sophisticated jumpsuit combines the ease of one-piece dressing with high-fashion appeal. The wide-leg silhouette elongates the frame, while the V-neckline and waist belt create a defined shape. Perfect for evening events, cocktail parties, or even a smart office look.',
    price: 3299,
    discounted_price: 2699,
    discount_percentage: 18,
    category: 'western-wear',
    subcategory: 'jumpsuits',
    sku: 'PW-WST-JMP-001',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#171717' },
      { name: 'Navy', hex: '#1B2A4A' },
    ],
    images: [
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    ],
    stock: 18,
    rating: 4.6,
    review_count: 41,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Polyester Crepe',
    fit: 'Regular Fit',
    care_instructions: 'Machine wash cold. Do not bleach. Hang dry.',
    created_at: '2026-11-10T10:00:00Z',
    updated_at: '2026-11-20T10:00:00Z',
  },
  {
    id: 'prod-9',
    name: 'Printed Co-ord Set — Tropical',
    slug: 'printed-co-ord-set-tropical',
    description: 'Vibrant tropical print co-ord set. Matching top and wide-leg pants for a head-turning look.',
    detailed_description: 'This eye-catching co-ord set features a relaxed crop top with matching wide-leg pants in a beautiful tropical print. Perfect for vacation dressing, brunch dates, or casual parties. The breathable rayon fabric ensures all-day comfort.',
    price: 2199,
    discounted_price: 1799,
    discount_percentage: 18,
    category: 'western-wear',
    subcategory: 'co-ord-sets',
    sku: 'PW-WST-CRD-001',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Tropical Green', hex: '#228B22' },
      { name: 'Ocean Blue', hex: '#4F84C4' },
    ],
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
      'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80',
    ],
    stock: 40,
    rating: 4.5,
    review_count: 62,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Rayon',
    fit: 'Relaxed Fit',
    care_instructions: 'Machine wash cold. Iron on low heat.',
    created_at: '2026-11-08T10:00:00Z',
    updated_at: '2026-11-22T10:00:00Z',
  },
  // ---- CASUAL WEAR ----
  {
    id: 'prod-10',
    name: 'Essential V-Neck T-Shirt',
    slug: 'essential-v-neck-t-shirt',
    description: 'Ultra-soft essential V-neck tee. Your everyday wardrobe foundation.',
    detailed_description: 'This wardrobe essential features a classic V-neckline in premium cotton jersey. The relaxed fit is flattering and comfortable, making it perfect for layering or wearing on its own. Available in multiple colours to mix and match with your favourite bottoms.',
    price: 799,
    discounted_price: 599,
    discount_percentage: 25,
    category: 'casual-wear',
    subcategory: 't-shirts',
    sku: 'PW-CAS-TSH-001',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#171717' },
      { name: 'Dusty Rose', hex: '#DCAE96' },
      { name: 'Sage', hex: '#9CAF88' },
    ],
    images: [
      'https://images.unsplash.com/photo-1521577352947-9bb58764b69a?w=600&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    stock: 100,
    rating: 4.4,
    review_count: 215,
    status: 'active',
    is_featured: false,
    is_new_arrival: false,
    is_bestseller: true,
    fabric: '100% Cotton Jersey',
    fit: 'Relaxed Fit',
    care_instructions: 'Machine wash warm. Tumble dry medium.',
    created_at: '2026-07-01T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-11',
    name: 'Boho Tie-Front Casual Top',
    slug: 'boho-tie-front-casual-top',
    description: 'A breezy boho-inspired top with a playful tie-front detail. Weekend-ready style.',
    detailed_description: 'Channel effortless bohemian vibes with this charming tie-front top. The relaxed silhouette, delicate print, and fluttery cap sleeves make it ideal for beach days, market visits, or casual meet-ups. The cotton-rayon blend keeps you cool all day.',
    price: 1099,
    discounted_price: 849,
    discount_percentage: 23,
    category: 'casual-wear',
    subcategory: 'casual-tops',
    sku: 'PW-CAS-TOP-001',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Off-White', hex: '#FAF0E6' },
      { name: 'Terracotta', hex: '#CC6633' },
    ],
    images: [
      'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80',
      'https://images.unsplash.com/photo-1521577352947-9bb58764b69a?w=600&q=80',
    ],
    stock: 55,
    rating: 4.3,
    review_count: 67,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Cotton-Rayon Blend',
    fit: 'Relaxed Fit',
    care_instructions: 'Machine wash cold. Lay flat to dry.',
    created_at: '2026-11-01T10:00:00Z',
    updated_at: '2026-11-18T10:00:00Z',
  },
  {
    id: 'prod-12',
    name: 'High-Rise Slim Fit Jeans',
    slug: 'high-rise-slim-fit-jeans',
    description: 'Premium stretch denim in a flattering high-rise slim fit. The perfect pair of jeans.',
    detailed_description: 'These high-rise jeans are designed to sculpt and flatter with premium stretch denim that moves with you. The slim fit leg and high waistband create a sleek silhouette. Finished with classic five-pocket styling and antique brass hardware.',
    price: 2499,
    discounted_price: 1999,
    discount_percentage: 20,
    category: 'casual-wear',
    subcategory: 'jeans',
    sku: 'PW-CAS-JNS-001',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Dark Indigo', hex: '#2C1E5B' },
      { name: 'Light Wash', hex: '#B0C4DE' },
      { name: 'Black', hex: '#171717' },
    ],
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    stock: 50,
    rating: 4.6,
    review_count: 143,
    status: 'active',
    is_featured: true,
    is_new_arrival: false,
    is_bestseller: true,
    fabric: 'Stretch Denim (98% Cotton, 2% Elastane)',
    fit: 'Slim Fit',
    care_instructions: 'Machine wash cold, inside out. Do not bleach. Tumble dry low.',
    created_at: '2026-08-20T10:00:00Z',
    updated_at: '2026-11-05T10:00:00Z',
  },
  {
    id: 'prod-13',
    name: 'Wide-Leg Palazzo Trousers',
    slug: 'wide-leg-palazzo-trousers',
    description: 'Flowing wide-leg palazzo trousers with a comfortable elastic waist. Chic comfort.',
    detailed_description: 'These elegant palazzo trousers flow beautifully with every step. The comfortable elastic waistband and lightweight fabric make them ideal for all-day wear. Style them with a tucked-in blouse or cropped top for an effortlessly chic outfit.',
    price: 1699,
    discounted_price: 1299,
    discount_percentage: 24,
    category: 'casual-wear',
    subcategory: 'trousers',
    sku: 'PW-CAS-TRS-001',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Olive', hex: '#808000' },
      { name: 'Charcoal', hex: '#292929' },
    ],
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    stock: 40,
    rating: 4.5,
    review_count: 89,
    status: 'active',
    is_featured: false,
    is_new_arrival: false,
    is_bestseller: false,
    fabric: 'Polyester-Rayon Blend',
    fit: 'Wide Leg',
    care_instructions: 'Machine wash cold. Hang dry.',
    created_at: '2026-09-10T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-14',
    name: 'Button-Down Shirt Dress',
    slug: 'button-down-shirt-dress',
    description: 'A versatile button-down shirt dress. Dress it up or down — endlessly adaptable.',
    detailed_description: 'This classic shirt dress is a wardrobe MVP. The crisp cotton fabric, waist-defining belt, and relaxed knee-length cut make it perfect for the office, brunch, or a weekend stroll. Roll up the sleeves for a casual look or pair with heels for evening elegance.',
    price: 1999,
    discounted_price: 1599,
    discount_percentage: 20,
    category: 'casual-wear',
    subcategory: 'everyday-dresses',
    sku: 'PW-CAS-DRS-001',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Khaki', hex: '#C3B091' },
      { name: 'Light Blue', hex: '#ADD8E6' },
    ],
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
      'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80',
    ],
    stock: 35,
    rating: 4.4,
    review_count: 76,
    status: 'active',
    is_featured: false,
    is_new_arrival: false,
    is_bestseller: false,
    fabric: '100% Cotton',
    fit: 'Regular Fit',
    care_instructions: 'Machine wash cold. Iron on medium heat.',
    created_at: '2026-09-05T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  // ---- PARTY WEAR ----
  {
    id: 'prod-15',
    name: 'Sequin Bodycon Party Dress',
    slug: 'sequin-bodycon-party-dress',
    description: 'Dazzling sequin bodycon dress. Turn heads at every party.',
    detailed_description: 'This show-stopping bodycon dress is covered in shimmering sequins that catch the light from every angle. The figure-hugging silhouette is designed to make you feel confident and glamorous. Features a concealed back zipper and midi length. Perfect for parties, club nights, and New Year celebrations.',
    price: 3999,
    discounted_price: 2999,
    discount_percentage: 25,
    category: 'party-wear',
    subcategory: 'party-dresses',
    sku: 'PW-PTY-DRS-001',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Gold', hex: '#FFD700' },
      { name: 'Silver', hex: '#C0C0C0' },
      { name: 'Black', hex: '#171717' },
    ],
    images: [
      'https://images.unsplash.com/photo-1518577915332-c2a19f149a75?w=600&q=80',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
    ],
    stock: 22,
    rating: 4.7,
    review_count: 58,
    status: 'active',
    is_featured: true,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Sequin on Mesh',
    fit: 'Bodycon',
    care_instructions: 'Dry clean only.',
    created_at: '2026-11-01T10:00:00Z',
    updated_at: '2026-11-20T10:00:00Z',
  },
  {
    id: 'prod-16',
    name: 'Floor-Length Evening Gown — Velvet',
    slug: 'floor-length-evening-gown-velvet',
    description: 'A regal floor-length velvet gown. Red-carpet elegance for unforgettable evenings.',
    detailed_description: 'This breathtaking velvet gown features a sweetheart neckline, fitted bodice, and a dramatic floor-length skirt with a subtle train. The luxurious velvet fabric has a beautiful drape and rich colour depth. Ideal for black-tie events, galas, and formal celebrations.',
    price: 7999,
    discounted_price: 6499,
    discount_percentage: 19,
    category: 'party-wear',
    subcategory: 'gowns',
    sku: 'PW-PTY-GWN-001',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Deep Maroon', hex: '#800000' },
      { name: 'Royal Green', hex: '#004B49' },
    ],
    images: [
      'https://images.unsplash.com/photo-1518577915332-c2a19f149a75?w=600&q=80',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
    ],
    stock: 10,
    rating: 4.9,
    review_count: 22,
    status: 'active',
    is_featured: true,
    is_new_arrival: false,
    is_bestseller: false,
    fabric: 'Velvet',
    fit: 'Fitted Bodice, Flared Skirt',
    care_instructions: 'Professional dry clean only.',
    created_at: '2026-10-10T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-17',
    name: 'Embellished Designer Cape Dress',
    slug: 'embellished-designer-cape-dress',
    description: 'Statement designer cape dress with hand-embellished details. Modern glamour redefined.',
    detailed_description: 'This stunning cape dress is a work of art. The fitted inner dress is paired with a flowing cape overlay, adorned with hand-embellished beading and pearl details. It is a conversation-starting piece perfect for weddings, cocktail evenings, and exclusive events.',
    price: 8999,
    discounted_price: 7499,
    discount_percentage: 17,
    category: 'party-wear',
    subcategory: 'designer-wear',
    sku: 'PW-PTY-DSG-001',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Champagne', hex: '#F7E7CE' },
      { name: 'Rose Gold', hex: '#B76E79' },
    ],
    images: [
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
      'https://images.unsplash.com/photo-1518577915332-c2a19f149a75?w=600&q=80',
    ],
    stock: 8,
    rating: 5.0,
    review_count: 12,
    status: 'active',
    is_featured: true,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Crepe with Beaded Overlay',
    fit: 'Fitted with Cape',
    care_instructions: 'Professional dry clean only. Store flat.',
    created_at: '2026-11-15T10:00:00Z',
    updated_at: '2026-11-25T10:00:00Z',
  },
  // ---- TRADITIONAL WEAR ----
  {
    id: 'prod-18',
    name: 'Festive Brocade Suit Set',
    slug: 'festive-brocade-suit-set',
    description: 'Opulent brocade suit set for festive celebrations. Woven with rich metallic threads.',
    detailed_description: 'This luxurious suit set features a brocade kurta woven with gold and silver metallic threads, paired with silk pants and a tissue dupatta. The intricate jacquard patterns are inspired by Mughal architecture. Perfect for Diwali, Navratri, Eid, and other festive celebrations.',
    price: 5999,
    discounted_price: 4799,
    discount_percentage: 20,
    category: 'traditional-wear',
    subcategory: 'festive-outfits',
    sku: 'PW-TRD-FST-001',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Gold Brocade', hex: '#D4AF37' },
      { name: 'Red Brocade', hex: '#B22222' },
    ],
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    ],
    stock: 12,
    rating: 4.8,
    review_count: 29,
    status: 'active',
    is_featured: true,
    is_new_arrival: false,
    is_bestseller: false,
    fabric: 'Brocade with Silk Lining',
    fit: 'Semi-Fitted',
    care_instructions: 'Dry clean only.',
    created_at: '2026-10-01T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-19',
    name: 'Bridal Lehenga — Rose Romance',
    slug: 'bridal-lehenga-rose-romance',
    description: 'An enchanting bridal lehenga in romantic rose hues with intricate zardozi work.',
    detailed_description: 'This breathtaking bridal lehenga features a heavily embroidered blouse, a flared lehenga skirt with layered tulle, and a matching dupatta. The zardozi embroidery, sequins, and pearl work create a mesmerizing effect. Designed for the bride who wants to shine on her special day.',
    price: 24999,
    discounted_price: 19999,
    discount_percentage: 20,
    category: 'traditional-wear',
    subcategory: 'wedding-collection',
    sku: 'PW-TRD-WED-001',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Rose Pink', hex: '#FF007F' },
      { name: 'Red', hex: '#CC0000' },
    ],
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80',
    ],
    stock: 5,
    rating: 5.0,
    review_count: 8,
    status: 'active',
    is_featured: true,
    is_new_arrival: false,
    is_bestseller: false,
    fabric: 'Silk with Tulle',
    fit: 'Custom Fit Available',
    care_instructions: 'Professional dry clean only. Store in garment bag.',
    created_at: '2026-09-01T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-20',
    name: 'Handloom Traditional Set',
    slug: 'handloom-traditional-set',
    description: 'Artisan handloom traditional set supporting local weavers. Heritage meets modern style.',
    detailed_description: 'This beautiful traditional set is crafted from handloom fabric by skilled artisans. The kurta features hand-block printed motifs with a matching dupatta. Each piece is unique, celebrating the rich textile heritage of Indian handloom traditions. Perfect for cultural events and temple visits.',
    price: 3299,
    discounted_price: 2799,
    discount_percentage: 15,
    category: 'traditional-wear',
    subcategory: 'traditional-sets',
    sku: 'PW-TRD-SET-001',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Indigo', hex: '#4B0082' },
      { name: 'Turmeric', hex: '#E8A317' },
    ],
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80',
    ],
    stock: 25,
    rating: 4.6,
    review_count: 44,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Handloom Cotton',
    fit: 'Regular Fit',
    care_instructions: 'Hand wash cold with mild detergent. Dry in shade.',
    created_at: '2026-11-01T10:00:00Z',
    updated_at: '2026-11-20T10:00:00Z',
  },
  // ---- SEASONAL COLLECTION ----
  {
    id: 'prod-21',
    name: 'Breezy Tiered Maxi — Summer Sky',
    slug: 'breezy-tiered-maxi-summer-sky',
    description: 'A lightweight tiered maxi dress for sunny summer days. Pure, effortless charm.',
    detailed_description: 'This breezy tiered maxi dress is the ultimate summer essential. The lightweight cotton voile, adjustable spaghetti straps, and flowing tiers create a romantic silhouette. The soft sky blue colour evokes sunny beach days and tropical getaways.',
    price: 2199,
    discounted_price: 1699,
    discount_percentage: 23,
    category: 'seasonal-collection',
    subcategory: 'summer-collection',
    sku: 'PW-SEA-SUM-001',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sky Blue', hex: '#87CEEB' },
      { name: 'Sunset Coral', hex: '#FF6F61' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    stock: 45,
    rating: 4.5,
    review_count: 93,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Cotton Voile',
    fit: 'Relaxed Fit',
    care_instructions: 'Machine wash cold. Hang dry.',
    created_at: '2026-11-05T10:00:00Z',
    updated_at: '2026-11-22T10:00:00Z',
  },
  {
    id: 'prod-22',
    name: 'Wool-Blend Trench Coat — Camel',
    slug: 'wool-blend-trench-coat-camel',
    description: 'A sophisticated wool-blend trench coat in classic camel. Winter warmth meets timeless style.',
    detailed_description: 'This beautifully tailored trench coat is crafted from a premium wool blend for warmth without bulk. The classic camel colour, wide lapels, waist belt, and deep pockets make it a timeless investment piece. Layer it over kurtis, dresses, or casual wear for a polished winter look.',
    price: 5999,
    discounted_price: 4799,
    discount_percentage: 20,
    category: 'seasonal-collection',
    subcategory: 'winter-collection',
    sku: 'PW-SEA-WIN-001',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Charcoal', hex: '#292929' },
    ],
    images: [
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    ],
    stock: 15,
    rating: 4.8,
    review_count: 37,
    status: 'active',
    is_featured: true,
    is_new_arrival: false,
    is_bestseller: false,
    fabric: 'Wool-Polyester Blend',
    fit: 'Regular Fit',
    care_instructions: 'Dry clean only.',
    created_at: '2026-10-15T10:00:00Z',
    updated_at: '2026-11-10T10:00:00Z',
  },
  // ---- ADDITIONAL PRODUCTS ----
  {
    id: 'prod-23',
    name: 'Printed A-Line Kurti — Garden',
    slug: 'printed-a-line-kurti-garden',
    description: 'A vibrant garden-print A-line kurti. Fresh, feminine, and flattering.',
    detailed_description: 'This charming A-line kurti features a beautiful garden-inspired print on soft cotton. The flattering A-line silhouette, three-quarter sleeves, and notched neckline make it a versatile everyday piece. Pair with leggings or jeans for a smart-casual look.',
    price: 1499,
    discounted_price: 1099,
    discount_percentage: 27,
    category: 'ethnic-wear',
    subcategory: 'kurtis',
    sku: 'PW-ETH-KRT-002',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Teal', hex: '#008080' },
      { name: 'Mustard', hex: '#FFDB58' },
    ],
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    ],
    stock: 60,
    rating: 4.3,
    review_count: 104,
    status: 'active',
    is_featured: false,
    is_new_arrival: false,
    is_bestseller: true,
    fabric: '100% Cotton',
    fit: 'A-Line',
    care_instructions: 'Machine wash cold. Iron on medium heat.',
    created_at: '2026-08-01T10:00:00Z',
    updated_at: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-24',
    name: 'Pleated Midi Skirt — Metallic',
    slug: 'pleated-midi-skirt-metallic',
    description: 'A shimmering pleated midi skirt with metallic finish. Party season essential.',
    detailed_description: 'This stunning pleated midi skirt features a mesmerizing metallic finish that catches the light beautifully. The accordion pleats create elegant movement, while the elastic waistband ensures comfort. Style with a simple top or blouse to let the skirt shine.',
    price: 1999,
    discounted_price: 1599,
    discount_percentage: 20,
    category: 'western-wear',
    subcategory: 'skirts',
    sku: 'PW-WST-SKT-001',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Gold', hex: '#FFD700' },
      { name: 'Silver', hex: '#C0C0C0' },
      { name: 'Rose Gold', hex: '#B76E79' },
    ],
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    ],
    stock: 30,
    rating: 4.5,
    review_count: 55,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Metallic Pleated Fabric',
    fit: 'Regular Fit',
    care_instructions: 'Hand wash cold. Hang dry. Do not iron.',
    created_at: '2026-11-10T10:00:00Z',
    updated_at: '2026-11-25T10:00:00Z',
  },
  {
    id: 'prod-25',
    name: 'Embroidered Saree — Ocean Dream',
    slug: 'embroidered-saree-ocean-dream',
    description: 'A luxurious embroidered saree in ocean-inspired tones. Six yards of pure elegance.',
    detailed_description: 'This exquisite saree features delicate embroidery in oceanic blues and greens on premium georgette fabric. The saree comes with a pre-stitched blouse and petticoat for easy draping. The subtle shimmer and flowing fabric make it perfect for evening events, receptions, and festive occasions.',
    price: 4499,
    discounted_price: 3599,
    discount_percentage: 20,
    category: 'ethnic-wear',
    subcategory: 'sarees',
    sku: 'PW-ETH-SRE-001',
    sizes: ['Free Size'],
    colors: [
      { name: 'Ocean Blue', hex: '#4F84C4' },
      { name: 'Emerald', hex: '#50C878' },
    ],
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80',
    ],
    stock: 18,
    rating: 4.7,
    review_count: 31,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Georgette',
    fit: 'Free Size (5.5m with blouse)',
    care_instructions: 'Dry clean recommended.',
    created_at: '2026-11-08T10:00:00Z',
    updated_at: '2026-11-24T10:00:00Z',
  },
  {
    id: 'prod-26',
    name: 'Lace Cocktail Dress — Blush',
    slug: 'lace-cocktail-dress-blush',
    description: 'A romantic lace cocktail dress in soft blush. Perfect for celebrations and date nights.',
    detailed_description: 'This enchanting cocktail dress features intricate lace overlay on a smooth satin lining. The fit-and-flare silhouette, scalloped hem, and delicate cap sleeves create a romantic and feminine look. Ideal for weddings, cocktail parties, and special date nights.',
    price: 3499,
    discounted_price: 2799,
    discount_percentage: 20,
    category: 'party-wear',
    subcategory: 'party-dresses',
    sku: 'PW-PTY-DRS-002',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Blush', hex: '#FFB6C1' },
      { name: 'Ivory', hex: '#FFFFF0' },
    ],
    images: [
      'https://images.unsplash.com/photo-1518577915332-c2a19f149a75?w=600&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
    ],
    stock: 20,
    rating: 4.8,
    review_count: 47,
    status: 'active',
    is_featured: false,
    is_new_arrival: false,
    is_bestseller: true,
    fabric: 'Lace over Satin',
    fit: 'Fit and Flare',
    care_instructions: 'Dry clean only.',
    created_at: '2026-09-20T10:00:00Z',
    updated_at: '2026-11-05T10:00:00Z',
  },
  {
    id: 'prod-27',
    name: 'Cotton Linen Casual Dress — Olive',
    slug: 'cotton-linen-casual-dress-olive',
    description: 'An easy-breezy cotton linen dress in earthy olive. The ultimate comfort-meets-style piece.',
    detailed_description: 'This laid-back cotton linen dress is designed for effortless style. The relaxed fit, side pockets, and natural fabric make it perfect for warm days and casual outings. The earthy olive tone pairs beautifully with sandals and minimal accessories.',
    price: 1799,
    discounted_price: 1399,
    discount_percentage: 22,
    category: 'casual-wear',
    subcategory: 'everyday-dresses',
    sku: 'PW-CAS-DRS-002',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Olive', hex: '#808000' },
      { name: 'Rust', hex: '#B7410E' },
    ],
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
      'https://images.unsplash.com/photo-1521577352947-9bb58764b69a?w=600&q=80',
    ],
    stock: 42,
    rating: 4.4,
    review_count: 68,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Cotton-Linen Blend',
    fit: 'Relaxed Fit',
    care_instructions: 'Machine wash cold. Hang dry. Iron while slightly damp.',
    created_at: '2026-11-12T10:00:00Z',
    updated_at: '2026-11-25T10:00:00Z',
  },
  {
    id: 'prod-28',
    name: 'Summer Floral Wrap Top',
    slug: 'summer-floral-wrap-top',
    description: 'A fresh floral wrap top for sunny days. Light, vibrant, and effortlessly stylish.',
    detailed_description: 'This beautiful wrap top features a watercolour floral print on lightweight viscose fabric. The adjustable wrap closure flatters every figure, while the flutter sleeves add a feminine touch. Style with jeans, shorts, or a skirt for a complete summer look.',
    price: 1199,
    discounted_price: 899,
    discount_percentage: 25,
    category: 'seasonal-collection',
    subcategory: 'summer-collection',
    sku: 'PW-SEA-SUM-002',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Floral Multi', hex: '#FF69B4' },
      { name: 'Blue Floral', hex: '#6495ED' },
    ],
    images: [
      'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80',
      'https://images.unsplash.com/photo-1521577352947-9bb58764b69a?w=600&q=80',
    ],
    stock: 50,
    rating: 4.3,
    review_count: 79,
    status: 'active',
    is_featured: false,
    is_new_arrival: true,
    is_bestseller: false,
    fabric: 'Viscose',
    fit: 'Regular Fit',
    care_instructions: 'Machine wash cold. Lay flat to dry.',
    created_at: '2026-11-14T10:00:00Z',
    updated_at: '2026-11-26T10:00:00Z',
  },
];

// ============================================================
// BLOG POSTS
// ============================================================
export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Top 10 Ethnic Wear Trends for the Festive Season',
    slug: 'top-10-ethnic-wear-trends-festive-season',
    excerpt: 'Discover the top ethnic wear trends this festive season — modern anarkalis, handloom weaves, pastel kurtas, and statement dupattas.',
    content: `
## The Festive Season Is Here — And So Is Fresh Ethnic Fashion

The festive season brings with it a renewed love for ethnic fashion. This year, the trends are all about blending tradition with modernity, comfort with glamour, and heritage with sustainability.

### 1. Modern Anarkalis with Contemporary Cuts
Gone are the days of heavy, cumbersome anarkalis. The modern version features streamlined silhouettes, asymmetric hemlines, and minimal embroidery that speaks volumes.

### 2. Sustainable Handloom Fashion
Handloom fabrics are taking centre stage. From Chanderi silks to Banarasi weaves, conscious consumers are choosing fabrics that support local artisans while looking effortlessly elegant.

### 3. Pastel Ethnic Wear
Soft pastels — think lavender, mint, blush, and powder blue — are replacing the traditional bold reds and golds. These muted tones offer a fresh, modern take on festive dressing.

### 4. Statement Dupattas
The dupatta is no longer just an accessory — it is the statement. Heavily embroidered, hand-painted, and block-printed dupattas are being paired with simple kurtas for a balanced look.

### 5. Fusion Silhouettes
Indo-western fusion continues to evolve. Think kurtas with pant suits, cape-style blouses with lehengas, and jacket-style kurtas that bridge the gap between ethnic and contemporary.

### 6. Rich Velvet Textures
Velvet is back in a big way. Velvet kurtas, dupattas, and lehenga blouses add an instant touch of luxury and are perfect for evening celebrations.

### 7. Metallic Accents
Subtle metallic threads, zari work, and shimmer details are adding a festive glow without overwhelming the outfit. The key is in the restraint.

### 8. Comfort-First Fabrics
Cotton, mulmul, and linen are being dressed up for festive occasions. Comfort does not have to mean casual — these fabrics can be just as celebratory.

### 9. Colour-Blocked Ethnic Wear
Bold colour-blocking is making its way into ethnic fashion. Think contrasting blouse and lehenga combinations, or multi-toned kurta sets.

### 10. Minimalist Embroidery
Less is more. Delicate, strategically placed embroidery — a beautiful border, a small motif, or tasteful threadwork — is the hallmark of refined festive fashion.

---

*At POWER, our festive collection embraces these trends while staying true to our philosophy of confident, comfortable, and stylish fashion. Explore our latest ethnic wear collection today.*
    `,
    featured_image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80',
    author: 'POWER Editorial',
    category: 'Ethnic Fashion',
    tags: ['ethnic wear', 'festive fashion', 'trends', 'traditional wear'],
    is_published: true,
    published_at: '2026-11-15T10:00:00Z',
    created_at: '2026-11-10T10:00:00Z',
    updated_at: '2026-11-15T10:00:00Z',
  },
  {
    id: 'blog-2',
    title: '7 Ways to Style a White Shirt — From Office to Evening',
    slug: '7-ways-to-style-a-white-shirt',
    excerpt: 'The white shirt is a wardrobe essential. Learn seven creative ways to style it for every occasion, from corporate meetings to dinner dates.',
    content: `
## The White Shirt: Your Most Versatile Wardrobe Piece

A white shirt is not just a basic — it is a blank canvas for endless style possibilities. Here are seven ways to transform this wardrobe hero.

### 1. Classic Corporate
Tuck a crisp white shirt into high-waisted tailored trousers, add a structured blazer, and finish with pointed-toe heels. Confidence dressing at its finest.

### 2. Weekend Casual
Tie the front into a knot, pair with high-rise jeans and white sneakers. Add gold hoops for a touch of polish.

### 3. Boho Chic
Layer over a flowy maxi skirt, leave unbuttoned over a camisole, and add leather sandals and layered necklaces. Effortless and free-spirited.

### 4. Evening Glamour
Tuck into a metallic pleated midi skirt, add statement earrings and strappy heels. The contrast of casual and glamorous is irresistible.

### 5. Smart Casual
Roll up the sleeves, layer under a knit vest, and pair with chinos and loafers. Polished without trying too hard.

### 6. Ethnic Fusion
Wear as a modern blouse with a printed skirt or pair with a silk dupatta and palazzos for an unexpected ethnic twist.

### 7. Date Night
Opt for a slightly sheer version, tuck into leather or satin trousers, and add killer heels. Understated seduction.

---

*Explore our collection of premium shirts and tops at POWER — designed for women who define their own style.*
    `,
    featured_image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    author: 'POWER Editorial',
    category: 'Styling Tips',
    tags: ['styling', 'white shirt', 'fashion tips', 'outfit ideas'],
    is_published: true,
    published_at: '2026-11-10T10:00:00Z',
    created_at: '2026-11-05T10:00:00Z',
    updated_at: '2026-11-10T10:00:00Z',
  },
  {
    id: 'blog-3',
    title: 'The Ultimate Guide to Building a Capsule Wardrobe',
    slug: 'ultimate-guide-capsule-wardrobe',
    excerpt: 'Simplify your style with a capsule wardrobe. Learn how to curate a collection of versatile pieces that mix and match effortlessly.',
    content: `
## Less Is More: Why a Capsule Wardrobe Changes Everything

A capsule wardrobe is a curated collection of timeless, versatile pieces that work together seamlessly. It simplifies your daily dressing, reduces decision fatigue, and helps you invest in quality over quantity.

### What Is a Capsule Wardrobe?
A capsule wardrobe typically consists of 30 to 40 key pieces — including tops, bottoms, dresses, outerwear, and accessories — that can be mixed and matched to create dozens of outfits.

### The Essential Pieces

**Tops (8-10 pieces):**
- 2-3 basic t-shirts (white, black, neutral)
- 2 button-down shirts
- 2-3 blouses or dressy tops
- 1 lightweight sweater or cardigan

**Bottoms (5-6 pieces):**
- 2 pairs of jeans (dark and light wash)
- 1 pair of tailored trousers
- 1 pair of casual pants
- 1 skirt (midi or A-line)

**Dresses (3-4 pieces):**
- 1 casual day dress
- 1 wrap dress
- 1 little black dress
- 1 occasion dress

**Outerwear (2-3 pieces):**
- 1 blazer
- 1 casual jacket
- 1 winter coat

### Tips for Building Your Capsule
1. **Stick to a colour palette.** Choose 3-4 base colours and 2-3 accent colours.
2. **Invest in quality basics.** These are the pieces you wear most — they should fit well and last.
3. **Choose versatile pieces.** Every item should work with at least 3 other pieces.
4. **Add personality through accessories.** Scarves, jewellery, bags, and shoes can transform any outfit.

---

*POWER's collections are designed with capsule wardrobes in mind. Explore our timeless, versatile pieces that form the foundation of confident dressing.*
    `,
    featured_image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    author: 'POWER Editorial',
    category: 'Fashion Trends',
    tags: ['capsule wardrobe', 'minimalism', 'sustainable fashion', 'wardrobe basics'],
    is_published: true,
    published_at: '2026-11-05T10:00:00Z',
    created_at: '2026-10-30T10:00:00Z',
    updated_at: '2026-11-05T10:00:00Z',
  },
  {
    id: 'blog-4',
    title: 'Western Wear for Indian Summers: Stay Cool and Stylish',
    slug: 'western-wear-indian-summers',
    excerpt: 'Beat the Indian summer heat in style with breathable cotton, linen, and rayon western wear — silhouettes, colours, and outfit tips.',
    content: `
## Dressing for Indian Summers: Fashion That Beats the Heat

Indian summers can be intense, but that does not mean you have to sacrifice style for comfort. The right fabric, silhouette, and colour choices can keep you cool while looking effortlessly chic.

### Fabrics That Breathe
- **Cotton:** The ultimate summer fabric. Breathable, absorbent, and endlessly versatile.
- **Linen:** Naturally cool and textured. Perfect for a relaxed, sophisticated look.
- **Rayon:** Lightweight and flowy. Great for printed tops and dresses.
- **Viscose:** Soft, smooth, and excellent for draping.

### Silhouettes to Embrace
- **Loose fits:** Avoid tight clothing that traps heat. Embrace relaxed, flowing silhouettes.
- **A-line dresses:** Flattering and breezy, they allow air circulation.
- **Wide-leg pants:** Comfortable and stylish — the perfect alternative to fitted trousers.
- **Off-shoulder and cold-shoulder tops:** Show a little skin tastefully while staying cool.

### Colours for Summer
Opt for lighter shades that reflect heat rather than absorb it:
- Whites and off-whites
- Pastels (lavender, mint, peach)
- Soft yellows and sky blues
- Earth tones (sand, beige, sage)

### Summer Styling Tips
1. **Layer minimally** — a light kimono or sheer cardigan is enough.
2. **Accessorize wisely** — oversized sunglasses, straw bags, and minimal gold jewellery.
3. **Choose natural fabrics** — your skin will thank you.
4. **Invest in breathable footwear** — open-toe sandals and espadrilles.

---

*Explore POWER's summer collection — designed for women who want to stay cool, comfortable, and undeniably stylish.*
    `,
    featured_image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    author: 'POWER Editorial',
    category: 'Western Fashion',
    tags: ['summer fashion', 'western wear', 'Indian summer', 'style guide'],
    is_published: true,
    published_at: '2026-10-28T10:00:00Z',
    created_at: '2026-10-20T10:00:00Z',
    updated_at: '2026-10-28T10:00:00Z',
  },
  {
    id: 'blog-5',
    title: '5 Outfit Ideas for a Weekend Brunch',
    slug: '5-outfit-ideas-weekend-brunch',
    excerpt: 'Planning brunch but cannot decide what to wear? Here are five effortlessly chic outfit ideas for every kind of brunch date.',
    content: `
## Brunch-Ready: 5 Outfit Ideas for Your Next Weekend Outing

Brunch is that perfect sweet spot between casual and dressed up. Here are five outfit ideas that strike the right balance.

### 1. The Floral Midi Dress
A printed midi dress is brunch perfection. Choose a floral or abstract print, add white sneakers for a casual vibe or strappy sandals for a dressier look.

### 2. Linen Co-ord Set
A matching linen top and trouser set looks put-together without trying too hard. Earthy tones like beige, olive, or terracotta work beautifully.

### 3. Denim and Blouse
A classic combination that never goes wrong. Pair your favourite jeans with a pretty blouse — ruffles, puff sleeves, or a simple wrap style all work beautifully.

### 4. Relaxed Jumpsuit
One piece, zero effort. A relaxed jumpsuit in a solid colour is easy, chic, and perfect for brunch. Add a belt to define the waist and accessorize with statement earrings.

### 5. Skirt and Tee
Style a midi or maxi skirt with a tucked-in graphic tee or basic white T-shirt. Add a crossbody bag and sunglasses for that effortless weekend energy.

### Brunch Accessory Essentials
- Oversized sunglasses
- A structured tote or crossbody bag
- Minimal gold jewellery
- Comfortable yet stylish footwear

---

*Shop POWER's weekend-ready collection and find your perfect brunch outfit today.*
    `,
    featured_image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=800&q=80',
    author: 'POWER Editorial',
    category: 'Outfit Inspiration',
    tags: ['brunch outfit', 'weekend style', 'casual fashion', 'outfit ideas'],
    is_published: true,
    published_at: '2026-10-20T10:00:00Z',
    created_at: '2026-10-15T10:00:00Z',
    updated_at: '2026-10-20T10:00:00Z',
  },
  {
    id: 'blog-6',
    title: 'How to Transition Your Wardrobe from Summer to Winter',
    slug: 'transition-wardrobe-summer-to-winter',
    excerpt: 'As the seasons change, so should your wardrobe. Learn smart layering tips and transitional pieces that take you from summer to winter seamlessly.',
    content: `
## Seasonal Shift: Transitioning Your Wardrobe with Style

The change from summer to winter does not have to mean a complete wardrobe overhaul. With a few smart additions and clever layering, you can transition seamlessly.

### The Art of Layering

Layering is the foundation of transitional dressing. The key is to build layers that can be added or removed as temperatures fluctuate throughout the day.

**Layer 1: The Base**
Start with a lightweight top — a cotton tee, a fitted turtleneck, or a silk camisole.

**Layer 2: The Middle**
Add warmth with a cardigan, lightweight sweater, or structured vest.

**Layer 3: The Outer**
Top it off with a jacket — a denim jacket for mild days, a trench coat for rain, or a wool coat for colder days.

### Key Transitional Pieces

1. **A trench coat** — The ultimate between-seasons jacket. Looks great over everything.
2. **Layerable knits** — Thin cardigans and sweaters that fit under coats.
3. **Ankle boots** — The bridge between sandals and winter boots.
4. **Scarves** — Lightweight scarves for early autumn; wool scarves for winter.
5. **Midi skirts with boots** — A combination that works from September through February.

### Colour Palette Transition
Move from summer's bright whites and pastels to autumn's earthy tones:
- Camel, burgundy, forest green, mustard, burnt orange
- Rich jewel tones: sapphire, emerald, ruby
- Classic neutrals: black, grey, cream

### Storage Tips
- **Wash and store** summer pieces in breathable garment bags.
- **Rotate, do not replace** — many summer pieces work with layers.
- **Invest in versatile pieces** that work across multiple seasons.

---

*POWER's seasonal collections are designed for seamless transitions. Explore our autumn-winter range and find your perfect layering companions.*
    `,
    featured_image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    author: 'POWER Editorial',
    category: 'Seasonal Fashion',
    tags: ['seasonal fashion', 'winter wardrobe', 'layering', 'style transition'],
    is_published: true,
    published_at: '2026-10-10T10:00:00Z',
    created_at: '2026-10-05T10:00:00Z',
    updated_at: '2026-10-10T10:00:00Z',
  },
];

// ============================================================
// TESTIMONIALS
// ============================================================
export const testimonials = [
  {
    id: 'test-1',
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    comment: 'POWER has completely changed how I shop for clothes. The quality is exceptional, and every piece makes me feel confident and stylish. Absolutely love the ethnic collection!',
    avatar: 'PS',
  },
  {
    id: 'test-2',
    name: 'Ananya Reddy',
    location: 'Hyderabad',
    rating: 5,
    comment: 'The fit and fabric quality exceeded my expectations. I ordered a kurta set for a family event and received so many compliments. Will definitely be ordering again!',
    avatar: 'AR',
  },
  {
    id: 'test-3',
    name: 'Meera Patel',
    location: 'Ahmedabad',
    rating: 4,
    comment: 'Beautiful designs that are both trendy and comfortable. The western wear collection is perfect for my work wardrobe. Fast delivery and great packaging too.',
    avatar: 'MP',
  },
  {
    id: 'test-4',
    name: 'Riya Kapoor',
    location: 'Delhi',
    rating: 5,
    comment: 'I am obsessed with the party wear collection! The sequin dress I ordered was even more gorgeous in person. POWER understands modern Indian women\'s fashion needs.',
    avatar: 'RK',
  },
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.category === categorySlug && p.status === 'active');
}

export function getProductsBySubcategory(subcategorySlug: string): Product[] {
  return products.filter(p => p.subcategory === subcategorySlug && p.status === 'active');
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.is_featured && p.status === 'active');
}

export function getNewArrivals(): Product[] {
  return products.filter(p => p.is_new_arrival && p.status === 'active');
}

export function getBestSellers(): Product[] {
  return products.filter(p => p.is_bestseller && p.status === 'active');
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(b => b.slug === slug);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function calculateDiscount(price: number, discountedPrice: number): number {
  return Math.round(((price - discountedPrice) / price) * 100);
}
