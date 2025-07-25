import React from 'react';
import Slider from 'react-slick';
import '../EventsPage.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const events = [
  {
    image: require('../media/hallimage.png'),
    title: 'Engagement Ceremony',
    description: 'A grand celebration of love and commitment.',
  },
  {
    image: require('../media/bus.jpg'),
    title: 'Waves of Joy',
    description: 'A Coastal Celebration of Community',
  },
  {
    image: require('../media/marriagefinal.png'),
    title: 'Destination Wedding',
    description: 'A picturesque wedding set in a beautiful location.',
  },
];

const EventsPage = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 1000,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="events" data-scroll-section>
      <h2 className="events-title">Events hosted</h2>
      <Slider {...settings}>
        {events.map((event, index) => (
          <div key={index} className="event-card">
            <img src={event.image} alt={event.title} />
            <h3>{event.title}</h3>
            <p>{event.description}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default EventsPage;
