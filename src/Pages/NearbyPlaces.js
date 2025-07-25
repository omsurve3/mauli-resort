import React from 'react';
// import './NearbyPlaces.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import "leaflet/dist/leaflet.css";
import '../NearbyPlaces.css';


const defaultIcon = L.icon({
  iconUrl: require('../assets/marker-icon.png'),
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const nearbyPlaces = [
  {
    name: 'Ladghar Beach (Tamas Teertha)',
    distance: '0 km',
    description: 'Scenic beach beside the resort, known for red-tinged shoreline and temples.',
    coords: [17.7245, 73.1326],
    image: require('../assets/nearby/Ladghar.png'),
  },
  {
    name: 'Karde Beach',
    distance: '≈ 7 km',
    description: 'Peaceful beach near Dapoli, ideal for dolphin spotting.',
    coords: [17.7594, 73.1193],
    image: require('../assets/nearby/Karde.png'),
  },
  {
    name: 'Suvarnadurg Fort',
    distance: '≈ 17 km',
    description: 'Historic sea fort near Harnai port.',
    coords: [	17.817, 73.085],
    image: require('../assets/nearby/Fort.png'),
  },
  {
    name: 'Panhalakaji Caves',
    distance: '≈ 14 km',
    description: 'Buddhist-era caves nestled in forest.',
    coords: [17.645678 ,73.245072],
    image: require('../assets/nearby/Caves.png'),
  },
  {
    name: 'Kadyavarcha Ganapati (Anjarle)',
    distance: '≈ 14 km',
    description: 'Famous right-trunk Ganpati temple on a hill.',
    coords: [17.85, 73.09],
    image: require('../assets/nearby/Temple1.png'),
  },
  {
    name: 'Keshavraj Temple',
    distance: '≈ 6 km',
    description: 'Ancient Ganesha temple with a stream.',
    coords: [17.7870373, 73.1512858],
    image: require('../assets/nearby/Temple2.png'),
  },
  {
    name: 'Dutta & Shiv Temples, Ladghar',
    distance: '0 km',
    description: 'Hilltop Dutta mandir & Shiv temple by the sea.',
    coords: [17.7309776, 73.1244944],
    image: require('../assets/nearby/Temple3.png'),
  },
  {
    name: 'Mahalakshmi Temple (Kelshi)',
    distance: '≈ 20 km',
    description: 'Coastal shrine dedicated to Goddess Mahalaxmi.',
    coords: [17.9111318, 73.0604389],
    image: require('../assets/nearby/Temple4.png'),
  },
  {
    name: 'Chandika Devi Temple (Dabhol)',
    distance: '≈ 30 km',
    description: 'Cave temple with natural idol.',
    coords: [17.5960322, 73.1788065],
    image: require('../assets/nearby/Temple5.png'),
  },
  {
    name: 'Unhavare Hot Springs',
    distance: '≈ 35 km',
    description: 'Natural sulphur springs.',
    coords: [17.6029179, 73.317007],
    image: require('../assets/nearby/HotSpring.png'),
  },
  {
  name: 'Parshuram Bhumi (Burondi)',
  distance: '≈ 4.5 km',
  description: 'Majestic Parshuram statue located on a small hill near Burondi village with panoramic coastal views.',
  coords: [17.6958116, 73.1347787],
  image: require('../assets/nearby/statue.png'), // Update with actual image if available
},

{
  name: 'Harnai Fish Market',
  distance: '≈ 10 km',
  description: 'Famous coastal fish auction market where locals and tourists witness vibrant seafood trading.',
  coords: [17.8096937, 73.0946865],
  image: require('../assets/nearby/Fish.png'),
},
{
  name: 'Sunset Point',
  distance: '≈ 3 km',
  description: 'Beautiful sunset viewpoint on a hill offering panoramic views of the Arabian Sea near Ladghar.',
  coords: [17.835965, 73.0914995],
  image: require('../assets/nearby/sunset.png'),
},
{
  name: 'Anjarle Lighthouse',
  distance: '≈ 15 km',
  description: 'A peaceful lighthouse near Anjarle beach, offering panoramic views of the Arabian Sea and coastal hills.',
  coords: [17.8625625, 73.0793626], // approximate coordinates near Anjarle
  image: require('../assets/nearby/lighthouse.png'),
},




];

const NearbyPlaces = () => {
  return (
    <div className="nearby-places-container">
      <h2>Nearby Attractions</h2>
      <p>Explore scenic beaches, heritage temples, and nature trails near Mauli Resort.</p>

   <div className="places-grid">
  {nearbyPlaces.map((place, index) => (
    <div key={index} className="place-card">
      <img src={place.image} alt={place.name} className="place-image" />
      <div className="place-info">
        <h3>{place.name}</h3>
        <p><strong>Distance:</strong> {place.distance}</p>
        <p>{place.description}</p>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${place.coords[0]},${place.coords[1]}`}
          target="_blank"
          rel="noopener noreferrer"
          className="explore-btn"
        >
          Explore
        </a>
      </div>
    </div>
  ))}
</div>


      <h3 style={{ marginTop: '40px' }}>Attractions Map</h3>
      <div className="map-container">
        <MapContainer center={[17.5831, 73.2966]} zoom={10} scrollWheelZoom={false} style={{ height: '400px', width: '100%' }}>
          <TileLayer
            attribution='© OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {nearbyPlaces.map((place, idx) => (
            <Marker key={idx} position={place.coords} icon={defaultIcon}>
              <Popup>
                <strong>{place.name}</strong><br />
                {place.distance}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default NearbyPlaces;
