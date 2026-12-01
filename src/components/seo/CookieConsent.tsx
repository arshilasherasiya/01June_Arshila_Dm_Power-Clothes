'use client';

import { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';

const CONSENT_KEY = 'power_cookie_consent_v1';

export type ConsentPreferences = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

function updateGtagConsent(analytics: boolean, marketing: boolean) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: marketing ? 'granted' : 'denied',
    ad_user_data: marketing ? 'granted' : 'denied',
    ad_personalization: marketing ? 'granted' : 'denied',
  });
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      } else {
        const parsed = JSON.parse(saved) as ConsentPreferences;
        updateGtagConsent(parsed.analytics, parsed.marketing);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const savePreferences = (allowAnalytics: boolean, allowMarketing: boolean) => {
    const prefs: ConsentPreferences = {
      necessary: true,
      analytics: allowAnalytics,
      marketing: allowMarketing,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage errors
    }
    updateGtagConsent(allowAnalytics, allowMarketing);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and Privacy Preferences"
      className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-lg z-50 bg-primary text-white p-5 rounded-xl shadow-elevated border border-white/15 animate-fade-up"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} className="text-rose flex-shrink-0" />
          <h3 className="font-heading text-base">Your Privacy Preferences</h3>
        </div>
        <button
          type="button"
          onClick={() => savePreferences(false, false)}
          className="text-white/50 hover:text-white transition-colors"
          aria-label="Dismiss and use essential cookies only"
        >
          <X size={16} />
        </button>
      </div>

      <p className="text-xs text-white/70 leading-relaxed mb-4">
        POWER CLOTHES uses essential cookies for your shopping bag and checkout, and optional analytics and advertising cookies to improve your shopping experience.
      </p>

      {showCustomize && (
        <div className="mb-4 space-y-2.5 border-t border-b border-white/10 py-3 text-xs">
          <label className="flex items-center justify-between">
            <span>Essential Cookies (Cart &amp; Checkout)</span>
            <span className="text-rose-200 uppercase tracking-wider text-[10px]">Always On</span>
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span>Analytics Cookies (GA4)</span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="rounded border-white/30 bg-white/10 text-rose focus:ring-rose"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span>Advertising &amp; Remarketing (Google Ads)</span>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="rounded border-white/30 bg-white/10 text-rose focus:ring-rose"
            />
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => savePreferences(true, true)}
          className="px-4 py-2 bg-rose hover:bg-rose-600 text-white text-xs font-medium tracking-wider uppercase rounded transition-colors"
        >
          Accept All
        </button>
        {showCustomize ? (
          <button
            type="button"
            onClick={() => savePreferences(analytics, marketing)}
            className="px-4 py-2 bg-white text-primary hover:bg-beige text-xs font-medium tracking-wider uppercase rounded transition-colors"
          >
            Save Preferences
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowCustomize(true)}
            className="px-4 py-2 border border-white/25 hover:border-white text-white text-xs font-medium tracking-wider uppercase rounded transition-colors"
          >
            Customize
          </button>
        )}
        <button
          type="button"
          onClick={() => savePreferences(false, false)}
          className="px-3 py-2 text-white/70 hover:text-white text-xs underline ml-auto"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
