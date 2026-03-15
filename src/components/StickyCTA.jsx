import React, { useState, useEffect } from 'react';
import { Phone, MapPin, ShoppingBag } from 'lucide-react';
import './StickyCTA.css';

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA only after scrolling down a bit
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="sticky-cta-container mobile-only">
      <div className="sticky-cta">
        <a href="tel:07993185945" className="sticky-btn">
          <Phone size={20} />
          <span>Call Now</span>
        </a>
        <div className="sticky-divider"></div>
        <a href="#contact" className="sticky-btn">
          <MapPin size={20} />
          <span>Directions</span>
        </a>
        <div className="sticky-divider"></div>
        <a href="#menu" className="sticky-btn highlight">
          <ShoppingBag size={20} />
          <span>Order</span>
        </a>
      </div>
    </div>
  );
};

export default StickyCTA;
