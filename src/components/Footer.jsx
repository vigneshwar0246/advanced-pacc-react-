
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Link to="/home" className="footer-brand">
          <img src="/logo.png" alt="7MINS Logo" />
        </Link>

        <p>
          Timeless elegance. Modern precision.
          <br />
          Every second matters.
        </p>

        <div className="footer-links">
          <Link to="/home">Home</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 7MINS. All rights reserved.</span>
        <span>THE ART OF TIME.</span>
      </div>
    </footer>
  );
}

export default Footer;
