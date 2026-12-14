import React from "react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data";
export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");
  const category = params.get("category") || "All";
  const shown = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(search.toLowerCase()),
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, search, sort]);
  return (
    <div className="page-shell shop-page">
      <div className="page-title">
        <span>FRESHLY BAKED FOR YOU</span>
        <h1>Our Shop</h1>
        <p>Find your new favourite sweet treat.</p>
      </div>
      <div className="shop-layout">
        <aside className="filters">
          <h3>Categories</h3>
          {categories.map((c) => (
            <button
              className={category === c ? "filter-active" : ""}
              onClick={() => setParams(c === "All" ? {} : { category: c })}
              key={c}
            >
              {c}
            </button>
          ))}
          <hr />
          <h3>Price Range</h3>
          <label>
            <input
              type="checkbox"
              onChange={(e) => setSearch(e.target.checked ? "" : "")}
            />{" "}
            Under ₹500
          </label>
          <label>
            <input type="checkbox" /> ₹500 – ₹1000
          </label>
          <label>
            <input type="checkbox" /> Above ₹1000
          </label>
        </aside>
        <div className="shop-results">
          <div className="shop-toolbar">
            <div>
              <b>{category === "All" ? "All Products" : category}</b>
              <span> · {shown.length} items</span>
            </div>
            <div className="shop-tools">
              <label className="search-field">
                <Search size={15} />
                <input
                  placeholder="Search cakes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="popular">Popular</option>
                <option value="rating">Top rated</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </div>
          </div>
          {shown.length ? (
            <div className="product-grid">
              {shown.map((p) => (
                <ProductCard product={p} key={p.id} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No products found. Try another search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
