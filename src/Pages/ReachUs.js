import React, { useEffect, useState } from 'react';
import '../ReachUs.css';

const ReachUs = () => {
  const [emoji, setEmoji] = useState('🌤️');
  const [temperature, setTemperature] = useState(null);
  const [condition, setCondition] = useState('');

  useEffect(() => {
    const fetchWeather = async () => {
      const apiKey = 'eb552a992b6c2fe2cf696a7a203b4abd';
      const lat = 17.7326;
      const lon = 73.1291;
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        const weatherMain = data.weather[0].main.toLowerCase();
        const temp = data.main.temp;

        setCondition(weatherMain);
        setTemperature(temp);

        if (weatherMain.includes('rain')) setEmoji('🌧️');
        else if (weatherMain.includes('cloud')) setEmoji('☁️');
        else if (weatherMain.includes('clear')) setEmoji('☀️');
        else setEmoji('🌤️');
      } catch (err) {
        console.error('Failed to fetch weather:', err);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 1800000); // Refresh every 30 minutes
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="reach-us-container" data-scroll-section>
      <h2>How to Reach Us</h2>
      <p className="intro-text">
        Explore various ways to visit <strong>Mauli Resort & Dining</strong>,
        nestled near Ladghar Beach in Dapoli, Maharashtra.
      </p>

      <div className="weather-section">
        <h3>🌦️ Today's Weather: {emoji}</h3>
        {temperature !== null && (
          <p className="weather-details">
            {temperature.toFixed(1)}°C | <span className="weather-cond">{condition}</span>
          </p>
        )}
      </div>

      <div className="reach-section">
        <h3>📍 Location</h3>
        <p>
          <strong>Mauli Resort & Dining</strong><br />
          Near Shri Datta Mandir, Ladghar,<br />
          Tal-Dapoli, Dist-Ratnagiri, Maharashtra – 415712
        </p>
      </div>

      <div className="reach-section">
        <h3>🚗 By Road</h3>
        <ul>
          <li><strong>From Mumbai (≈ 230 km):</strong> Take NH66 via Panvel → Mangaon → Mandangad → Dapoli → Ladghar</li>
          <li><strong>From Pune (≈ 200 km):</strong> Via Tamhini Ghat → Mangaon → Dapoli → Ladghar</li>
        </ul>
      </div>

      <div className="reach-section">
        <h3>🚆 By Train</h3>
        <ul>
          <li><strong>Nearest Station:</strong> Khed (45 km)</li>
          <li>Take a taxi or MSRTC bus from Khed to Ladghar</li>
        </ul>
      </div>

      <div className="reach-section">
        <h3>🚌 By Bus</h3>
        <ul>
          <li><strong>Nearest Stop:</strong> Dapoli Bus Stand (8 km)</li>
          <li>Regular MSRTC & private buses from Mumbai, Pune, Kolhapur</li>
        </ul>
      </div>

      <div className="map-section">
        <h3>📌 Our Location on Map</h3>
        <iframe
          title="Mauli Resort Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.7163945640317!2d73.1290873!3d17.7326282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be9c3841051ccd5%3A0x22a76baf1731116f!2sMauli%20Dining%2C%20near%20Shri%20Datta%20Mandir%2C%20Ladghar%2C%20Dist%2C%20Tal%2C%20Dapoli%2C%20Maharashtra%20415712!5e0!3m2!1sen!2sin!4v1718555747814!5m2!1sen!2sin"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        <a
          href="https://www.google.com/maps/dir//Mauli+Dining,+near+Shri+Datta+Mandir,+Ladghar,+Dist,+Tal,+Dapoli,+Maharashtra+415712/@17.7326282,73.1290873,17z"
          target="_blank"
          rel="noopener noreferrer"
          className="directions-btn"
        >
          Get Directions on Google Maps
        </a>
      </div>
    </div>
  );
};

export default ReachUs;
