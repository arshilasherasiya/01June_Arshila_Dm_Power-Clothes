'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search, User, Heart, ShoppingBag, Menu, X,
  ChevronDown, ArrowRight, Shield, Instagram, Facebook
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useUIStore } from '@/store/useUIStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { categories } from '@/data';
import { siteConfig } from '@/config/site';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { SearchOverlay } from './SearchOverlay';
import { CartDrawer } from '../cart/CartDrawer';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop/all' },
  { name: 'New Arrivals', href: '/new-arrivals' },
  {
    name: 'Categories',
    href: '/shop/all',
    children: categories.map((c) => ({
      name: c.name,
      href: `/shop/${c.slug}`,
      description: c.description.slice(0, 62) + '...',
      subcategories: c.subcategories || [],
    })),
  },
  { name: 'Collections', href: '/collections' },
  { name: 'Blog', href: '/blog' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const mounted = useHasMounted();
  const {
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
    toggleSearch,
    isSearchOpen,
    isCartDrawerOpen,
    toggleCartDrawer,
  } = useUIStore();
  const rawItemCount = useCartStore((s) => s.getItemCount());
  const rawWishlistCount = useWishlistStore((s) => s.items.length);

  const itemCount = mounted ? rawItemCount : 0;
  const wishlistCount = mounted ? rawWishlistCount : 0;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    closeMobileMenu();
    setActiveDropdown(null);
  }, [pathname, closeMobileMenu]);

  const isHome = pathname === '/';
  const isTransparent = !scrolled && isHome && !isMobileMenuOpen;

  const headerBg = isTransparent
    ? 'bg-gradient-to-b from-black/55 to-transparent text-white'
    : 'bg-white/95 backdrop-blur-md shadow-soft text-charcoal';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}>
        {/* Top announcement bar */}
        <div className="bg-primary text-white text-center py-1.5 px-4 text-[11px] tracking-[0.2em] font-body uppercase">
          Free Shipping Above ₹999 &nbsp;|&nbsp; Use Code <span className="text-rose-200 font-semibold">POWER10</span> for 10% Off
        </div>

        <div className="container-custom section-padding">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu toggle */}
            <button
              onClick={toggleMobileMenu}
              className={`lg:hidden p-2 -ml-2 transition-colors ${isTransparent ? 'text-white' : 'text-charcoal'}`}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <BrandLogo variant={isTransparent ? 'light' : 'dark'} />

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href));

                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => link.children && setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center gap-1 px-2.5 xl:px-3 py-2 text-sm font-medium tracking-wide transition-colors ${
                        isActive
                          ? isTransparent
                            ? 'text-rose-200'
                            : 'text-rose'
                          : isTransparent
                            ? 'text-white/90 hover:text-rose-200'
                            : 'text-charcoal hover:text-rose'
                      }`}
                    >
                      {link.name}
                      {link.children && <ChevronDown size={14} />}
                    </Link>

                    {/* Mega Dropdown */}
                    {link.children && activeDropdown === link.name && (
                      <div className="absolute top-full -left-24 w-[640px] bg-white text-charcoal shadow-elevated rounded-xl p-6 grid grid-cols-2 gap-4 animate-fade-in border border-beige-200">
                        {link.children.map((child) => (
                          <div key={child.name} className="group p-2 rounded-lg hover:bg-beige-50 transition-colors">
                            <Link
                              href={child.href}
                              className="flex items-center justify-between font-medium text-sm text-charcoal group-hover:text-rose transition-colors"
                            >
                              <span>{child.name}</span>
                              <ArrowRight size={14} className="text-primary-300 group-hover:text-rose transition-colors" />
                            </Link>
                            {child.subcategories.length > 0 && (
                              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5">
                                {child.subcategories.slice(0, 4).map((sub) => (
                                  <Link
                                    key={sub.id}
                                    href={`/shop/${child.href.replace('/shop/', '')}?sub=${sub.slug}`}
                                    className="text-xs text-primary-500 hover:text-rose transition-colors"
                                  >
                                    {sub.name}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-1 md:gap-2">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:inline-flex p-1.5 transition-colors ${isTransparent ? 'text-white/90 hover:text-rose-200' : 'text-charcoal hover:text-rose'}`}
                aria-label="Follow POWER CLOTHES on Instagram"
                title="Instagram (@power_.clothes)"
              >
                <Instagram size={18} />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:inline-flex p-1.5 transition-colors ${isTransparent ? 'text-white/90 hover:text-rose-200' : 'text-charcoal hover:text-rose'}`}
                aria-label="Follow POWER CLOTHES on Facebook"
                title="Facebook Page"
              >
                <Facebook size={18} />
              </a>
              <span
                className={`hidden sm:inline-block w-px h-4 mx-0.5 ${isTransparent ? 'bg-white/25' : 'bg-beige-300'}`}
                aria-hidden="true"
              />
              <button
                onClick={toggleSearch}
                className={`p-2 transition-colors ${isTransparent ? 'text-white hover:text-rose-200' : 'text-charcoal hover:text-rose'}`}
                aria-label="Search products"
              >
                <Search size={20} />
              </button>
              <Link
                href="/account"
                className={`p-2 transition-colors hidden sm:block ${isTransparent ? 'text-white hover:text-rose-200' : 'text-charcoal hover:text-rose'}`}
                aria-label="My Account"
              >
                <User size={20} />
              </Link>
              <Link
                href="/wishlist"
                className={`p-2 transition-colors relative ${isTransparent ? 'text-white hover:text-rose-200' : 'text-charcoal hover:text-rose'}`}
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                onClick={toggleCartDrawer}
                className={`p-2 transition-colors relative ${isTransparent ? 'text-white hover:text-rose-200' : 'text-charcoal hover:text-rose'}`}
                aria-label="Shopping Bag"
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-rose text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[5.75rem] bottom-0 bg-white text-charcoal z-40 overflow-y-auto animate-fade-in border-t border-beige-200">
            <nav className="p-6 space-y-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.children ? (
                    <div>
                      <button
                        onClick={() =>
                          setActiveDropdown(activeDropdown === link.name ? null : link.name)
                        }
                        className="flex items-center justify-between w-full py-3 text-base font-medium text-charcoal"
                      >
                        {link.name}
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {activeDropdown === link.name && (
                        <div className="pl-4 space-y-2 pb-3">
                          {link.children.map((child) => (
                            <div key={child.name}>
                              <Link
                                href={child.href}
                                className="block py-1.5 text-sm font-medium text-charcoal hover:text-rose transition-colors"
                              >
                                {child.name}
                              </Link>
                              {child.subcategories.length > 0 && (
                                <div className="pl-3 flex flex-wrap gap-x-3 gap-y-1">
                                  {child.subcategories.map((sub) => (
                                    <Link
                                      key={sub.id}
                                      href={`/shop/${child.href.replace('/shop/', '')}?sub=${sub.slug}`}
                                      className="text-xs text-primary-500 hover:text-rose py-0.5"
                                    >
                                      {sub.name}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className={`block py-3 text-base font-medium transition-colors ${
                        pathname === link.href ? 'text-rose' : 'text-charcoal hover:text-rose'
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-6 border-t border-beige-200 space-y-2">
                <Link href="/account" className="flex items-center gap-3 py-2.5 text-charcoal hover:text-rose">
                  <User size={18} /> My Account
                </Link>
                <Link href="/wishlist" className="flex items-center gap-3 py-2.5 text-charcoal hover:text-rose">
                  <Heart size={18} /> Wishlist ({wishlistCount})
                </Link>
                <Link href="/admin" rel="nofollow" className="flex items-center gap-3 py-2.5 text-primary-500 hover:text-rose text-sm">
                  <Shield size={16} /> Admin Portal
                </Link>
                <div className="pt-3 mt-2 border-t border-beige-200">
                  <p className="text-[11px] uppercase tracking-widest text-primary-400 font-semibold mb-2.5">
                    Follow Us
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-beige-100 text-charcoal hover:bg-rose hover:text-white text-xs font-medium transition-colors"
                      aria-label="Follow POWER CLOTHES on Instagram"
                    >
                      <Instagram size={15} /> Instagram
                    </a>
                    <a
                      href={siteConfig.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-beige-100 text-charcoal hover:bg-rose hover:text-white text-xs font-medium transition-colors"
                      aria-label="Follow POWER CLOTHES on Facebook"
                    >
                      <Facebook size={15} /> Facebook
                    </a>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>

      {isSearchOpen && <SearchOverlay />}
      {isCartDrawerOpen && <CartDrawer />}
    </>
  );
}
