import Link from 'next/link';
import { Instagram, Facebook, MessageCircle, Mail, Phone, MapPin, Bookmark } from 'lucide-react';
import { categories } from '@/data';
import { siteConfig } from '@/config/site';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { NewsletterForm } from './NewsletterForm';

const quickLinks = [
  { name: 'Shop All', href: '/shop/all' },
  { name: 'New Arrivals', href: '/new-arrivals' },
  { name: 'Best Sellers', href: '/best-sellers' },
  { name: 'Collections', href: '/collections' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
  { name: 'Fashion Blog', href: '/blog' },
  { name: 'Admin Portal', href: '/admin', noFollow: true },
];

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="container-custom section-padding py-12 md:py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-2xl md:text-3xl mb-3">Join the POWER Circle</h2>
            <p className="text-white/60 text-sm mb-6">
              Subscribe to receive exclusive offers, styling notes, and early access to new collections.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-custom section-padding py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <BrandLogo variant="light" size="sm" />
            </div>
            <p className="text-rose-200 text-xs tracking-[0.2em] uppercase mb-3">
              {siteConfig.tagline}
            </p>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              POWER CLOTHES celebrates confidence, individuality, comfort, and modern fashion for women across India.
            </p>
            <div className="flex gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              {siteConfig.social.pinterest && (
                <a
                  href={siteConfig.social.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose transition-colors"
                  aria-label="Pinterest"
                >
                  <Bookmark size={16} />
                </a>
              )}
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    rel={item.noFollow ? 'nofollow' : undefined}
                    className="text-sm text-white/60 hover:text-rose transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-heading text-lg mb-5">Categories</h3>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/shop/${cat.slug}`}
                    className="text-sm text-white/60 hover:text-rose transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg mb-5">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-rose mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/60">{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-rose mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/60">{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-rose mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-sm text-white/60 block">{siteConfig.contact.address}</span>
                  <a
                    href={siteConfig.contact.googleBusinessProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-rose-200 hover:text-white mt-1 transition-colors"
                  >
                    Google Business Profile &rarr;
                  </a>
                </div>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="text-sm font-medium mb-1">Customer Support</h4>
              <p className="text-xs text-white/50">{siteConfig.contact.supportHours}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom section-padding py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} {siteConfig.websiteName}. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-5 text-xs text-white/50">
            <Link href="/policies#privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/policies#terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/policies#shipping" className="hover:text-white transition-colors">Shipping Policy</Link>
            <Link href="/policies#returns" className="hover:text-white transition-colors">Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
