"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type CartItem = {
  id: number;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  isReady: boolean;
  addToCart: (productId: number, quantity: number) => void;
  updateQuantity: (productId: number, change: number) => void;
  removeFromCart: (productId: number) => void;
  totalCount: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart) as CartItem[];

        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter(
              (item) =>
                typeof item?.id === "number" &&
                typeof item?.quantity === "number" &&
                item.quantity > 0,
            ),
          );
        }
      } catch {
        localStorage.removeItem("cart");
      }
    }

    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    localStorage.setItem("cart", JSON.stringify(items));
  }, [items, isReady]);

  function addToCart(productId: number, quantity: number) {
    const amount = quantity > 0 ? quantity : 1;

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === productId);

      if (!existingItem) {
        return [...currentItems, { id: productId, quantity: amount }];
      }

      return currentItems.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        return { ...item, quantity: item.quantity + amount };
      });
    });
  }

  function updateQuantity(productId: number, change: number) {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        const nextQuantity = item.quantity + change;

        if (nextQuantity < 1) {
          return item;
        }

        return { ...item, quantity: nextQuantity };
      }),
    );
  }

  function removeFromCart(productId: number) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  }

  const totalCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, isReady, addToCart, updateQuantity, removeFromCart, totalCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);

  if (!cart) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return cart;
}
