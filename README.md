# POWER CLOTHES — Premium Women's Fashion E-Commerce Website

**STYLE YOUR POWER. DEFINE YOUR STYLE.**

A production-ready, full-stack women's fashion e-commerce platform built with Next.js App Router, TypeScript, Tailwind CSS, Supabase (PostgreSQL + Auth + Storage + Row Level Security), and Razorpay payment verification for the Indian market (`INR ₹`).

---

## Brand Identity & Design System

| Token | Value | Role |
| :--- | :--- | :--- |
| Primary | `#17100E` | Deep Espresso — buttons, headings, announcement & footer |
| Secondary | `#F8EDE4` | Warm Champagne Cream — editorial highlight sections |
| Background | `#FFF9F4` | Soft Silk Ivory — primary canvas |
| Accent | `#B87871` | Antique Rose Bronze — highlights, badges, active states |
| Neutral | `#FFFFFF` | Pure White — cards, forms, modals |
| Text | `#261C1A` | Deep Charcoal Umber — body copy |
| Typography | Cinzel + Playfair Display + Inter + Cormorant Garamond | Engraved display logo + editorial headings + readable UI copy |

---

## Key Features Implemented

- **Editorial Storefront (`/`)**: Full-width hero campaign, category showcase, 9 curated product sections (New Arrivals, Trending Now, Best Sellers, Featured Collections, Ethnic Fashion, Western Fashion, Party Wear, Seasonal Fashion, Special Offers), promotional split banners, brand story, customer testimonials, Instagram fashion gallery, and functional newsletter signup.
- **Catalog & Multi-Faceted Filtering (`/shop/[category]`, `/new-arrivals`, `/collections`, `/search`)**:
  - 6 main categories & 25 subcategories across 28 curated products.
  - Desktop filter sidebar + mobile filter drawer (category, product type, size, color, price range, discount, stock availability).
  - Sorting (Recommended, Newest Arrivals, Popularity, Price Low-to-High, Price High-to-Low) and Load More pagination.
- **Product Detail Page (`/product/[slug]`)**:
  - Multi-image gallery with hover zoom and full-screen lightbox.
  - Required size selection validation, color swatches, interactive Women's Size Guide popup (`XS`–`XXL` in inches & cm).
  - PIN code delivery check, fabric/fit/care accordions, Buy Now, Add to Cart, Wishlist, sticky mobile Add to Cart bar, customer reviews, Related Products, and Recently Viewed Products.
- **Shopping Cart, Wishlist & Checkout (`/wishlist`, `/cart`, `/checkout`, `/order-confirmation`)**:
  - Persistent cart & wishlist (Zustand + localStorage), inline variant editing, coupon codes (`POWER10`, `FESTIVE15`, `WELCOME200`), free shipping above ₹999.
  - Server-side price, stock, and Indian shipping address validation.
  - **Cash on Delivery (COD)** & **Razorpay (UPI / Online Payment)** with cryptographic HMAC-SHA256 verification (`POST /api/payment/verify`). Never simulates fake payments.
- **Protected Admin Dashboard (`/admin`)**:
  - Role-based authorization via Next.js Middleware + Supabase RLS (`profiles.role = 'admin'`).
  - Sales & revenue overview, low-stock alerts, full Product & Inventory CRUD + Supabase Storage image upload, Category management, Order status fulfillment, Customer list, Blog CRUD, Contact submissions inbox, and Live Integrations Status check.
- **Blog, About Us & Contact Us (`/blog`, `/blog/[slug]`, `/about`, `/contact`, `/policies`)**:
  - 6 SEO-friendly fashion articles across 6 categories with search, filtering, markdown rendering, social sharing, and related reading.
  - Contact form with client & server validation and DB storage.
