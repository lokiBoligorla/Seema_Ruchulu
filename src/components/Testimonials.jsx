import React, { useContext } from 'react';
import { Star, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { LightboxContext } from '../App';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './Testimonials.css';

const googleReviews = [
  {
    id: 1,
    name: "rohit reghunath",
    text: "Im from Kerala here in Hyderabad as a part of business tour recently we went to seema ruchulu restaurant for the first time and had a great experience. The ambience is lovely and family-friendly, and the service was excellent.",
    rating: 5,
    role: "Local Guide",
    time: "3 months ago"
  },
  {
    id: 2,
    name: "Pradeep Kamadana",
    text: "Had a delightful experience of having great lunch here after a hard day's work. The Kodi Pulao and Paneer Biryani were absolutely sumptuous. They were piping hot and especially the taste of pulao is excellent.",
    rating: 5,
    role: "Local Guide",
    time: "4 months ago"
  },
  {
    id: 3,
    name: "pratheek k",
    text: "Seema Ruchulu is a paradise for anyone who loves authentic Andhra cuisine. Every dish bursts with rich, traditional flavors that truly reflect the essence of Rayalaseema and Andhra cooking.",
    rating: 5,
    role: "2 reviews",
    time: "3 months ago"
  },
  {
    id: 4,
    name: "narava madhu",
    text: "Food is very Good. Ordered Ragi mudha, Natukodi pulusu.",
    rating: 5,
    role: "Local Guide",
    time: "a year ago"
  },
  {
    id: 5,
    name: "Abishek Meriga",
    text: "Best spicy 🥵 food and pure telangana and Andhra non veg food. Recommend for spicy non veg lovers. Natu kodi pulav is sooo good.",
    rating: 5,
    role: "6 reviews",
    time: "3 weeks ago"
  },
  {
    id: 6,
    name: "kumar laxman",
    text: "It was a good experience to spice lovers 🫠 ambiance,food and service was excellent 🙂",
    rating: 4,
    role: "5 reviews",
    time: "a month ago"
  },
  {
    id: 7,
    name: "Laasya Veeresh",
    text: "Delicious 😋 Tasted Spicy dishes with family after a long time in Hyderabad while for long time from Rayalaseema.",
    rating: 5,
    role: "2 reviews",
    time: "a month ago"
  },
  {
    id: 8,
    name: "Varsha Marthineni",
    text: "Delicious food 😋 with good ambience. Right place to hang out with friends and family members. Must must try.",
    rating: 5,
    role: "1 review",
    time: "3 weeks ago"
  },
  {
    id: 9,
    name: "akash reddy",
    text: "Really enjoyed the pulav here fresh flavourful and nicely cooked Really good meal 😋",
    rating: 5,
    role: "4 reviews",
    time: "3 weeks ago"
  },
  {
    id: 10,
    name: "Bommala Shivanigrace",
    text: "Affable Owner and Good service, The food is scrumptious, Loved the spice levels🤤😍☺️",
    rating: 5,
    role: "4 reviews",
    time: "a month ago"
  }
];

const Testimonials = () => {
  const { openLightbox } = useContext(LightboxContext);

  const handleReviewClick = (testimonial) => {
    const customReviewCard = (
      <div className="lightbox-review-card" style={{
        backgroundColor: 'var(--bg-color)',
        padding: '40px',
        borderRadius: 'var(--radius-lg)',
        maxWidth: '600px',
        width: '90%',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
             <div style={{
                width: '56px', height: '56px', backgroundColor: 'var(--primary-color)', color: 'white', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem', fontWeight: '700'
             }}>
                {testimonial.name.charAt(0).toUpperCase()}
             </div>
             <div>
                <h4 style={{ fontWeight: '700', color: 'var(--primary-color)', fontSize: '1.25rem' }}>{testimonial.name}</h4>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{testimonial.role} • {testimonial.time}</div>
             </div>
          </div>
          <Quote style={{ color: 'var(--secondary-color)', opacity: 0.8 }} size={48} />
        </div>
        <div style={{ display: 'flex', gap: '4px' }}>
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} size={24} fill="var(--accent-color)" color="var(--accent-color)" />
          ))}
        </div>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-dark)', lineHeight: 1.6, fontStyle: 'italic' }}>
          "{testimonial.text}"
        </p>
      </div>
    );

    openLightbox({ type: 'customNode', content: customReviewCard });
  };

  return (
    <section id="reviews" className="section testimonials-section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Don't just take our word for it. Here is what food lovers have to say about their experience at Seema Ruchulu.
        </p>

        <div className="testimonials-carousel-container">
          <Swiper
            spaceBetween={32}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            modules={[Autoplay, Pagination, Navigation]}
            className="testimonials-swiper"
          >
            {googleReviews.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="testimonial-card">
                  <Quote className="quote-icon" size={40} />
                  
                  <div className="stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={18} fill="var(--accent-color)" color="var(--accent-color)" />
                    ))}
                  </div>
                  
                  <p className="testimonial-text" style={{cursor: 'pointer'}} onClick={() => handleReviewClick(testimonial)}>"{testimonial.text}"</p>
                  
                  <div className="testimonial-author" style={{cursor: 'pointer'}} onClick={() => handleReviewClick(testimonial)}>
                    <div className="author-avatar">
                      {testimonial.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="author-info">
                      <h4 className="author-name">{testimonial.name}</h4>
                      <span className="author-role">{testimonial.role} • {testimonial.time}</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
