import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import { useCart } from "../context/CartContext";
import { money } from "../data";
import { isProductAvailable } from "../services/productAvailability";
export default function ProductCard({ product }) {
  const { add } = useCart();
  const [liked, setLiked] = useState(false);
  const [available, setAvailable] = useState(() => isProductAvailable(product));
  const [weight, setWeight] = useState(
    product.defaultWeight || (product.priceOptions ? "1 kg" : product.weight),
  );
  const price = product.priceOptions
    ? product.priceOptions[weight]
    : product.price;
  useEffect(() => {
    const syncAvailability = () => setAvailable(isProductAvailable(product));
    window.addEventListener("storage", syncAvailability);
    return () => window.removeEventListener("storage", syncAvailability);
  }, [product]);
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
        <button
          className={liked ? "heart liked" : "heart"}
          onClick={() => setLiked(!liked)}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={17} fill={liked ? "currentColor" : "none"} />
        </button>
        {!available ? (
          <span className="product-unavailable-tag">Unavailable</span>
        ) : (
          product.featured && (
            <span className="product-tag">
              <Star size={11} fill="currentColor" /> Popular
            </span>
          )
        )}
      </div>
      <div className="product-info">
        <div className="product-topline">
          <span className="product-category">{product.category}</span>
          {product.rating && (
            <span className="product-rating">
              <Star size={13} fill="currentColor" /> {product.rating}{" "}
              <small>({product.reviews})</small>
            </span>
          )}
        </div>
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <p className="product-description">{product.description}</p>
        {product.priceOptions && (
          <label className="product-weight-select">
            <span>Weight</span>
            <select
              aria-label={`Choose weight for ${product.name}`}
              value={weight}
              onChange={(event) => setWeight(event.target.value)}
            >
              {Object.keys(product.priceOptions).map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
        )}
        <div className="product-buy-row">
          <strong>{money(price)}</strong>
          <button
            className="add-button"
            disabled={!available}
            onClick={() => add({ ...product, weight, price })}
          >
            {available ? (
              <>
                <ShoppingBag size={14} /> Add to Cart
              </>
            ) : (
              "Unavailable"
            )}
          </button>
        </div>
        <Link className="product-details-link" to={`/product/${product.id}`}>
          <Eye size={13} /> View Details
        </Link>
      </div>
    </article>
  );
}
