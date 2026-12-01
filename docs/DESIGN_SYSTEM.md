# POWER CLOTHES — Design System Specification

## 1. Color Palette
- **Primary (Deep Black)**: `#171717` (`bg-primary`, `text-primary`) — Primary CTAs, header announcement bar, footer, high-contrast headings.
- **Secondary (Ivory)**: `#FFFFF0` (`bg-ivory`) — Highlighted editorial sections and luxury contrast bands.
- **Background (Soft Beige)**: `#F5F0E8` (`bg-beige`) — Primary storefront page canvas.
- **Accent (Soft Rose Gold)**: `#B76E79` (`bg-rose`, `text-rose`) — Brand highlights, badges, active links, hover accents.
- **Neutral (Pure White)**: `#FFFFFF` (`bg-white`) — Product cards, input surfaces, modals, drawers.
- **Text (Dark Charcoal)**: `#292929` (`text-charcoal`) — Default readable body copy.

## 2. Typography Scale
- **Headings**: `Playfair Display` (`--font-heading`, `font-heading`)
  - Display XL: `4.5rem` (72px), line-height `1.1`
  - Display: `3.5rem` (56px), line-height `1.1`
  - H1: `2.5rem` (40px), line-height `1.2`
  - H2: `2rem` (32px), line-height `1.3`
  - H3: `1.5rem` (24px), line-height `1.4`
  - H4: `1.25rem` (20px), line-height `1.5`
- **Body**: `Inter` (`--font-body`, `font-body`) — `1.125rem` (lg), `1rem` (base), `0.875rem` (sm), `0.75rem` (caption).
- **Editorial Accent**: `Cormorant Garamond` (`--font-accent`, `font-accent`).

## 3. Components & Tokens
- **Buttons**: `.btn-primary`, `.btn-secondary`, `.btn-rose`, `.btn-ghost` (`src/styles/globals.css`, `src/components/ui/Button.tsx`).
- **Inputs**: `.input-field` (`src/styles/globals.css`, `src/components/ui/Input.tsx`).
- **Product Cards**: `src/components/product/ProductCard.tsx` with 3:4 portrait aspect ratio, hover secondary image swap, inline size selector, wishlist toggle, and discount/status badges.
- **Navigation**: `src/components/layout/Header.tsx` sticky header with adaptive light/dark hero transparency, category mega-menu, search overlay, and cart drawer.
- **Spacing & Containers**: `.container-custom` (`max-w-[1440px]`), `.section-padding`, `.section-spacing`.
- **Border Radius**: `sm` (4px), `md` (8px), `lg` (12px), `xl` (16px), `2xl` (24px).
- **Shadows**: `shadow-soft`, `shadow-card`, `shadow-elevated`, `shadow-product`.
- **Icons**: `lucide-react` 16–24px stroke icons + custom SVG emblem (`src/components/ui/BrandLogo.tsx`).
- **Responsive Breakpoints**: `xs` (`375px`), `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`), `2xl` (`1536px`).
