import React from "react";
import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Phone,
  MapPin,
  Mail,
  ShieldCheck,
} from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-brand">
        <div className="brand brand-light">
          <img
            className="brand-logo footer-brand-logo"
            src="/rithus-baker-logo.png"
            alt=""
          />
          <span className="brand-copy">
            <span>Rithu’s</span>
            <small>CAKE WORLD</small>
          </span>
        </div>
        <p>
          Homemade with love,
          <br />
          baked for happiness.
        </p>
        <div className="socials">
          <a href="#instagram">
            <Instagram />
          </a>
          <a href="#facebook">
            <Facebook />
          </a>
        </div>
      </div>
      <div>
        <h4>Quick Links</h4>
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/about">About Us</Link>
        <Link to="/orders">Track Order</Link>
        <Link className="admin-link" to="/admin">
          <ShieldCheck size={14} /> Admin
        </Link>
      </div>
      <div>
        <h4>Customer Service</h4>
        <Link to="/faqs">FAQs</Link>
        <Link to="/shipping">Shipping & Delivery</Link>
        <Link to="/terms">Terms & Conditions</Link>
        <Link to="/privacy">Privacy Policy</Link>
      </div>
      <div>
        <h4>Contact Us</h4>
        <p>
          <Phone size={14} /> +91 98765 43210
        </p>
        <p>
          <Mail size={14} /> rithuscakeworld@gmail.com
        </p>
        <p>
          <MapPin size={14} /> Thanjavur, Tamil Nadu
        </p>
        <p>Mon – Sun: 9:00 AM – 9:00 PM</p>
      </div>
      <div className="copyright">
        © 2026 Rithu’s Cake World. All rights reserved.{" "}
        <span>UPI · Visa · Mastercard</span>
      </div>
    </footer>
  );
}
