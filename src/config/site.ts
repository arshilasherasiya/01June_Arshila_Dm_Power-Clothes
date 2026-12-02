const STORE_ADDRESS =
  'Survey No 30, Plot No 2/A, 150 Feet Ring Rd, Opposite Big Bazaar, Nana Mava, Rajkot, Gujarat 360001';
const ENCODED_STORE_ADDRESS = encodeURIComponent(STORE_ADDRESS);

export const siteConfig = {
  brandName: 'POWER',
  websiteName: 'POWER CLOTHES',
  tagline: 'STYLE YOUR POWER. DEFINE YOUR STYLE.',
  description:
    'POWER CLOTHES is a contemporary Indian women’s fashion brand celebrating confidence, individuality, elegance, and comfort across ethnic, western, casual, party, traditional, and seasonal collections.',
  url: process.env.NEXT_PUBLIC_SITE_URL || process.env.RENDER_EXTERNAL_URL || 'https://power-clothes.onrender.com',
  currency: 'INR',
  currencySymbol: '₹',
  freeShippingThreshold: 999,
  standardShippingFee: 99,
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'arshilasherasiya0000@gmail.com',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 6351798890',
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '916351798890',
    address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || STORE_ADDRESS,
    supportHours: 'Monday – Saturday: 10:00 AM – 7:00 PM IST',
    mapsEmbedUrl:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
      `https://maps.google.com/maps?q=${ENCODED_STORE_ADDRESS}&z=16&output=embed`,
    mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${ENCODED_STORE_ADDRESS}`,
    googleBusinessProfile: process.env.NEXT_PUBLIC_GMB_URL || 'https://share.google/2V3VAhg1oO9ir267w',
  },
  social: {
    instagram:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      'https://www.instagram.com/power_.clothes?utm_source=qr&avpt=MmFvemN5eG1oa2Nn',
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com/share/14wRfPrQXEa/',
    pinterest: process.env.NEXT_PUBLIC_PINTEREST_URL || 'https://pinterest.com/powerclothes_placeholder',
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL || 'https://wa.me/916351798890',
  },
};

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
] as const;

export const COUPON_CODES: Record<string, { type: 'percent' | 'flat'; value: number; minOrder: number; label: string }> = {
  POWER10: { type: 'percent', value: 10, minOrder: 999, label: '10% off orders ₹999+' },
  FESTIVE15: { type: 'percent', value: 15, minOrder: 2499, label: '15% off orders ₹2,499+' },
  WELCOME200: { type: 'flat', value: 200, minOrder: 1499, label: '₹200 off orders ₹1,499+' },
};
