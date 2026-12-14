import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Minus, Plus, ShoppingBag } from "lucide-react";
import { products, money } from "../data";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import { isProductAvailable } from "../services/productAvailability";
export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id) || products[0];
  const [available, setAvailable] = useState(() => isProductAvailable(product));
  const [qty, setQty] = useState(1);
  const [weight, setWeight] = useState(
    product.defaultWeight || (product.priceOptions ? "1 kg" : product.weight),
  );
  const { add } = useCart();
  const weights = product.priceOptions
    ? Object.keys(product.priceOptions)
    : ["500 g", "1 kg", "1.5 kg", "2 kg"];
  const price = product.priceOptions
    ? product.priceOptions[weight]
    : product.price;
  useEffect(() => {
    setQty(1);
    setWeight(
      product.defaultWeight || (product.priceOptions ? "1 kg" : product.weight),
    );
    const syncAvailability = () => setAvailable(isProductAvailable(product));
    window.addEventListener("storage", syncAvailability);
    return () => window.removeEventListener("storage", syncAvailability);
  }, [product.id]);
  if (!available)
    return (
      <div className="page-shell">
        <div className="page-title">
          <span>PRODUCT STATUS</span>
          <h1>{product.name}</h1>
          <p className="product-unavailable-message">
            This product is currently unavailable.
          </p>
          <Link className="gold-button" to="/shop">
            BACK TO SHOP
          </Link>
        </div>
      </div>
    );
  return (
    <div className="page-shell">
      <div className="breadcrumbs">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.name}
      </div>
      <div className="detail-layout">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{product.category.toUpperCase()}</span>
          <h1>{product.name}</h1>
          {product.rating && (
            <div className="rating">
              <Star size={15} fill="currentColor" /> {product.rating}{" "}
              <span>({product.reviews} reviews)</span>
            </div>
          )}
          <h2>{money(price)}</h2>
          <p>{product.description}</p>
          <label className="field-label">Choose size</label>
          <div className="weight-options">
            {weights.map((w) => (
              <button
                className={weight === w ? "selected" : ""}
                onClick={() => setWeight(w)}
                key={w}
              >
                {w}
              </button>
            ))}
          </div>
          <label className="field-label">Quantity</label>
          <div className="quantity large">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>
              <Minus />
            </button>
            {qty}
            <button onClick={() => setQty(qty + 1)}>
              <Plus />
            </button>
          </div>
          <button
            className="gold-button"
            onClick={() => add({ ...product, weight, price }, qty)}
          >
            <ShoppingBag size={16} /> ADD TO CART
          </button>
          <p className="whatsapp-note">
            ☘ Freshly prepared · Order on WhatsApp available
          </p>
        </div>
      </div>
      <section className="section">
        <div className="section-heading">
          <span>✦</span>
          <h2>You May Also Like</h2>
          <span>✦</span>
        </div>
        <div className="product-grid">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
    </div>
  );
}
