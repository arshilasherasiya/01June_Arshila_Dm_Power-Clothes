import { create } from 'zustand';

interface UIState {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isCartDrawerOpen: boolean;
  isFilterDrawerOpen: boolean;
  toggleMobileMenu: () => void;
  toggleSearch: () => void;
  toggleCartDrawer: () => void;
  toggleFilterDrawer: () => void;
  closeMobileMenu: () => void;
  closeSearch: () => void;
  closeCartDrawer: () => void;
  closeFilterDrawer: () => void;
}

export const useUIStore = create<UIState>()((set) => ({
  isMobileMenuOpen: false,
  isSearchOpen: false,
  isCartDrawerOpen: false,
  isFilterDrawerOpen: false,
  toggleMobileMenu: () => set((s) => ({ isMobileMenuOpen: !s.isMobileMenuOpen })),
  toggleSearch: () => set((s) => ({ isSearchOpen: !s.isSearchOpen })),
  toggleCartDrawer: () => set((s) => ({ isCartDrawerOpen: !s.isCartDrawerOpen })),
  toggleFilterDrawer: () => set((s) => ({ isFilterDrawerOpen: !s.isFilterDrawerOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  closeSearch: () => set({ isSearchOpen: false }),
  closeCartDrawer: () => set({ isCartDrawerOpen: false }),
  closeFilterDrawer: () => set({ isFilterDrawerOpen: false }),
}));
