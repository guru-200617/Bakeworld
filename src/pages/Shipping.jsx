import React from "react";

const shippingSections = [
  {
    title: "1. Delivery Areas",
    items: [
      "We provide home delivery in our available service areas.",
      "Delivery availability depends on your location.",
      "Customers can check delivery availability during checkout.",
      "For locations outside our service area, please contact our support team.",
    ],
  },
  {
    title: "2. Order Processing",
    items: [
      "Orders are processed after successful order confirmation.",
      "Fresh cakes and bakery products are prepared with care.",
      "Customized cake orders may require additional preparation time.",
      "Customers will receive order confirmation after successful booking.",
    ],
  },
  {
    title: "3. Delivery Time",
    items: [
      "Standard orders are generally delivered within 1–3 business days, depending on product availability and location.",
      "Customized cakes may require 2–3 days or more.",
      "Same-day delivery may be available for selected products and locations.",
      "Delivery times are estimates and may change due to unexpected circumstances.",
    ],
  },
  {
    title: "4. Delivery Charges",
    items: [
      "Delivery charges may vary depending on the delivery location and order.",
      "Any applicable delivery fee will be displayed or communicated before order confirmation.",
      "Special delivery offers may be available during promotional periods.",
    ],
  },
  {
    title: "5. Order Tracking",
    items: [
      "Customers can track their orders through the Track Order section on our website, where tracking is available.",
      "Order status may include Confirmed, In Progress, Out for Delivery, and Delivered.",
      "Customers may contact our support team for delivery updates.",
    ],
  },
  {
    title: "6. Delivery Instructions",
    items: [
      "Please provide the correct delivery address and contact number.",
      "Ensure someone is available to receive the order.",
      "Special delivery instructions should be mentioned while placing the order.",
      "Our delivery team may contact you before reaching the destination.",
    ],
  },
  {
    title: "7. Damaged or Incorrect Orders",
    items: [
      "If you receive a damaged, incorrect, or defective product, contact us immediately.",
      "Please share your order ID and clear photographs of the product.",
      "Our team will review the issue and provide an appropriate solution according to our policy.",
    ],
  },
  {
    title: "8. Delayed Deliveries",
    paragraphs: [
      "Delivery may be delayed due to traffic, weather conditions, festivals, or other unexpected situations. We will make reasonable efforts to inform customers about significant delays.",
    ],
  },
  {
    title: "9. Product Handling & Storage",
    items: [
      "All products are packed carefully to maintain freshness.",
      "Customers should refrigerate cakes when required.",
      "Follow the storage instructions provided with the product.",
      "We recommend consuming bakery products within the suggested freshness period.",
    ],
  },
];

export default function Shipping() {
  return (
    <div className="page-shell terms-page">
      <header className="page-title">
        <span>RITHU’S CAKE WORLD</span>
        <h1>Shipping &amp; Delivery Policy</h1>
        <p>
          <strong>Welcome to Rithu’s Cake World!</strong>
        </p>
        <p>
          At Rithu’s Cake World, we believe that every cake deserves to reach
          you fresh, safe, and on time. We take special care in preparing,
          packing, and delivering your favourite bakery products.
        </p>
      </header>
      <article className="terms-content">
        {shippingSections.map(({ title, paragraphs, items }) => (
          <section className="terms-section" key={title}>
            <h2>{title}</h2>
            {paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {items && (
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <section className="terms-section">
          <h2>10. Contact Us</h2>
          <p>For delivery-related questions or assistance, please contact:</p>
          <address>
            <strong>Rithu’s Cake World</strong>
            <span>
              Email:{" "}
              <a href="mailto:rithucakes@gmail.com">rithucakes@gmail.com</a>
            </span>
            <span>
              Phone: <a href="tel:+919876543210">+91 98765 43210</a>
            </span>
            <span>Location: Coimbatore, Tamil Nadu, India</span>
          </address>
        </section>
        <footer className="terms-signoff">
          <strong>Thank you for ordering from Rithu’s Cake World!</strong>
          <span>
            Freshly Baked, Carefully Packed, Delivered with Love.{" "}
            <span aria-hidden="true">♥</span>
          </span>
        </footer>
      </article>
    </div>
  );
}
