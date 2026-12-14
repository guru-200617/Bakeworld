import React from "react";
import { Link } from "react-router-dom";
import {
  CakeSlice,
  Heart,
  Leaf,
  PackageCheck,
  Sparkles,
  Truck,
} from "lucide-react";

const reasons = [
  {
    icon: Heart,
    title: "Homemade with Love",
    text: "Every cake and sweet is prepared with genuine care, patience, and passion in every detail.",
  },
  {
    icon: Leaf,
    title: "Premium Ingredients",
    text: "We select fresh, quality ingredients so every bite feels rich, balanced, and memorable.",
  },
  {
    icon: CakeSlice,
    title: "Freshly Baked",
    text: "Made fresh for your order, never compromising on taste, softness, or presentation.",
  },
  {
    icon: Sparkles,
    title: "Custom Cake Designs",
    text: "Personalized styles, colours, flavours, and messages crafted especially for your celebration.",
  },
  {
    icon: Truck,
    title: "Safe & Timely Delivery",
    text: "Thoughtfully packed, carefully handled, and delivered on time with the same sweetness.",
  },
];

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <span className="eyebrow">BAKED WITH LOVE, SERVED WITH HAPPINESS</span>
        <h1>About Rithu’s Cake World</h1>
        <div className="about-title-line" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <p className="about-tagline">Every Cake Tells a Sweet Story!</p>
        <p>
          Welcome to <strong>Rithu’s Cake World</strong>, where every bite is
          made with love, passion, and perfection. We believe that every
          celebration deserves something special, and our delicious homemade
          cakes, brownies, cookies, and cupcakes make every moment sweeter.
        </p>
        <p>
          Our journey began with a simple passion for baking and a dream of
          sharing happiness through delicious treats. We prepare every product
          using premium-quality ingredients, fresh flavors, and careful
          attention to detail.
        </p>
      </section>

      <section className="about-purpose">
        <article>
          <span>OUR MISSION</span>
          <h2>Make every celebration sweeter</h2>
          <p>
            To bring happiness to every celebration by creating delicious,
            fresh, and beautifully designed cakes that everyone can enjoy.
          </p>
        </article>
        <article>
          <span>OUR VISION</span>
          <h2>Make every occasion unforgettable</h2>
          <p>
            To become a trusted destination for homemade cakes and bakery
            treats, making every special occasion unforgettable.
          </p>
        </article>
      </section>

      <section className="about-reasons">
        <div className="section-heading">
          <span>✦</span>
          <h2>Why Choose Us?</h2>
          <span>✦</span>
        </div>
        <div className="about-title-line why-choose-line" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <p className="about-reason-intro">
          Thoughtfully baked, beautifully finished, and always made to create a
          sweeter celebration.
        </p>
        <div className="about-reason-grid">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <article className="about-reason" key={title}>
              <span className="reason-number">0{index + 1}</span>
              <div className="reason-icon">
                <Icon />
              </div>
              <h3>{title}</h3>
              <div className="reason-line" aria-hidden="true">
                <span />
              </div>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <PackageCheck aria-hidden="true" />
        <h2>Make Every Celebration Sweeter!</h2>
        <p>
          Whether it's a birthday, anniversary, wedding, or a simple sweet
          craving, Rithu’s Cake World is here to make your moments memorable.
        </p>
        <strong>
          Baked with Love, Served with Happiness!{" "}
          <span aria-hidden="true">♥</span>
        </strong>
        <Link to="/shop" className="gold-button">
          EXPLORE OUR TREATS
        </Link>
      </section>
    </div>
  );
}
