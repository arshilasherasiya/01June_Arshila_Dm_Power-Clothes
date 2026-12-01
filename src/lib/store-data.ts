import {
  products as seedProducts,
  categories as seedCategories,
  blogPosts as seedBlogPosts,
} from '@/data';
import {
  Product,
  Category,
  BlogPost,
  Order,
  ContactSubmission,
  ProductReview,
  ProductFilters,
} from '@/types';
import {
  createServerSupabaseClient,
  createServiceRoleSupabaseClient,
  isSupabaseServerConfigured,
} from '@/lib/supabase/server';

// Server-side in-memory store fallback when Supabase is not yet connected
// (so local catalog browsing, cart, search, COD checkout, and contact work smoothly)
const globalStore = globalThis as unknown as {
  __powerStore?: {
    orders: Order[];
    contacts: ContactSubmission[];
    newsletter: string[];
    reviews: ProductReview[];
  };
};

if (!globalStore.__powerStore) {
  globalStore.__powerStore = {
    orders: [],
    contacts: [],
    newsletter: [],
    reviews: [],
  };
}

export async function listCategories(): Promise<Category[]> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase.from('categories').select('*').order('name');
      if (data && data.length > 0) {
        const parents = data.filter((c) => !c.parent_id);
        return parents.map((p) => ({
          ...p,
          subcategories: data.filter((c) => c.parent_id === p.id),
        }));
      }
    }
  }
  return seedCategories;
}

export async function listProducts(
  filters: ProductFilters & { includeInactive?: boolean } = {}
): Promise<Product[]> {
  let list: Product[] = [];

  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      if (data && data.length > 0) {
        list = data as Product[];
      }
    }
  }

  if (list.length === 0) {
    list = [...seedProducts];
  }

  let filtered = filters.includeInactive
    ? [...list]
    : list.filter((p) => p.status === 'active');

  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter((p) => p.category === filters.category);
  }
  if (filters.subcategory) {
    filtered = filtered.filter((p) => p.subcategory === filters.subcategory);
  }
  if (filters.sizes && filters.sizes.length > 0) {
    filtered = filtered.filter((p) =>
      filters.sizes!.some((s) => p.sizes.includes(s))
    );
  }
  if (filters.colors && filters.colors.length > 0) {
    filtered = filtered.filter((p) =>
      p.colors.some((c) => filters.colors!.includes(c.name))
    );
  }
  if (filters.minPrice !== undefined) {
    filtered = filtered.filter(
      (p) => (p.discounted_price ?? p.price) >= filters.minPrice!
    );
  }
  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter(
      (p) => (p.discounted_price ?? p.price) <= filters.maxPrice!
    );
  }
  if (filters.discount !== undefined && filters.discount > 0) {
    filtered = filtered.filter(
      (p) => (p.discount_percentage ?? 0) >= filters.discount!
    );
  }
  if (filters.availability === 'in_stock') {
    filtered = filtered.filter((p) => p.stock > 0);
  } else if (filters.availability === 'out_of_stock') {
    filtered = filtered.filter((p) => p.stock === 0);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
    );
  }

  switch (filters.sort) {
    case 'newest':
      filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      break;
    case 'popularity':
      filtered.sort((a, b) => b.review_count - a.review_count || b.rating - a.rating);
      break;
    case 'price_asc':
      filtered.sort((a, b) => (a.discounted_price ?? a.price) - (b.discounted_price ?? b.price));
      break;
    case 'price_desc':
      filtered.sort((a, b) => (b.discounted_price ?? b.price) - (a.discounted_price ?? a.price));
      break;
    default:
      filtered.sort((a, b) => Number(b.is_featured) - Number(a.is_featured));
  }

  return filtered;
}

export async function getProductDetails(slug: string): Promise<Product | null> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase.from('products').select('*').eq('slug', slug).single();
      if (data) return data as Product;
    }
  }
  return seedProducts.find((p) => p.slug === slug) || null;
}

export async function getProductById(id: string): Promise<Product | null> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase.from('products').select('*').eq('id', id).single();
      if (data) return data as Product;
    }
  }
  return seedProducts.find((p) => p.id === id) || null;
}

export async function listReviewsForProduct(productId: string): Promise<ProductReview[]> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase
        .from('product_reviews')
        .select('*')
        .eq('product_id', productId)
        .order('created_at', { ascending: false });
      if (data) return data as ProductReview[];
    }
  }
  return globalStore.__powerStore!.reviews.filter((r) => r.product_id === productId);
}

export async function listBlogPosts(includeDrafts = false): Promise<BlogPost[]> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      let query = supabase.from('blog_posts').select('*').order('published_at', { ascending: false });
      if (!includeDrafts) query = query.eq('is_published', true);
      const { data } = await query;
      if (data && data.length > 0) return data as BlogPost[];
    }
  }
  return includeDrafts ? seedBlogPosts : seedBlogPosts.filter((b) => b.is_published);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase.from('blog_posts').select('*').eq('slug', slug).single();
      if (data) return data as BlogPost;
    }
  }
  return seedBlogPosts.find((b) => b.slug === slug) || null;
}

