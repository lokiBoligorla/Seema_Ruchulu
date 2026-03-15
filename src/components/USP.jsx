import React from 'react';
import { Flame, Star, Users, Zap, MapPin } from 'lucide-react';
import './USP.css';

const uspItems = [
  {
    icon: <Flame size={32} />,
    title: 'Authentic Andhra Taste',
    description: 'Traditional recipes with bold Rayalaseema flavours.'
  },
  {
    icon: <Star size={32} />,
    title: 'Fresh & Flavorful',
    description: 'Every dish is prepared fresh with quality ingredients.'
  },
  {
    icon: <Users size={32} />,
    title: 'Family Friendly',
    description: 'Comfortable space perfect for families and groups.'
  },
  {
    icon: <Zap size={32} />,
    title: 'Quick Service',
    description: 'Fast and friendly service even during busy hours.'
  },
  {
    icon: <MapPin size={32} />,
    title: 'Convenient Location',
    description: 'Easy access in Uppal, Hyderabad.'
  }
];

const USP = () => {
  return (
    <section className="section usp-section">
      <div className="container">
        <h2 className="section-title">Why People Love Seema Ruchulu</h2>
        <p className="section-subtitle">
          We believe in serving more than just food; we serve memories on a plate.
        </p>
        
        <div className="usp-grid">
          {uspItems.map((item, index) => (
            <div key={index} className="usp-card">
              <div className="usp-icon-wrapper">
                {item.icon}
              </div>
              <h3 className="usp-title">{item.title}</h3>
              <p className="usp-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default USP;
