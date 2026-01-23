// src/components/Footer.jsx
import React from 'react';
import "../css/Footer.css";

export default function Footer() {
  return (
    
    <footer className="footer">
      <div className="footer-container">

        {/* بخش برند */}
        <div className="footer-brand">
          <h2>🛍️ My Shop</h2>
          <p>Digital meets fashion</p>
        </div>

        {/* لینک‌ها */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* تماس */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>Email: info@myshop.com</p>
          <p>Phone: +1 234 567 890</p>
        </div>

        {/* شبکه‌های اجتماعی */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <a href="#"><img src="/uploads/facebook.png" alt="Facebook" /></a>
          <a href="#"><img src="/uploads/twitter.png" alt="Twitter" /></a>
          <a href="#"><img src="/uploads/instagram.png" alt="Instagram" /></a>
        </div>
      </div>

      {/* کپی‌رایت */}
      <div className="footer-bottom">
        <p>© 2025 My Shop. All rights reserved.</p>
      </div>
    </footer>
  );
}
