"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products, store, type Product } from "@/lib/content";

export interface CartItem {
  id: string;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
  orderMailto: string;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "morrow-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        setItems(
          parsed.filter(
            (i) =>
              typeof i.id === "string" &&
              typeof i.qty === "number" &&
              products.some((p) => p.id === i.id)
          )
        );
      }
    } catch {
      /* fresh start */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* private browsing */
    }
  }, [items]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const value = useMemo<CartContextValue>(() => {
    const resolve = (id: string): Product | undefined =>
      products.find((p) => p.id === id);
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((n, i) => {
      const p = resolve(i.id);
      return n + (p ? p.price * i.qty : 0);
    }, 0);

    const orderMailto = `mailto:${store.email}?subject=${encodeURIComponent(
      "Order slip — Morrow & Co. demo"
    )}&body=${encodeURIComponent(
      [
        "This slip was assembled on the Morrow & Co. demo site and has NOT been paid for or shipped.",
        "",
        ...items
          .map((i) => {
            const p = resolve(i.id);
            return p ? `• No. ${p.no} ${p.name} — ${i.qty} × $${p.price}` : null;
          })
          .filter(Boolean),
        `Subtotal: $${subtotal}`,
        "",
        "Name:",
        "Email:",
      ].join("\n")
    )}`;

    return {
      items,
      count,
      subtotal,
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add: (id) =>
        setItems((prev) => {
          const found = prev.find((i) => i.id === id);
          if (found)
            return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
          return [...prev, { id, qty: 1 }];
        }),
      setQty: (id, qty) =>
        setItems((prev) =>
          qty <= 0
            ? prev.filter((i) => i.id !== id)
            : prev.map((i) => (i.id === id ? { ...i, qty } : i))
        ),
      remove: (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
      clear: () => setItems([]),
      has: (id) => items.some((i) => i.id === id),
      orderMailto,
    };
  }, [items, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
