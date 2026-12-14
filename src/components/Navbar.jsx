import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Search, Menu, X, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
export default function Navbar() {
  const { count, setOpen } = useCart();
  const [mobile, setMobile] = useState(false);
  const links = [
    ["Home", "/"],
    ["Shop", "/shop"],
    ["Cakes", "/shop?category=Cakes"],
    ["Brownies", "/shop?category=Brownies"],
    ["Cookies", "/shop?category=Cookies"],
    ["Custom Cakes", "/shop?category=Custom%20Cakes"],
    ["About Us", "/about"],
  ];
  return (
    <header className="site-header">
      <div className="top-strip">
        <span>✦ 100% Homemade</span>
        <span>✦ Premium Ingredients</span>
        <span>✦ Baked with Love</span>
        <div className="top-right">
          Track Order&nbsp; · &nbsp;Help & Support
        </div>
      </div>
      <div className="nav-inner">
        <Link to="/" className="brand">
          <img className="brand-logo" src="/rithus-baker-logo.png" alt="" />
          <span className="brand-copy">
            <span>Rithu’s</span>
            <small>CAKE WORLD</small>
          </span>
        </Link>
        <button
          className="mobile-toggle"
          onClick={() => setMobile(!mobile)}
          aria-label="Toggle menu"
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav className={mobile ? "nav-links show" : "nav-links"}>
          {links.map(([label, to]) => (
            <NavLink key={label} to={to} onClick={() => setMobile(false)}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <Link to="/shop" aria-label="Search">
            <Search size={19} />
          </Link>
          <button
            onClick={() => setOpen(true)}
            aria-label="Shopping bag"
            className="bag-button"
          >
            <ShoppingBag size={20} />
            <i>{count}</i>
          </button>
          <Link
            to="/admin"
            className="admin-nav-icon"
            aria-label="Admin dashboard"
          >
            <ShieldCheck size={20} />
          </Link>
        </div>
      </div>
    </header>
  );
}
