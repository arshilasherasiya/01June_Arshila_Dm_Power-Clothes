# POWER CLOTHES — SEO, Analytics, Social Media & Google Business Profile Setup Guide

This guide covers post-deployment configuration for Google Search Console, Google Analytics 4, Google Tag Manager, Google Ads, Facebook/Instagram brand profiles, and Google Business Profile.

---

## 1. Google Search Console Verification & Indexing

### Option A: Domain Verification (Recommended for Full Domain Coverage)
1. Open [Google Search Console](https://search.google.com/search-console) and add a **Domain** property (e.g., `powerclothes.in`).
2. Copy the `TXT` DNS record provided by Google.
3. Add the `TXT` record to your domain registrar or DNS provider (Cloudflare, GoDaddy, Namecheap, Netlify DNS).
4. Wait for DNS propagation (usually 5–30 minutes) and click **Verify**.

### Option B: URL Prefix Verification (HTML Meta Tag — Built-In Support)
1. In Google Search Console, choose **URL prefix** and enter your HTTPS URL (`https://powerclothes.in`).
2. Under **HTML tag**, copy only the `content="..."` token value (not the full `<meta>` tag).
3. Add it to your deployment environment variables:
   ```env
   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your_verification_token
   ```
4. Redeploy so Next.js injects `<meta name="google-site-verification" content="..." />` in the `<head>` of every page, then click **Verify** in Search Console.

### Sitemap Submission & URL Inspection
1. In Google Search Console, go to **Indexing → Sitemaps**.
2. Submit `sitemap.xml` (full URL: `https://your-domain/sitemap.xml`).
3. Verify `/robots.txt` (`https://your-domain/robots.txt`) and `/llms.txt` (`https://your-domain/llms.txt`) return `200 OK`.
4. Use **URL Inspection** to test `/` and key category/product URLs, then click **Request Indexing** after confirming live rendering.

---

## 2. Google Analytics 4 (GA4)

1. Create a GA4 Property and Web Data Stream in [Google Analytics](https://analytics.google.com/).
2. Copy your Measurement ID (`G-XXXXXXXXXX`).
3. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in your environment variables and redeploy.
4. Built-in Consent Mode v2 (`src/components/seo/CookieConsent.tsx`) defaults `analytics_storage` and `ad_storage` to `denied` until the visitor accepts via the cookie preferences banner.
5. Events wired in `src/lib/analytics.ts`:
   - `page_view` (automatic route navigation)
   - `view_item` (Product Detail page)
   - `view_item_list` (Category / Shop / New Arrivals pages)
   - `search` (Search overlay & quick searches)
   - `add_to_cart` & `remove_from_cart`
   - `begin_checkout` & `add_payment_info`
   - `purchase` (fires **only** on `/order-confirmation` after verified server order creation)

---

## 3. Google Tag Manager (GTM)

1. Create a Web Container in [Google Tag Manager](https://tagmanager.google.com/).
2. Copy the Container ID (`GTM-XXXXXXX`).
3. Set `NEXT_PUBLIC_GTM_CONTAINER_ID=GTM-XXXXXXX` in your environment variables.
4. The GTM script and `<noscript>` iframe are automatically included in `src/app/layout.tsx` when configured.

---

## 4. Google Ads Conversion Tracking & Remarketing

1. In Google Ads, create conversion actions for **Purchase**, **Add to Cart**, and **Begin Checkout**.
2. Copy your Conversion ID (`AW-XXXXXXXXXX`) and Purchase Conversion Label.
3. Set in environment variables:
   ```env
   NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID=AW-XXXXXXXXXX
   NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL=your_purchase_label
   ```
4. Remarketing tag configuration runs alongside `gtag('config', ADS_ID)` only when `ad_storage` / `ad_personalization` consent is granted.
5. Use Google Tag Assistant after deployment to verify that conversion tags do **not** fire prior to consent or before verified order confirmation.

---

## 5. Facebook & Instagram Business Presence Templates

Update placeholder URLs via `.env.local` (`NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_PINTEREST_URL`, `NEXT_PUBLIC_WHATSAPP_URL`) once accounts are live.

### Instagram Business Profile (`@power_.clothes`)
- **Profile Name:** POWER CLOTHES
- **Category:** Clothing Brand / Women's Clothing Store
- **Bio:**
  > STYLE YOUR POWER. DEFINE YOUR STYLE. ✨
  > Contemporary Indian Women's Fashion — Ethnic • Western • Party • Seasonal
  > Designed for confidence, comfort & individuality 🇮🇳
  > Shop online 👇 [Your Live Website URL]
- **Profile Image:** Use the crisp POWER square monogram (`src/app/icon.svg` exported as high-res PNG).
- **Content Strategy:**
  1. Lookbook Reels & Try-On styling transitions (1 piece, 3 ways)
  2. Ethnic Festive Craft spotlights (Kurtis, Anarkalis, Sarees)
  3. Office-to-Evening Western Capsule edits
  4. Seasonal fabric care & sizing guides

### Facebook Business Page (`POWER CLOTHES`)
- **Page Name:** POWER CLOTHES
- **Category:** Women's Clothing Store
- **Description:**
  > POWER CLOTHES is a modern Indian women's fashion brand celebrating confidence, individuality, comfort, and elegance. Explore thoughtfully crafted ethnic wear, western wear, casual staples, party wear, and seasonal collections.
- **Website Link:** Your deployed HTTPS domain.
- **Contact Details:** Update with your verified business email and support WhatsApp/phone once active.

---

## 6. Google Business Profile Eligibility & Setup Guidance

> **Important Eligibility Note:** Under Google Business Profile guidelines, pure online-only e-commerce stores **without** an in-person storefront or face-to-face customer service area are generally **not eligible** for a physical Google Business Profile listing. Do not fabricate a street address.

If POWER CLOTHES operates a physical boutique, studio, or showroom where customers visit in person during stated hours:
- **Business Name:** POWER CLOTHES
- **Primary Category:** Women's Clothing Store (or Clothing Store)
- **Business Description:** Contemporary Indian women's fashion brand offering ethnic wear, western wear, casual staples, party wear, traditional outfits, and seasonal collections.
- **Website URL:** Your live HTTPS URL
- **Contact Information:** Verified business phone and support email
- **Address / Service Area:** Enter only your real, verifiable physical boutique/studio address or eligible local service area, then complete Google's postcard/video verification.