- **SEO, Analytics & Consent**:
  - Dynamic `sitemap.xml`, `robots.txt`, `public/llms.txt`, canonical URLs, Open Graph, Twitter Cards, and JSON-LD structured data (`Organization`, `WebSite`, `Product`, `BreadcrumbList`, `Article`).
  - Google Analytics 4 e-commerce tracking, GTM container support, Google Ads conversion prep, Search Console verification meta tag, and Consent Mode v2 cookie banner.

---

## Project Setup

### 1. Install Dependencies.
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.local.example` to `.env.local` and fill in your credentials:
```bash
cp .env.local.example .env.local
```

### 3. Supabase Database & Auth Setup
1. Create a new project at [supabase.com](https://supabase.com/).
2. Open the **SQL Editor** in your Supabase Dashboard and execute [`supabase/schema.sql`](./supabase/schema.sql) to create all tables, Row Level Security policies, triggers, and Storage buckets.
3. Execute [`supabase/seed.sql`](./supabase/seed.sql) in the SQL Editor to populate all 6 categories, 25 subcategories, 28 sample products, and 6 blog posts.
4. Copy your Project URL, Anon Key, and Service Role Key into `.env.local`.
5. To grant admin dashboard access to your account, sign up on `/register`, then run in Supabase SQL Editor:
   ```sql
   UPDATE public.profiles SET role = 'admin' WHERE email = 'your-admin-email@example.com';
   ```

### 4. Razorpay Payment Gateway Setup (Optional for Online / UPI)
1. Create an account at [razorpay.com](https://razorpay.com/).
2. Generate Test or Live API keys (`Key ID` and `Key Secret`) and set `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in `.env.local`.
3. Cash on Delivery (COD) works out of the box without Razorpay keys; Online/UPI requires valid Razorpay credentials so real payments can be verified securely.

### 5. Run Locally
```bash
npm run dev
```
Visit `http://localhost:3000`.

---

## GitHub Repository Setup

```bash
git init
git add .
git commit -m "Initial commit: POWER CLOTHES full-stack e-commerce platform"
git branch -M main
git remote add origin https://github.com/arshilasherasiya/01June_Arshila_Dm_Power-Clothes.git
git push -u origin main
```

---

## Production Deployment Instructions.

Because POWER CLOTHES uses Next.js App Router SSR, Server Components, Middleware, and API Route Handlers (`/api/checkout`, `/api/payment/verify`, `/api/orders`, `/api/admin/*`, `/api/health`), deploy using **Node.js SSR support** (never static-only export).

### Option 1: Deploy to Render (Web Service / Blueprint)
`render.yaml` and `.node-version` (`22.12.0`) are preconfigured for Render's Node runtime (`healthCheckPath: /api/health`).
1. Push your code to GitHub (`https://github.com/arshilasherasiya/01June_Arshila_Dm_Power-Clothes`).
2. In Render Dashboard, click **New → Blueprint** (or **Web Service**), connect `arshilasherasiya/01June_Arshila_Dm_Power-Clothes`, and select `render.yaml`.
3. Build command: `npm ci --include=dev && npm run build` | Start command: `npm run start`.
4. Fill in optional secret environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, analytics keys) if connecting Supabase/Razorpay. Contact info, Google Map, GMB, Instagram, and Facebook defaults are already included.
5. Render automatically provisions SSL/HTTPS and triggers `/api/health` verification.

### Option 3: Deploy to Railway
`railway.json` is preconfigured for Nixpacks SSR builds.
1. Push your code to GitHub..
2. In Railway, click **New Project → Deploy from GitHub repo**.
3. Railway detects `railway.json` (`npm ci && npm run build` and `npm run start`).
4. Add your environment variables under **Variables** and generate a public domain under **Settings → Networking** (HTTPS included automatically).

---

## Additional Documentation
- See [`docs/SEO_AND_MARKETING_SETUP.md`](./docs/SEO_AND_MARKETING_SETUP.md) for Google Search Console verification, GA4, GTM, Google Ads, Facebook/Instagram Business Presence, and Google Business Profile setup instructions.
