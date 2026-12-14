import React from "react";
import { createContext, useContext, useMemo, useState } from "react";
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const add = (product, quantity = 1) =>
    setItems((old) => {
      const cartKey = `${product.id}::${product.weight || ""}`;
      const found = old.find((x) => x.cartKey === cartKey);
      return found
        ? old.map((x) =>
            x.cartKey === cartKey
              ? { ...x, quantity: x.quantity + quantity }
              : x,
          )
        : [...old, { ...product, cartKey, quantity }];
    });
  const remove = (cartKey) =>
    setItems((old) => old.filter((x) => x.cartKey !== cartKey));
  const change = (cartKey, quantity) =>
    setItems((old) =>
      quantity < 1
        ? old.filter((x) => x.cartKey !== cartKey)
        : old.map((x) => (x.cartKey === cartKey ? { ...x, quantity } : x)),
    );
  const clear = () => setItems([]);
  const total = items.reduce((s, x) => s + x.price * x.quantity, 0);
  const count = items.reduce((s, x) => s + x.quantity, 0);
  const value = useMemo(
    () => ({ items, open, setOpen, add, remove, change, clear, total, count }),
    [items, open, total, count],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
