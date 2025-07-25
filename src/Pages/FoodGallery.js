import React from 'react';
import '../FoodGallery.css';

const menuImages = [
  require('../assets/food/menu1.png'),
  require('../assets/food/menu2.jpg'),
  require('../assets/food/menu3.jpg'),
    require('../assets/food/menu4.png'),
];

const foodImages = [
  require('../assets/food/food1.jpg'),
  require('../assets/food/food2.jpg'),
  require('../assets/food/food3.jpg'),
  require('../assets/food/food4.jpg'),
  require('../assets/food/food5.jpg'),
  require('../assets/food/Food6.jpg'),
  require('../assets/food/food7.jpg'),
  require('../assets/food/food8.jpg'),
  require('../assets/food/food9.jpg'),
];

const FoodGallery = () => {
  return (
    <div className="overlay-content food-gallery-container">
      <h2>Food Gallery</h2>
      <p>Explore our traditional Konkan dishes and authentic home-style menus.</p>

      {/* Menu Section */}
      <section className="menu-section">
        <h3>Menu</h3>
        <div className="menu-images">
          {menuImages.map((img, index) => (
            <img key={index} src={img} alt={`menu-${index}`} className="menu-photo" />
          ))}
        </div>
      </section>

      {/* Food Showcase Section */}
      <section className="photo-gallery-section">
        <h3>Our Dishes</h3>
        <div className="food-card-grid">
          {foodImages.map((img, index) => (
            <div key={index} className="food-card">
              <img src={img} alt={`food-${index}`} className="food-card-image" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FoodGallery;
