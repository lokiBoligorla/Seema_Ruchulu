import React, { useContext } from 'react';
import { Star } from 'lucide-react';
import { LightboxContext } from '../App';
import './About.css';

const About = () => {
  const { openLightbox } = useContext(LightboxContext);

  return (
    <section id="about" className="section about-section">
      <div className="container about-container">
        <div className="about-image-wrapper" style={{cursor: 'pointer'}} onClick={() => openLightbox('/images/andhra_meals_1773589807800.png')}>
          <img 
            src="/images/andhra_meals_1773589807800.png" 
            alt="Traditional Andhra Meal" 
            className="about-image"
          />
          <div className="rating-badge">
            <div className="stars">
              <Star size={20} fill="var(--accent-color)" color="var(--accent-color)" />
              <Star size={20} fill="var(--accent-color)" color="var(--accent-color)" />
              <Star size={20} fill="var(--accent-color)" color="var(--accent-color)" />
              <Star size={20} fill="var(--accent-color)" color="var(--accent-color)" />
            </div>
            <div className="rating-text">
              <strong>4.0 Rating</strong>
              <span>500+ happy customers</span>
            </div>
          </div>
        </div>
        
        <div className="about-content">
          <h2 className="section-title text-left">About Seema Ruchulu</h2>
          <div className="about-text">
            <p>
              Located in Uppal, Hyderabad, Seema Ruchulu brings the true taste of Andhra and Rayalaseema cuisine to food lovers who crave bold spices and authentic recipes.
            </p>
            <p>
              Our dishes are prepared using traditional cooking techniques, fresh ingredients, and time-tested family recipes that deliver unforgettable flavours.
            </p>
            <p>
              Whether you're visiting with family, friends, or colleagues, we promise a warm, comfortable dining experience with delicious food and friendly service.
            </p>
          </div>
          
          <div className="about-features">
            <div className="feature">
              <h3>Traditional</h3>
              <p>Authentic Rayalaseema Recipes</p>
            </div>
            <div className="feature">
              <h3>Fresh</h3>
              <p>Locally Sourced Ingredients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
