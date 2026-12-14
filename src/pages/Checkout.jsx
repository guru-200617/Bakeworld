import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { money } from "../data";
import { saveOrder } from "../services/supabase";

export default function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    fulfillment: "Home Delivery",
    notes: "",
  });
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!items.length || submitting) return;

    setSubmitting(true);
    try {
      const order = {
        customer_name: form.name,
        phone: form.phone,
        email: form.email,
        address: form.address,
        items,
        total,
        status: "Pending",
        fulfillment: form.fulfillment,
        notes: form.notes,
      };
      const result = await saveOrder(order);
      const localOrder = {
        ...order,
        id: `RCW${Date.now()}`,
        created_at: new Date().toISOString(),
      };
      const existingOrders = JSON.parse(
        localStorage.getItem("rcw-orders") || "[]",
      );
      localStorage.setItem(
        "rcw-orders",
        JSON.stringify([localOrder, ...existingOrders]),
      );
      clear();
      navigate("/orders", {
        state: { placedOrder: localOrder, saveError: result.error || null },
      });
    } catch (error) {
      setMessage("We could not place your order. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="page-title">
        <span>ALMOST THERE</span>
        <h1>Checkout</h1>
        <p>We can’t wait to bake something special for you.</p>
      </div>
      {!items.length ? (
        <div className="empty-state">
          Your cart is empty. <Link to="/shop">Explore our shop →</Link>
        </div>
      ) : (
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={submit}>
            <h2>Delivery details</h2>
            <div className="form-grid">
              <label>
                Full name
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Your name"
                />
              </label>
              <label>
                Phone number
                <input
                  required
                  name="phone"
                  pattern="[0-9+ ]{8,15}"
                  value={form.phone}
                  onChange={update}
                  placeholder="+91"
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Delivery / pickup
                <select
                  name="fulfillment"
                  value={form.fulfillment}
                  onChange={update}
                >
                  <option>Home Delivery</option>
                  <option>Pick Up</option>
                </select>
              </label>
              <label className="span-two">
                Address
                <textarea
                  required
                  name="address"
                  value={form.address}
                  onChange={update}
                  placeholder="Enter your full address"
                />
              </label>
              <label className="span-two">
                Order notes
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={update}
                  placeholder="Cake message, preferred time, etc."
                />
              </label>
            </div>
            <button className="gold-button" disabled={submitting}>
              {submitting ? "PLACING ORDER…" : `PLACE ORDER · ${money(total)}`}
            </button>
            {message && (
              <p className="admin-login-error" role="alert">
                {message}
              </p>
            )}
          </form>
          <aside className="order-summary">
            <h2>Order Summary</h2>
            {items.map((item) => (
              <div className="summary-item" key={item.cartKey || item.id}>
                <img src={item.image} alt="" />
                <div>
                  {item.name}
                  <small>
                    {item.weight ? `${item.weight} · ` : ""}
                    {item.quantity} × {money(item.price)}
                  </small>
                </div>
                <b>{money(item.quantity * item.price)}</b>
              </div>
            ))}
            <div className="summary-total">
              <span>Subtotal</span>
              <b>{money(total)}</b>
            </div>
            <div className="summary-total">
              <span>Delivery</span>
              <span>To be confirmed</span>
            </div>
            <p className="muted">
              Our team will contact you to confirm delivery charges.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
