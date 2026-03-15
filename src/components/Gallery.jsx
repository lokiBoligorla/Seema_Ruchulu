import React, { useContext } from 'react';
import { LightboxContext } from '../App';
import './Gallery.css';

const galleryImages = [
  { src: '/images/natu_kodi_biryani_1773589677789.png', alt: 'Natu Kodi Biryani' },
  { src: '/images/garlic_fish_fry_1773589749303.png', alt: 'Garlic Fish Fry' },
  { src: '/images/andhra_meals_1773589807800.png', alt: 'Andhra Meals' },
  { src: '/images/Image1.jpeg', alt: 'Our Menu Card' },
  { src: '/images/chicken_wings_1773589763980.png', alt: 'Chicken Wings' },
  { src: '/images/restaurant_ambience_1773589823961.png', alt: 'Restaurant Ambience' },
  { src: '/images/happy_customers_1773589841474.png', alt: 'Happy Customers' }
];

const Gallery = () => {
  const { openLightbox } = useContext(LightboxContext);

  return (
    <section className="section gallery-section">
      <div className="container-fluid padding-0">
        <div className="gallery-header container">
          <h2 className="section-title">Food & Ambience</h2>
          <p className="section-subtitle">Take a glimpse into the Seema Ruchulu experience.</p>
        </div>
        
        <div className="gallery-grid">
          {galleryImages.map((img, index) => (
            <div key={index} className="gallery-item" onClick={() => openLightbox(img.src)} style={{cursor: 'pointer'}}>
              <img src={img.src} alt={img.alt} className="gallery-img" />
              <div className="gallery-overlay">
                <span className="gallery-caption">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
