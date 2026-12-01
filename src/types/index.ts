// Product types
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  detailed_description: string;
  price: number;
  discounted_price: number | null;
  discount_percentage: number | null;
  category: string;
  subcategory: string;
  sku: string;
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  stock: number;
  rating: number;
  review_count: number;
  status: 'active' | 'draft' | 'archived';
  is_featured: boolean;
  is_new_arrival: boolean;
  is_bestseller: boolean;
  fabric: string;
  fit: string;
  care_instructions: string;
  created_at: string;
  updated_at: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  product_id: string;
  user_id: string;
  user_name: string;
  rating: number;
  title: string;
  comment: string;
  created_at: string;
}

// Category types
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  parent_id: string | null;
  subcategories?: Category[];
}

// Cart types
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  size: string;
  color: ProductColor;
}

// Wishlist types
export interface WishlistItem {
  id: string;
  product: Product;
  added_at: string;
}

// Order types
export interface Order {
  id: string;
  user_id: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  payment_method: 'cod' | 'upi' | 'online';
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  payment_id: string | null;
  shipping_address: ShippingAddress;
  coupon_code: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  product_id: string;
  product_name: string;
  product_image: string;
  quantity: number;
  size: string;
  color: string;
  price: number;
  discounted_price: number | null;
}

export interface ShippingAddress {
  full_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pin_code: string;
}

// Blog types
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  author: string;
  category: string;
  tags: string[];
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

// Contact types
export interface ContactSubmission {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

// User types
export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: 'customer' | 'admin';
  avatar_url: string | null;
  created_at: string;
}

// Filter types
export interface ProductFilters {
  category?: string;
  subcategory?: string;
  sizes?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  discount?: number;
  availability?: 'in_stock' | 'out_of_stock';
  sort?: 'recommended' | 'newest' | 'popularity' | 'price_asc' | 'price_desc';
  search?: string;
  page?: number;
  limit?: number;
}

// Admin stats
export interface AdminStats {
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  totalRevenue: number;
  recentOrders: Order[];
  monthlySales: { month: string; revenue: number }[];
}
