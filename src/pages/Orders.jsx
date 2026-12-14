import React from "react";
import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Search, PackageCheck } from "lucide-react";
export default function Orders() {
  const location = useLocation();
  const placedOrder = location.state?.placedOrder;
  const saveError = location.state?.saveError;
  const [id, setId] = useState("");
  const [order, setOrder] = useState(null);
  const [searched, setSearched] = useState(false);
  const find = () => {
    const all = JSON.parse(localStorage.getItem("rcw-orders") || "[]");
    setOrder(
      all.find((o) => o.id.toLowerCase() === id.trim().toLowerCase()) || null,
    );
    setSearched(true);
  };
  return (
    <div className="page-shell tracking-page">
      {placedOrder && (
        <section className="order-confirmation">
          <div className="order-confirmation-icon">
            <PackageCheck />
          </div>
          <span className="eyebrow">ORDER PLACED</span>
          <h1>Thank you, {placedOrder.customer_name}!</h1>
          <p>
            Your order has been received. Keep this order ID to track its
            status.
          </p>
          <div className="confirmation-order-id">
            Order ID <strong>{placedOrder.id}</strong>
          </div>
          <div className="confirmation-details">
            <h2>Order details</h2>
            {placedOrder.items.map((item) => (
              <div className="confirmation-item" key={item.cartKey || item.id}>
                <span>
                  {item.name}
                  {item.weight ? ` (${item.weight})` : ""} × {item.quantity}
                </span>
                <strong>
                  ₹
                  {(Number(item.price) * Number(item.quantity)).toLocaleString(
                    "en-IN",
                  )}
                </strong>
              </div>
            ))}
            <div className="confirmation-item">
              <span>Total</span>
              <strong>
                ₹{Number(placedOrder.total).toLocaleString("en-IN")}
              </strong>
            </div>
            <div className="confirmation-item">
              <span>Order status</span>
              <strong>{placedOrder.status}</strong>
            </div>
            <div className="confirmation-item">
              <span>Fulfilment</span>
              <strong>{placedOrder.fulfillment}</strong>
            </div>
            <div className="confirmation-item">
              <span>Delivery details</span>
              <strong>{placedOrder.address}</strong>
            </div>
            <div className="confirmation-item">
              <span>Phone</span>
              <strong>{placedOrder.phone}</strong>
            </div>
          </div>
          {saveError && (
            <p className="muted">
              Order saved on this device. Online order sync is currently
              unavailable.
            </p>
          )}
          <Link className="gold-button" to="/shop">
            CONTINUE SHOPPING
          </Link>
        </section>
      )}
      <div className="page-title">
        <span>WE’RE ON IT</span>
        <h1>Track Your Order</h1>
        <p>Enter your order ID to see its latest status.</p>
      </div>
      <div className="track-box">
        <PackageCheck size={34} />
        <label>
          Order ID
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="e.g. RCW123456"
          />
        </label>
        <button className="gold-button" onClick={find}>
          TRACK ORDER <Search size={15} />
        </button>
        {searched && (
          <div className="track-result">
            {order ? (
              <>
                <h3>{order.id}</h3>
                <b>{order.status}</b>
                <p>
                  {order.customer_name} ·{" "}
                  {new Date(order.created_at).toLocaleString()}
                </p>
                <p>Total: ₹{Number(order.total).toLocaleString("en-IN")}</p>
              </>
            ) : (
              <p>
                No matching order found in this browser. If you placed it on
                another device, please contact our support team.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