export async function createOrderRecord(orderInput: {
  orderNumber: string;
  userId: string | null;
  items: Order['items'];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: Order['payment_method'];
  paymentStatus: Order['payment_status'];
  paymentId: string | null;
  razorpayOrderId?: string | null;
  shippingAddress: Order['shipping_address'];
  couponCode: string | null;
}): Promise<{ order: Order | null; error?: string; persistedToDb: boolean }> {
  if (isSupabaseServerConfigured()) {
    const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
    if (db) {
      const { data: createdOrder, error: orderError } = await db
        .from('orders')
        .insert({
          order_number: orderInput.orderNumber,
          user_id: orderInput.userId,
          customer_email: orderInput.shippingAddress.email,
          subtotal: orderInput.subtotal,
          discount: orderInput.discount,
          shipping: orderInput.shipping,
          total: orderInput.total,
          status: orderInput.paymentStatus === 'paid' ? 'confirmed' : 'pending',
          payment_method: orderInput.paymentMethod,
          payment_status: orderInput.paymentStatus,
          payment_id: orderInput.paymentId,
          razorpay_order_id: orderInput.razorpayOrderId || null,
          shipping_address: orderInput.shippingAddress,
          coupon_code: orderInput.couponCode,
        })
        .select()
        .single();

      if (orderError || !createdOrder) {
        return { order: null, error: orderError?.message || 'Failed to save order.', persistedToDb: false };
      }

      if (orderInput.items.length > 0) {
        await db.from('order_items').insert(
          orderInput.items.map((item) => ({
            order_id: createdOrder.id,
            product_id: item.product_id,
            product_name: item.product_name,
            product_image: item.product_image,
            quantity: item.quantity,
            size: item.size,
            color: item.color,
            price: item.price,
            discounted_price: item.discounted_price,
          }))
        );

        // Decrement inventory stock for purchased items
        for (const item of orderInput.items) {
          const { data: prodRow } = await db
            .from('products')
            .select('stock')
            .eq('id', item.product_id)
            .single();
          if (prodRow && typeof prodRow.stock === 'number') {
            await db
              .from('products')
              .update({
                stock: Math.max(0, prodRow.stock - item.quantity),
                updated_at: new Date().toISOString(),
              })
              .eq('id', item.product_id);
          }
        }
      }

      const fullOrder: Order = {
        id: createdOrder.order_number || createdOrder.id,
        user_id: createdOrder.user_id || 'guest',
        items: orderInput.items,
        subtotal: Number(createdOrder.subtotal),
        discount: Number(createdOrder.discount),
        shipping: Number(createdOrder.shipping),
        total: Number(createdOrder.total),
        status: createdOrder.status,
        payment_method: createdOrder.payment_method,
        payment_status: createdOrder.payment_status,
        payment_id: createdOrder.payment_id,
        shipping_address: createdOrder.shipping_address,
        coupon_code: createdOrder.coupon_code,
        created_at: createdOrder.created_at,
        updated_at: createdOrder.updated_at,
      };
      return { order: fullOrder, persistedToDb: true };
    }
  }

  const now = new Date().toISOString();
  const localOrder: Order = {
    id: orderInput.orderNumber,
    user_id: orderInput.userId || 'guest',
    items: orderInput.items,
    subtotal: orderInput.subtotal,
    discount: orderInput.discount,
    shipping: orderInput.shipping,
    total: orderInput.total,
    status: orderInput.paymentStatus === 'paid' ? 'confirmed' : 'pending',
    payment_method: orderInput.paymentMethod,
    payment_status: orderInput.paymentStatus,
    payment_id: orderInput.paymentId,
    shipping_address: orderInput.shippingAddress,
    coupon_code: orderInput.couponCode,
    created_at: now,
    updated_at: now,
  };
  globalStore.__powerStore!.orders.unshift(localOrder);
  return { order: localOrder, persistedToDb: false };
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  if (isSupabaseServerConfigured()) {
    const db = createServiceRoleSupabaseClient() || (await createServerSupabaseClient());
    if (db) {
      const { data } = await db
        .from('orders')
        .select('*, order_items(*)')
        .or(`order_number.eq.${orderId},id.eq.${orderId}`)
        .single();
      if (data) {
        return {
          id: data.order_number || data.id,
          user_id: data.user_id || 'guest',
          items: data.order_items || [],
          subtotal: Number(data.subtotal),
          discount: Number(data.discount),
          shipping: Number(data.shipping),
          total: Number(data.total),
          status: data.status,
          payment_method: data.payment_method,
          payment_status: data.payment_status,
          payment_id: data.payment_id,
          shipping_address: data.shipping_address,
          coupon_code: data.coupon_code,
          created_at: data.created_at,
          updated_at: data.updated_at,
        };
      }
    }
  }
  return globalStore.__powerStore!.orders.find((o) => o.id === orderId) || null;
}

export async function saveContactSubmission(input: {
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): Promise<{ persistedToDb: boolean; error?: string }> {
  if (isSupabaseServerConfigured()) {
    const db = await createServerSupabaseClient();
    if (db) {
      const { error } = await db.from('contact_submissions').insert(input);
      if (error) return { persistedToDb: false, error: error.message };
      return { persistedToDb: true };
    }
  }

  globalStore.__powerStore!.contacts.unshift({
    id: `contact-${Date.now()}`,
    ...input,
    is_read: false,
    created_at: new Date().toISOString(),
  });
  return { persistedToDb: false };
}

export async function saveNewsletterEmail(email: string): Promise<{ persistedToDb: boolean; error?: string }> {
  if (isSupabaseServerConfigured()) {
    const db = await createServerSupabaseClient();
    if (db) {
      const { error } = await db
        .from('newsletter_subscribers')
        .upsert({ email }, { onConflict: 'email' });
      if (error) return { persistedToDb: false, error: error.message };
      return { persistedToDb: true };
    }
  }

  if (!globalStore.__powerStore!.newsletter.includes(email)) {
    globalStore.__powerStore!.newsletter.push(email);
  }
  return { persistedToDb: false };
}
