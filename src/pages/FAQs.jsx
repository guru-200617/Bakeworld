import React from "react";

const questions = [
  [
    "What products are available at Rithu’s Cake World?",
    "We offer a delicious variety of homemade cakes, brownies, cookies, cupcakes, and customized cakes for different occasions.",
  ],
  [
    "How can I place an order?",
    "You can browse our website, select your favourite products, add them to your cart, and proceed to checkout to place your order.",
  ],
  [
    "Do you offer customized cakes?",
    "Yes! We create customized cakes for birthdays, weddings, anniversaries, and other special occasions according to your preferences.",
  ],
  [
    "Can I order cakes for birthdays and special events?",
    "Absolutely! We accept orders for birthdays, weddings, anniversaries, celebrations, and other memorable occasions.",
  ],
  [
    "How far in advance should I order a customized cake?",
    "We recommend placing customized cake orders at least 2–3 days in advance. Larger or more detailed designs may require additional time.",
  ],
  [
    "Are your cakes freshly baked?",
    "Yes! We prepare our cakes and bakery products fresh, using quality ingredients and careful preparation.",
  ],
  [
    "Do you provide home delivery?",
    "Yes! We offer home delivery in our available service areas. Delivery availability and charges will be shown or confirmed during ordering.",
  ],
  [
    "Can I track my order?",
    "Yes! You can use the Track Order option on our website to check the status of your order, if tracking is available for that order.",
  ],
  [
    "Can I cancel or modify my order?",
    "You can contact our customer support as soon as possible to request changes or cancellation. Requests depend on the preparation and delivery status of your order.",
  ],
  [
    "Do you offer eggless cakes?",
    "Please check the product details or contact our team to confirm the availability of eggless options.",
  ],
  [
    "How should I store my cake?",
    "Cakes with cream or perishable fillings should generally be refrigerated. Follow the storage instructions provided with your order.",
  ],
  [
    "Do your products contain allergens?",
    "Some products may contain milk, eggs, wheat, nuts, and other allergens. Please contact us before ordering if you have any food allergies.",
  ],
  [
    "What should I do if I receive a damaged product?",
    "Please contact us immediately with your order details and clear photographs of the product so our team can review the issue.",
  ],
  [
    "How can I contact customer support?",
    "You can contact us through our website, phone, email, or WhatsApp for assistance with orders and product enquiries.",
  ],
];

export default function FAQs() {
  return (
    <div className="page-shell faq-page">
      <header className="page-title">
        <span>HERE TO HELP</span>
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to common questions about our treats and orders.</p>
      </header>
      <section className="faq-list" aria-label="Frequently asked questions">
        {questions.map(([question, answer], index) => (
          <details className="faq-item" key={question}>
            <summary>
              <span>
                {index + 1}. {question}
              </span>
              <b aria-hidden="true">+</b>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
      <section className="faq-contact">
        <h2>Still Have Questions?</h2>
        <p>We are always happy to help you!</p>
        <strong>Rithu’s Cake World</strong>
        <a href="mailto:rithucakes@gmail.com">rithucakes@gmail.com</a>
        <a href="tel:+919876543210">+91 98765 43210</a>
        <span>Coimbatore, Tamil Nadu, India</span>
        <b>
          Baked with Love, Served with Happiness!{" "}
          <span aria-hidden="true">♥</span>
        </b>
      </section>
    </div>
  );
}
