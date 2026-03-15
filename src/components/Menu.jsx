import React, { useContext } from 'react';
import { LightboxContext } from '../App';
import './Menu.css';

const specialtiesItems = [
  {
    id: 1,
    name: 'Natu Kodi Biryani',
    description: 'Traditional country chicken biryani cooked with authentic Andhra spices.',
    price: '₹350',
    image: '/images/natu_kodi_biryani_1773589677789.png',
    tag: 'Must Try'
  },
  {
    id: 2,
    name: 'Kodi Pulao',
    description: 'Flavorful chicken pulao loved by regular customers.',
    price: '₹320',
    image: '/images/kodi_pulao_1773589696220.png',
    tag: 'Customer Favorite'
  },
  {
    id: 3,
    name: 'Paneer Biryani',
    description: 'A rich vegetarian delight with aromatic spices.',
    price: '₹280',
    image: '/images/paneer_biryani_1773589713486.png',
    tag: 'Veg Special'
  },
  {
    id: 4,
    name: 'Garlic Fish Fry',
    description: 'Fresh fish tossed in garlic masala and pan fried to perfection.',
    price: '₹380',
    image: '/images/garlic_fish_fry_1773589749303.png'
  },
  {
    id: 5,
    name: 'Chicken Wings',
    description: 'Crispy wings packed with spicy Andhra flavour.',
    price: '₹250',
    image: '/images/chicken_wings_1773589763980.png',
    tag: 'Spicy'
  },
  {
    id: 6,
    name: 'Pichi Pulao',
    description: 'A unique house specialty with bold regional taste.',
    price: '₹340',
    image: '/images/pichi_pulao_1773589782991.png',
    tag: 'Chef Special'
  },
  {
    id: 7,
    name: 'Ragi Mudda [Sangati]',
    description: 'Traditional Rayalaseema millet & rice ball, best served with spicy Natu Kodi Pulusu.',
    price: '₹80.00',
    image: '/images/andhra_meals_1773589807800.png',
    tag: 'Highlight'
  }
];

const vegStartersItems = [
  {
    id: 101,
    name: 'Mushroom Fry',
    description: 'Golden brown sauteed button mushrooms coated with rich roasted spices.',
    price: '₹140.00',
    image: '/images/mushroom_fry_1773590415982.png',
    tag: 'New'
  },
  {
    id: 102,
    name: 'Paneer Manchuria',
    description: 'Crispy fried paneer cubes tossed in a sweet and spicy soy-based sauce.',
    price: '₹240.00',
    image: '/images/paneer_manchuria_1773590432107.png'
  },
  {
    id: 103,
    name: 'Gobi 65',
    description: 'Perfectly fried cauliflower coated in fiery South Indian spices.',
    price: '₹220.00',
    image: '/images/gobi_65_1773590449252.png',
    tag: 'Best Seller'
  },
  {
    id: 104,
    name: 'Gobi Manchuria',
    description: 'Crispy cauliflower florets coated in a sticky, savory garlic and soy gravy.',
    price: '₹220.00',
    image: '/images/gobi_manchuria_1773590466195.png'
  }
];

const Menu = () => {
  const { openLightbox } = useContext(LightboxContext);

  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <h2 className="section-title">Our Specialties</h2>
        <p className="section-subtitle">
          Discover the vibrant and spicy flavors of Andhra and Rayalaseema, crafted to perfection.
        </p>
        
        <div className="menu-grid">
          {specialtiesItems.map((item) => (
            <div key={item.id} className="menu-card">
              <div className="menu-image-container" style={{cursor: 'pointer'}} onClick={() => openLightbox(item.image)}>
                <img src={item.image} alt={item.name} className="menu-image" />
                {item.tag && <span className="menu-tag">{item.tag}</span>}
              </div>
              <div className="menu-details">
                <div className="menu-header">
                  <h3 className="menu-name">{item.name}</h3>
                  <span className="menu-price">{item.price}</span>
                </div>
                <p className="menu-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="menu-category-title">Veg Starters</h3>
        <p className="section-subtitle" style={{marginBottom: '32px'}}>
          Kick off your meal with our crispy and flavorful vegetarian appetizers.
        </p>
        
        <div className="menu-grid">
          {vegStartersItems.map((item) => (
            <div key={item.id} className="menu-card">
              <div className="menu-image-container" style={{cursor: 'pointer'}} onClick={() => openLightbox(item.image)}>
                <img src={item.image} alt={item.name} className="menu-image" />
                {item.tag && <span className="menu-tag">{item.tag}</span>}
              </div>
              <div className="menu-details">
                <div className="menu-header">
                  <h3 className="menu-name">{item.name}</h3>
                  <span className="menu-price">{item.price}</span>
                </div>
                <p className="menu-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="menu-footer">
          <div className="price-info">💰 Average Price: ₹200 – ₹400 per person</div>
          <button className="btn btn-primary" onClick={() => window.location.href='#menu'}>
            👉 View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
