import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-title text-left">Visit Seema Ruchulu</h2>
            <p className="contact-desc">
              Come experience the authentic taste of Andhra and Rayalaseema. We look forward to serving you!
            </p>

            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3>Address</h3>
                  <p>2-1-33/6, LB Nagar – Uppal Rd<br/>Rajnagar Colony, Uppal<br/>Hyderabad, Telangana 500039</p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h3>Phone</h3>
                  <p><a href="tel:07993185945">079931 85945</a></p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <Clock size={24} />
                </div>
                <div>
                  <h3>Opening Hours</h3>
                  <p>Open Daily<br/>6:00 AM – 10:30 PM</p>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a href="tel:07993185945" className="btn btn-primary">
                📞 Call Now
              </a>
              <a href="https://maps.google.com/?q=Seema+Ruchulu+Uppal+Hyderabad" target="_blank" rel="noreferrer" className="btn btn-secondary">
                🗺 Get Directions
              </a>
            </div>
          </div>

          <div className="contact-map">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.6186498871324!2d78.55627!3d17.38202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb98a123f1bd7%3A0x1b44ecdddfbc0c4d!2sUppal%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Seema Ruchulu Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
