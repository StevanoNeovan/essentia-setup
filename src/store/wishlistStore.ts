import { create } from 'zustand';
import { Product } from './cartStore';

export interface WishlistStoreState {
  items: Product[];
  toggle: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  removeItem: (productId: string) => void;
}

export const useWishlistStore = create<WishlistStoreState>((set, get) => ({
  items: [],

  toggle: (product) => {
    const { items } = get();
    const exists = items.find((i) => i.id === product.id);
    if (exists) {
      set({ items: items.filter((i) => i.id !== product.id) });
    } else {
      set({ items: [...items, product] });
    }
  },

  isWishlisted: (productId) => {
    return get().items.some((i) => i.id === productId);
  },

  removeItem: (productId) => {
    set({ items: get().items.filter((i) => i.id !== productId) });
  },
}));
