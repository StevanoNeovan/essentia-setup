import { useCartStore } from '../store/cartStore';

/**
 * useCart
 * Convenience hook agar komponen tidak perlu import store langsung.
 */
export function useCart() {
  const {
    items,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    totalItems,
    totalPrice,
  } = useCartStore();

  return {
    items,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    totalItems,
    totalPrice,
  };
}
