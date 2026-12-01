// Google Analytics 4 & Google Ads Conversion Tracking Helpers
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';
export const GOOGLE_ADS_CONVERSION_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID || '';
export const GOOGLE_ADS_CONVERSION_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || '';

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}

export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function' && GA_MEASUREMENT_ID) {
    window.gtag('config', GA_MEASUREMENT_ID, { page_path: url });
  }
};

export const event = (action: string, params: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', action, params);
  }
};

export interface AnalyticsItem {
  id: string;
  name: string;
  price: number;
  category?: string;
  quantity?: number;
  variant?: string;
}

export const viewItem = (item: AnalyticsItem) => {
  event('view_item', {
    currency: 'INR',
    value: item.price,
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        price: item.price,
      },
    ],
  });
};

export const viewItemList = (listName: string, items: AnalyticsItem[]) => {
  event('view_item_list', {
    item_list_name: listName,
    items: items.slice(0, 12).map((item, idx) => ({
      item_id: item.id,
      item_name: item.name,
      item_category: item.category,
      price: item.price,
      index: idx,
    })),
  });
};

export const trackSearch = (searchTerm: string) => {
  event('search', { search_term: searchTerm });
};

export const addToCart = (item: AnalyticsItem) => {
  const qty = item.quantity ?? 1;
  event('add_to_cart', {
    currency: 'INR',
    value: item.price * qty,
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        item_variant: item.variant,
        price: item.price,
        quantity: qty,
      },
    ],
  });

  if (GOOGLE_ADS_CONVERSION_ID) {
    event('conversion', {
      send_to: GOOGLE_ADS_CONVERSION_ID,
      value: item.price * qty,
      currency: 'INR',
    });
  }
};

export const removeFromCart = (item: AnalyticsItem) => {
  const qty = item.quantity ?? 1;
  event('remove_from_cart', {
    currency: 'INR',
    value: item.price * qty,
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        price: item.price,
        quantity: qty,
      },
    ],
  });
};

export const beginCheckout = (value: number, items: AnalyticsItem[]) => {
  event('begin_checkout', {
    currency: 'INR',
    value,
    items: items.map((item) => ({
      item_id: item.id,
      item_name: item.name,
      price: item.price,
      quantity: item.quantity ?? 1,
    })),
  });
};

export const addPaymentInfo = (value: number, paymentType: string) => {
  event('add_payment_info', {
    currency: 'INR',
    value,
    payment_type: paymentType,
  });
};

// Track purchase ONLY after verified transaction / order confirmation
export const purchase = (
  transactionId: string,
  value: number,
  items: AnalyticsItem[],
  shipping = 0
) => {
  event('purchase', {
    transaction_id: transactionId,
    currency: 'INR',
    value,
    shipping,
    items: items.map((item) => ({
      item_id: item.id,
      item_name: item.name,
      price: item.price,
      quantity: item.quantity ?? 1,
    })),
  });

  if (GOOGLE_ADS_CONVERSION_ID && GOOGLE_ADS_CONVERSION_LABEL) {
    event('conversion', {
      send_to: `${GOOGLE_ADS_CONVERSION_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
      value,
      currency: 'INR',
      transaction_id: transactionId,
    });
  }
};
