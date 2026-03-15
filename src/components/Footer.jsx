import React from 'react';
import { Star } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2 className="footer-logo">Seema Ruchulu</h2>
          <p className="footer-desc">
            Authentic Andhra & Rayalaseema cuisine in Uppal, Hyderabad. Experience the tradition in every bite.
          </p>
          <div className="social-proof">
            <div className="stars">
              <Star size={16} fill="var(--accent-color)" color="var(--accent-color)" />
              <Star size={16} fill="var(--accent-color)" color="var(--accent-color)" />
              <Star size={16} fill="var(--accent-color)" color="var(--accent-color)" />
              <Star size={16} fill="var(--accent-color)" color="var(--accent-color)" />
            </div>
            <span>4.0 Rating • 500+ Reviews</span>
          </div>
        </div>

        <div className="footer-links-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Seema Ruchulu. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
