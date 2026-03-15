import React, { useState } from 'react';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import USP from './components/USP';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import StickyCTA from './components/StickyCTA';
import Footer from './components/Footer';

export const LightboxContext = React.createContext();

function App() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxSlides, setLightboxSlides] = useState([]);

  const openLightbox = (slideData) => {
    // slideData can be a string (image url) or an object with type 'customNode'
    if (typeof slideData === 'string') {
      setLightboxSlides([{ type: 'image', src: slideData }]);
    } else {
      setLightboxSlides([slideData]);
    }
    setLightboxIndex(0);
    setLightboxOpen(true);
  };
  return (
    <LightboxContext.Provider value={{ openLightbox }}>
      <div className="app-container">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Menu />
          <USP />
          <Testimonials />
          <Gallery />
          <Contact />
        </main>
        <StickyCTA />
        <Footer />
        
        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          index={lightboxIndex}
          slides={lightboxSlides}
          render={{
            slide: ({ slide }) => {
              if (slide.type === 'customNode' && slide.content) {
                return (
                  <div className="lightbox-custom-node-container" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {slide.content}
                  </div>
                );
              }
              // Return undefined to let lightbox render default types (images)
              return undefined; 
            }
          }}
        />
      </div>
    </LightboxContext.Provider>
  );
}

export default App;
