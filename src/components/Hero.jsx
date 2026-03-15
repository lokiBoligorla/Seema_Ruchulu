import React from 'react';
import { Phone, MapPin, CheckCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Authentic Andhra Flavours That Feel Like Home
          </h1>
          <p className="hero-subtitle">
            Experience the rich and traditional taste of Rayalaseema and Andhra cuisine at Seema Ruchulu, Uppal. Loved by food enthusiasts and rated 4.0★ by 500+ customers.
          </p>
          
          <div className="hero-highlights">
            <span className="highlight-item"><CheckCircle size={16} /> Family Friendly</span>
            <span className="highlight-item"><CheckCircle size={16} /> Authentic Recipes</span>
            <span className="highlight-item"><CheckCircle size={16} /> Dine-In • Takeaway • Delivery</span>
          </div>

          <div className="hero-special-feature">
            <div className="feature-badge">Signature Dish</div>
            <div className="feature-text">
              <span className="dish-name">Ragi Mudda [Sangati] with Natu Kodi Pulusu</span>
              <span className="dish-price">₹80.00</span>
            </div>
            <p className="feature-desc">Experience the true fire of Rayalaseema</p>
          </div>

          <div className="hero-actions">
            <a href="tel:07993185945" className="btn btn-primary btn-large">
              <Phone size={20} /> Call Now
            </a>
            <a href="#contact" className="btn btn-secondary btn-large">
              <MapPin size={20} /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
