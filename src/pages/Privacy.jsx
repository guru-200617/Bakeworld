import React from "react";

const privacySections = [
  {
    title: "1. Information We Collect",
    intro:
      "When you use our website, we may collect the following information:",
    items: [
      "Full name",
      "Phone number",
      "Email address",
      "Delivery address",
      "Order details and purchase history",
      "Payment transaction details",
    ],
  },
  {
    title: "2. How We Use Your Information",
    intro: "We use your information to:",
    items: [
      "Process and confirm your cake orders.",
      "Arrange delivery or pickup services.",
      "Send order updates and notifications.",
      "Respond to customer questions and complaints.",
      "Improve our products and shopping experience.",
      "Inform customers about offers and promotions, where they have agreed to receive them.",
    ],
  },
  {
    title: "3. Payment Security",
    paragraphs: [
      "We aim to keep your payment information secure. Online payments may be processed through third-party payment providers. We do not intend to store sensitive payment information such as card passwords, CVV numbers, or UPI PINs.",
    ],
  },
  {
    title: "4. Sharing of Information",
    intro:
      "We do not sell or rent customers’ personal information. We may share necessary information with:",
    items: [
      "Delivery partners to deliver orders.",
      "Payment providers to process transactions.",
      "Technical service providers who help operate our website.",
      "Authorities when required by applicable law.",
    ],
  },
  {
    title: "5. Cookies Policy",
    paragraphs: [
      "Our website may use cookies to improve your browsing experience. Cookies help us remember shopping preferences, maintain shopping cart information, and understand website usage.",
      "You can manage or disable cookies through your browser settings.",
    ],
  },
  {
    title: "6. Data Protection",
    paragraphs: [
      "We take reasonable security measures to protect your personal information against unauthorized access, misuse, loss, or disclosure. However, no online platform can guarantee complete security.",
    ],
  },
  {
    title: "7. Customer Rights",
    intro: "Customers may request to:",
    items: [
      "Access their personal information.",
      "Correct inaccurate information.",
      "Request deletion of their personal information, subject to legal requirements.",
      "Withdraw consent for promotional communications.",
      "Ask questions about how their information is used.",
    ],
  },
  {
    title: "8. Third-Party Links",
    paragraphs: [
      "Our website may contain links to third-party services such as WhatsApp or payment platforms. We are not responsible for the privacy practices of those external websites or services.",
    ],
  },
  {
    title: "9. Children’s Privacy",
    paragraphs: [
      "Our website is intended for general customers. We do not knowingly collect personal information from children without appropriate consent.",
    ],
  },
  {
    title: "10. Changes to This Privacy Policy",
    paragraphs: [
      "Rithu’s Cake World may update this Privacy Policy whenever necessary. Any changes will be published on this page.",
    ],
  },
];

export default function Privacy() {
  return (
    <div className="page-shell terms-page">
      <header className="page-title">
        <span>RITHU’S CAKE WORLD</span>
        <h1>Privacy Policy</h1>
        <p>
          <strong>Welcome to Rithu’s Cake World!</strong>
        </p>
        <p>
          At Rithu’s Cake World, we respect your privacy and are committed to
          protecting your personal information. This Privacy Policy explains how
          we collect, use, store, and protect your information when you visit
          our website or place an order.
        </p>
      </header>
      <article className="terms-content">
        {privacySections.map(({ title, intro, paragraphs, items }) => (
          <section className="terms-section" key={title}>
            <h2>{title}</h2>
            {intro && <p>{intro}</p>}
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
          <h2>11. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or how your
            information is handled, please contact us:
          </p>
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
          <strong>Your Privacy Matters to Us!</strong>
          <span>Thank you for trusting Rithu’s Cake World.</span>
          <span>
            Baked with Love, Served with Happiness.{" "}
            <span aria-hidden="true">♥</span>
          </span>
        </footer>
      </article>
    </div>
  );
}
