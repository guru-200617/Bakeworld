import React from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { money } from "../data";
export default function Cart() {
  const { items, open, setOpen, remove, change, total } = useCart();
  return (
    <>
      <div
        className={open ? "drawer-backdrop visible" : "drawer-backdrop"}
        onClick={() => setOpen(false)}
      ></div>
      <aside className={open ? "cart-drawer open" : "cart-drawer"}>
        <div className="drawer-head">
          <h3>Your Cart</h3>
          <button onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="empty-cart">
            Your cart is waiting for something sweet. 🍰
          </div>
        ) : (
          <>
            <div className="cart-lines">
              {items.map((item) => (
                <div className="cart-line" key={item.cartKey}>
                  <img src={item.image} alt="" />
                  <div className="cart-line-info">
                    <b>{item.name}</b>
                    {item.weight && <small>{item.weight}</small>}
                    <strong>{money(item.price)}</strong>
                    <div className="quantity">
                      <button
                        onClick={() => change(item.cartKey, item.quantity - 1)}
                      >
                        <Minus size={12} />
                      </button>
                      {item.quantity}
                      <button
                        onClick={() => change(item.cartKey, item.quantity + 1)}
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        className="remove"
                        onClick={() => remove(item.cartKey)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="drawer-total">
              <span>Subtotal</span>
              <b>{money(total)}</b>
            </div>
            <Link
              className="gold-button full"
              to="/checkout"
              onClick={() => setOpen(false)}
            >
              PROCEED TO CHECKOUT
            </Link>
          </>
        )}
      </aside>
    </>
  );
}
