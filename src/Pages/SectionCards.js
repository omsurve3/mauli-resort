import React from 'react';
import '../SectionCards.css';

const CardSection = ({ setActiveCard }) => {
  return (
    <div className="card-section" data-scroll-section>
      <div className="card-item" id="card1" onClick={() => setActiveCard('rooms')}>
        <img src={require('../media/Rooms.png')} alt="Rooms" />
        <div className="card-overlay">
          <div className="circle"></div>
          <b>Rooms</b>
          <span className="arrow">→</span>
        </div>
      </div>

      <div className="card-item" id="card2" onClick={() => setActiveCard('food')}>
        <img src={require('../media/food.png')} alt="Food" />
        <div className="card-overlay">
          <div className="circle"></div>
          <b>Food</b>
          <span className="arrow">→</span>
        </div>
      </div>

      <div className="card-item" id="card3" onClick={() => setActiveCard('nearby')}>
        <img src={require('../media/nearbycover.png')} alt="Nearby" />
        <div className="card-overlay">
          <div className="circle"></div>
          <b>Nearby</b>
          <span className="arrow">→</span>
        </div>
      </div>
    </div>
  );
};

export default CardSection;
