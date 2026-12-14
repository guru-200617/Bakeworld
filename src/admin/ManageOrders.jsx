import React from "react";
import { useState } from "react";
export default function ManageOrders() {
  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem("rcw-orders") || "[]"),
  );
  const update = (id, status) => {
    const next = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(next);
    localStorage.setItem("rcw-orders", JSON.stringify(next));
  };
  return (
    <div className="page-shell admin-shell">
      <div className="page-title">
        <span>STORE MANAGEMENT</span>
        <h1>Manage Orders</h1>
        <p>Update order progress and keep customers informed.</p>
      </div>
      <div className="admin-panel">
        <h2>All Orders</h2>
        {orders.length ? (
          orders.map((o) => (
            <div className="manage-order" key={o.id}>
              <div>
                <b>
                  {o.id} · {o.customer_name}
                </b>
                <span>
                  {o.phone} · {o.fulfillment}
                </span>
                <small>{o.address}</small>
                <strong>₹{Number(o.total).toLocaleString("en-IN")}</strong>
              </div>
              <select
                value={o.status}
                onChange={(e) => update(o.id, e.target.value)}
              >
                <option>Pending</option>
                <option>Confirmed</option>
                <option>In Progress</option>
                <option>Out for Delivery</option>
                <option>Delivered</option>
                <option>Cancelled</option>
              </select>
            </div>
          ))
        ) : (
          <p className="muted">
            No orders have been placed in this browser yet.
          </p>
        )}
      </div>
    </div>
  );
}
