import React from "react";

const termsSections = [
  {
    title: "1. General Information",
    paragraphs: [
      "Rithu’s Cake World provides homemade cakes, brownies, cookies, cupcakes, and customized bakery products. We reserve the right to update our website, products, prices, and policies at any time.",
    ],
  },
  {
    title: "2. Product Information",
    items: [
      "All cakes and bakery products are freshly prepared.",
      "Product images are for reference purposes only.",
      "Slight variations in color, decoration, and appearance may occur.",
      "Ingredients and product availability may change depending on availability.",
    ],
  },
  {
    title: "3. Orders & Booking",
    items: [
      "Customers must provide accurate contact and delivery information.",
      "Orders are confirmed only after receiving confirmation from our team.",
      "Customized cake orders should be placed in advance.",
      "Special instructions must be shared while placing the order.",
    ],
  },
  {
    title: "4. Payment Policy",
    items: [
      "Payments must be completed through the available payment methods.",
      "Prices are displayed in Indian Rupees (₹).",
      "Any applicable additional charges will be communicated before order confirmation.",
    ],
  },
  {
    title: "5. Cancellation & Refund Policy",
    items: [
      "Order cancellation requests must be made as early as possible.",
      "Customized and already-prepared orders may not be eligible for cancellation.",
      "Refund eligibility depends on the order status and reason for cancellation.",
      "Approved refunds will be processed through the original payment method where possible.",
    ],
  },
  {
    title: "6. Delivery Policy",
    items: [
      "Delivery times are estimates and may vary due to traffic, weather, or other circumstances.",
      "Customers must provide the correct delivery address and contact number.",
      "Once an order is delivered, customers are responsible for checking the product condition.",
    ],
  },
  {
    title: "7. Food Safety & Allergies",
    items: [
      "Our products may contain milk, eggs, wheat, nuts, and other allergens.",
      "Customers should inform us about allergies before placing an order.",
      "Products should be stored according to the instructions provided.",
    ],
  },
  {
    title: "8. Custom Cake Orders",
    items: [
      "Customers must provide clear details about cake size, flavor, design, and message.",
      "Custom designs may have slight variations from reference images.",
      "Changes to confirmed orders are subject to availability.",
    ],
  },
  {
    title: "9. Website Usage",
    items: [
      "Customers must not misuse our website or submit false information.",
      "All website content, images, logos, and designs belong to Rithu’s Cake World unless otherwise stated.",
      "Unauthorized copying or reproduction is not permitted.",
    ],
  },
  {
    title: "10. Privacy Policy",
    paragraphs: [
      "Customer information is used to process orders, arrange deliveries, and provide customer support. We do not intentionally share personal information with unauthorized parties.",
    ],
  },
  {
    title: "11. Changes to Terms",
    paragraphs: [
      "Rithu’s Cake World reserves the right to modify these Terms & Conditions whenever necessary. Updated terms will be published on this page.",
    ],
  },
];

export default function Terms() {
  return (
    <div className="page-shell terms-page">
      <header className="page-title">
        <span>RITHU’S CAKE WORLD</span>
        <h1>Terms &amp; Conditions</h1>
        <p>
          <strong>Welcome to Rithu’s Cake World!</strong>
        </p>
        <p>
          These Terms &amp; Conditions explain the rules for using our website
          and purchasing our bakery products. By accessing our website or
          placing an order, you agree to the following terms.
        </p>
      </header>
      <article className="terms-content">
        {termsSections.map(({ title, paragraphs, items }) => (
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
          <h2>12. Contact Information</h2>
          <p>
            For questions, complaints, or order-related support, please contact
            us:
          </p>
          <address>
            <strong>Rithu’s Cake World</strong>
            <span>Location: Coimbatore, Tamil Nadu</span>
            <span>
              Email:{" "}
              <a href="mailto:rithucakes@gmail.com">rithucakes@gmail.com</a>
            </span>
            <span>
              Phone: <a href="tel:+919876543210">+91 98765 43210</a>
            </span>
          </address>
        </section>
        <footer className="terms-signoff">
          <strong>Thank you for choosing Rithu’s Cake World!</strong>
          <span>
            Baked with Love, Served with Happiness.{" "}
            <span aria-hidden="true">♥</span>
          </span>
        </footer>
      </article>
    </div>
  );
}
