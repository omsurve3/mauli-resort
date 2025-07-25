import React from 'react';
import '../Amenities.css';
import { FaWifi, FaWater, FaHome,  FaBolt, FaUtensils } from 'react-icons/fa';

const Amenities = () => {
  return (
    <div className="amenities-section" data-scroll-section>
      <h2 className="amenities-title">Our Amenities</h2>
      <p className="amenities-subtitle">Comfort and convenience right by the sea 🌴</p>

      <div className="amenities-grid">
        <div className="amenity-card">
          <FaWifi className="amenity-icon" />
          <p>Free Wi-Fi</p>
        </div>
        <div className="amenity-card">
          <FaWater className="amenity-icon" />
          <p>Hot Water</p>
        </div>
        <div className="amenity-card">
          <FaHome className="amenity-icon" />
          <p>Sea Facing Rooms</p>
        </div>
        <div className="amenity-card">
          <FaUtensils className="amenity-icon" />
          <p>Homely Meals</p>
        </div>
        
        <div className="amenity-card">
          <FaBolt className="amenity-icon" />
          <p>6-Hour Power Backup</p>
        </div>
      </div>
    </div>
  );
};

export default Amenities;
