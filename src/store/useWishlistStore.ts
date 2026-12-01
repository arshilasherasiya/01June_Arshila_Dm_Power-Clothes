import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types';
import toast from 'react-hot-toast';

interface WishlistState {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleItem: (product: Product) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => {
        if (!get().isInWishlist(product.id)) {
          set({ items: [...get().items, product] });
          toast.success('Added to wishlist');
        }
      },
      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.id !== productId) });
        toast.success('Removed from wishlist');
      },
      isInWishlist: (productId) => get().items.some((item) => item.id === productId),
      toggleItem: (product) => {
        if (get().isInWishlist(product.id)) get().removeItem(product.id);
        else get().addItem(product);
      },
    }),
    { name: 'power-wishlist' }
  )
);
