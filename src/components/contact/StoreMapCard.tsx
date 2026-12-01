'use client';

import { MapPin, Navigation, Clock, ExternalLink, Store } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface StoreMapCardProps {
  compact?: boolean;
}

export function StoreMapCard({ compact = false }: StoreMapCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-soft border border-beige-200 overflow-hidden">
      {/* Top Info Bar with Location Pin & Directions Button */}
      <div
        className={`p-5 sm:p-6 border-b border-beige-200 flex flex-col ${
          compact ? 'gap-4' : 'md:flex-row md:items-center md:justify-between gap-4'
        } bg-beige-50/70`}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-full bg-rose/15 text-rose flex items-center justify-center flex-shrink-0 mt-0.5 ring-1 ring-rose/25">
            <MapPin size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-heading text-lg sm:text-xl text-charcoal">
                POWER CLOTHES Store — Rajkot
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-rose text-white rounded-full">
                Visit Us
              </span>
            </div>
            <p className="text-xs sm:text-sm text-primary-600 mt-1 leading-relaxed">
              {siteConfig.contact.address}
            </p>
            <p className="text-xs text-primary-400 mt-1.5 inline-flex items-center gap-1.5">
              <Clock size={13} className="text-rose" /> {siteConfig.contact.supportHours}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
          <a
            href={siteConfig.contact.googleBusinessProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium uppercase tracking-wider rounded border border-primary/25 bg-white text-charcoal hover:bg-primary hover:text-white transition-colors w-full sm:w-auto"
          >
            <Store size={14} />
            Google Profile
            <ExternalLink size={12} className="opacity-75" />
          </a>
          <a
            href={siteConfig.contact.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary py-2.5 px-5 text-xs gap-2 w-full sm:w-auto justify-center"
          >
            <Navigation size={14} />
            Get Directions
            <ExternalLink size={12} className="opacity-75" />
          </a>
        </div>
      </div>

      {/* Interactive Responsive Google Map */}
      <div className={`relative w-full ${compact ? 'h-64 sm:h-72' : 'h-72 sm:h-80 md:h-[420px]'} bg-beige-100`}>
        <iframe
          src={siteConfig.contact.mapsEmbedUrl}
          title="POWER CLOTHES Store Location — Nana Mava, Rajkot, Gujarat"
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Subtle Pin Floating Link to Google Business Profile */}
        <a
          href={siteConfig.contact.googleBusinessProfile}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 left-3 bg-white/95 hover:bg-white backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-card border border-beige-200 hidden sm:flex items-center gap-2 transition-colors"
        >
          <MapPin size={14} className="text-rose flex-shrink-0" />
          <span className="text-xs font-medium text-charcoal">
            View Google Business Profile — Rajkot
          </span>
          <ExternalLink size={11} className="text-primary-400" />
        </a>
      </div>
    </div>
  );
}
