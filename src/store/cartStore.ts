import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  volume: string;
  type: string;
  price: number;
  originalPrice?: number;
  image: string;
  category?: string;
  featured?: boolean;
  slug?: string;
  description?: string;
  topNotes?: string;
  middleNotes?: string;
  bottomNotes?: string;
  rating?: number;
  reviewCount?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartStoreState {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  totalPrice: number;
  addItem: (product: Product & { quantity?: number }) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartStoreState>((set, get) => ({
  items: [],
  isOpen: false,

  // ─── Computed ───
  get totalItems() {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },
  get totalPrice() {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  // ─── Actions ───
  addItem: (product) => {
    const { items } = get();
    const existing = items.find((i) => i.id === product.id);
    const qtyToAdd = product.quantity ?? 1;
    if (existing) {
      set({
        items: items.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + qtyToAdd } : i
        ),
      });
    } else {
      set({ items: [...items, { ...product, quantity: qtyToAdd }] });
    }
  },

  removeItem: (productId) => {
    set({ items: get().items.filter((i) => i.id !== productId) });
  },

  updateQuantity: (productId, quantity) => {
    if (quantity < 1) {
      get().removeItem(productId);
      return;
    }
    set({
      items: get().items.map((i) =>
        i.id === productId ? { ...i, quantity } : i
      ),
    });
  },

  clearCart: () => set({ items: [] }),

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
}));
