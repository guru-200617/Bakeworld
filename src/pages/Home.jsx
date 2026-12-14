import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Leaf,
  CakeSlice,
  Truck,
  ShieldCheck,
  Star,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import HeroCake from "../components/HeroCake";
import { products, categories } from "../data";
const categoryImages = {
  Cakes: products[0].image,
  Brownies: products[3].image,
  Cookies: products[4].image,
  Cupcakes: products[5].image,
};
const categoryDescriptions = {
  Cakes: "Freshly baked cakes for every celebration.",
  Brownies: "Rich, fudgy bites for chocolate lovers.",
  Cookies: "Crisp, buttery treats baked with care.",
  Cupcakes: "Little cakes made to brighten your day.",
};
export default function Home() {
  const [reviews, setReviews] = useState([
    {
      name: "Priya S.",
      rating: "5.0",
      feedback:
        "The cake was so fresh and delicious. Everyone loved it! Highly recommended.",
    },
    {
      name: "Arjun K.",
      rating: "5.0",
      feedback:
        "Amazing brownies! The perfect balance of chocolate and sweetness.",
    },
    {
      name: "Meena R.",
      rating: "4.8",
      feedback: "Packaging was beautiful and delivery was on time. Thank you!",
    },
  ]);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewFeedback, setReviewFeedback] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  function handleReviewSubmit(event) {
    event.preventDefault();
    const name = reviewName.trim();
    const feedback = reviewFeedback.trim();
    if (!name || !feedback) {
      event.currentTarget.elements.customerName.setCustomValidity(
        name ? "" : "Please enter your name.",
      );
      event.currentTarget.elements.customerFeedback.setCustomValidity(
        feedback ? "" : "Please enter your feedback.",
      );
      event.currentTarget.reportValidity();
      return;
    }
    setReviews((current) => [
      ...current,
      { name, rating: Number(reviewRating).toFixed(1), feedback },
    ]);
    setReviewName("");
    setReviewRating("5");
    setReviewFeedback("");
    setReviewSubmitted(true);
  }
  return (
    <div className="home-page">
      <section className="hero">
        <HeroCake />
        <div className="hero-copy">
          <span className="eyebrow">MADE FRESH · MADE WITH LOVE</span>
          <h1>
            Handmade with love,
            <br />
            Baked for happiness
          </h1>
          <p>
            Discover our premium homemade cakes,
            <br />
            brownies, cookies and more.
          </p>
          <div className="hero-actions">
            <Link className="gold-button" to="/shop">
              SHOP NOW <ArrowRight size={15} />
            </Link>
            <a
              className="outline-button"
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
            >
              ☏ &nbsp; ORDER ON WHATSAPP
            </a>
          </div>
        </div>
        <div className="quality-seal">
          PREMIUM
          <br />
          <b>Quality</b>
          <br />
          BAKED FRESH
        </div>
      </section>
      <section className="promise-row">
        <div>
          <CakeSlice />
          <b>HOMEMADE</b>
          <span>
            Made in small batches
            <br />
            with care
          </span>
        </div>
        <div>
          <Leaf />
          <b>PREMIUM INGREDIENTS</b>
          <span>
            We use the finest &<br />
            fresh ingredients
          </span>
        </div>
        <div>
          <CakeSlice />
          <b>FRESHLY BAKED</b>
          <span>
            Baked fresh
            <br />
            for every order
          </span>
        </div>
        <div>
          <Truck />
          <b>SAFE DELIVERY</b>
          <span>
            Packed safely,
            <br />
            delivered with love
          </span>
        </div>
      </section>
      <section className="section shop-category-section">
        <div className="section-heading">
          <span>✦</span>
          <h2>Shop by Category</h2>
          <span>✦</span>
        </div>
        <p className="category-intro">
          From celebration cakes to delicious everyday treats, find your
          favourite freshly baked delights.
        </p>
        <div className="category-divider" aria-hidden="true">
          <span></span>
          <i>✦</i>
          <span></span>
        </div>
        <div className="category-grid">
          {categories.slice(1, 5).map((c) => (
            <Link
              className="category-tile"
              to={`/shop?category=${encodeURIComponent(c)}`}
              key={c}
            >
              <img src={categoryImages[c]} alt={c} />
              <div>
                <b>{c.toUpperCase()}</b>
                <p>{categoryDescriptions[c]}</p>
                <span>Explore Now →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="shop-points-section">
        <div className="section-heading">
          <span>✦</span>
          <h2>A Little More to Love</h2>
          <span>✦</span>
        </div>
        <div className="shop-points-grid">
          <article>
            <CakeSlice />
            <h3>Made with Care</h3>
            <p>Small-batch bakes prepared fresh for your order.</p>
          </article>
          <article>
            <Star />
            <h3>Custom Cakes</h3>
            <p>Add a personal touch to your next celebration.</p>
          </article>
          <article>
            <ArrowRight />
            <h3>Easy Ordering</h3>
            <p>Shop online or place an order through WhatsApp.</p>
          </article>
          <article>
            <Truck />
            <h3>Order Updates</h3>
            <p>Check your order status online whenever you need.</p>
          </article>
        </div>
      </section>
      <section className="section best-section">
        <div className="section-heading">
          <span>✦</span>
          <h2>Best Sellers</h2>
          <span>✦</span>
        </div>
        <p className="best-sellers-intro">
          Discover the treats our customers come back for, freshly baked with
          love.
        </p>
        <div className="best-sellers-divider" aria-hidden="true">
          <span></span>
          <i>✦</i>
          <span></span>
        </div>
        <Link className="view-all" to="/shop">
          View All Products →
        </Link>
        <div className="product-grid">
          {products
            .filter((p) => p.featured)
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
        <div className="best-sellers-note">
          <span>FAVOURITES</span>
          <p>
            Picked by our customers, baked fresh, and made to bring joy to every
            bite.
          </p>
        </div>
      </section>
      <section className="promo-grid">
        <div className="promo custom-promo">
          <div>
            <h3>Custom Cakes</h3>
            <p>
              Make your celebrations
              <br />
              extra special with our
              <br />
              custom made cakes.
            </p>
            <Link
              to="/shop?category=Custom%20Cakes"
              className="gold-button small"
            >
              ORDER NOW
            </Link>
          </div>
          <img src={products[7].image} alt="Custom cake" />
        </div>
        <div className="promo offer-promo">
          <div>
            <h3>Special Offer</h3>
            <p>
              Enjoy up to 15% OFF on
              <br />
              selected products.
            </p>
            <Link to="/shop" className="gold-button small">
              SHOP NOW
            </Link>
          </div>
          <img src={products[3].image} alt="Brownies" />
          <span className="offer-seal">
            UP TO
            <br />
            <b>15%</b>
            <br />
            OFF
          </span>
        </div>
      </section>
      <section className="section testimonials">
        <div className="section-heading">
          <span>✦</span>
          <h2>Customer Experiences</h2>
          <span>✦</span>
        </div>
        <p className="customer-intro">
          From celebration cakes to everyday treats, discover what customers
          love about their Rithu’s Cake World experience.
        </p>
        <div className="customer-divider" aria-hidden="true">
          <span></span>
          <i>✦</i>
          <span></span>
        </div>
        <div className="customer-experience-grid">
          {reviews.map(({ name, rating, feedback }, index) => (
            <article
              className="customer-experience-card"
              key={`${name}-${index}`}
            >
              <div className="customer-experience-top">
                <h3>{name}</h3>
                <div>
                  <span
                    className="customer-stars"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {"★".repeat(Math.round(Number(rating)))}
                    {"☆".repeat(5 - Math.round(Number(rating)))}
                  </span>
                  <span className="customer-rating">{rating} / 5</span>
                </div>
              </div>
              <p>{feedback}</p>
            </article>
          ))}
        </div>
        <form className="customer-feedback-form" onSubmit={handleReviewSubmit}>
          <div className="customer-form-heading">
            <h3>Share your experience</h3>
            <p>We’d love to hear what you think about your order.</p>
          </div>
          <div className="customer-form-fields">
            <label>
              Your name
              <input
                name="customerName"
                value={reviewName}
                onChange={(event) => {
                  event.target.setCustomValidity("");
                  setReviewName(event.target.value);
                  setReviewSubmitted(false);
                }}
                required
                maxLength={60}
                placeholder="Enter your name"
              />
            </label>
            <label>
              Your rating
              <select
                name="customerRating"
                value={reviewRating}
                onChange={(event) => {
                  setReviewRating(event.target.value);
                  setReviewSubmitted(false);
                }}
              >
                <option value="5">★★★★★ — Excellent</option>
                <option value="4">★★★★☆ — Very good</option>
                <option value="3">★★★☆☆ — Good</option>
                <option value="2">★★☆☆☆ — Fair</option>
                <option value="1">★☆☆☆☆ — Poor</option>
              </select>
            </label>
            <label className="customer-feedback-field">
              Your feedback
              <textarea
                name="customerFeedback"
                value={reviewFeedback}
                onChange={(event) => {
                  event.target.setCustomValidity("");
                  setReviewFeedback(event.target.value);
                  setReviewSubmitted(false);
                }}
                required
                maxLength={500}
                placeholder="Tell us about your experience"
              />
            </label>
          </div>
          <div className="customer-form-submit">
            <button className="gold-button" type="submit">
              SUBMIT FEEDBACK
            </button>
            {reviewSubmitted && (
              <p className="customer-feedback-success" role="status">
                Thank you! Your feedback has been added.
              </p>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
