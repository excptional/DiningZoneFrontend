import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { CartItem, MenuItem } from "../types";

interface CartContextValue {
  restaurantId: string | null;
  items: CartItem[];
  addItem: (item: MenuItem, restaurantId: string) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (menuItem: MenuItem, resId: string) => {
    setItems((prev) => {
      // Switching restaurants clears the cart, like most food apps.
      const base = restaurantId && restaurantId !== resId ? [] : prev;
      const existing = base.find((i) => i.menuItem.id === menuItem.id);
      if (existing) {
        return base.map((i) =>
          i.menuItem.id === menuItem.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...base, { menuItem, quantity: 1 }];
    });
    setRestaurantId(resId);
  };

  const removeItem = (menuItemId: string) => {
    setItems((prev) => prev.filter((i) => i.menuItem.id !== menuItemId));
  };

  const updateQuantity = (menuItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(menuItemId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.menuItem.id === menuItemId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
    setRestaurantId(null);
  };

  const { itemCount, subtotal, tax, deliveryFee, discount, total } = useMemo(() => {
    const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.quantity * i.menuItem.price, 0);
    const tax = +(subtotal * 0.08).toFixed(2);
    const deliveryFee = subtotal > 0 ? 2.5 : 0;
    const discount = subtotal > 20 ? +(subtotal * 0.1).toFixed(2) : 0;
    const total = +(subtotal + tax + deliveryFee - discount).toFixed(2);
    return { itemCount, subtotal, tax, deliveryFee, discount, total };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        restaurantId,
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        tax,
        deliveryFee,
        discount,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
