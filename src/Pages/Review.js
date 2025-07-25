import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import '../Reviews.css';

const reviews = [
  {
    name: 'Ajit Kakade',
    rating: 5,
    text: 'Super excited to visit again, we stayed here for 2 days 2 families. Excellent view rooms. Felt like home away home.Food is super tasty Moderate rates Seves even outside, where u can enjoy sound of waves and delicious food together...',
  },
  {
    name: 'Lavitesh Poojari',
    rating: 5,
    text: 'This is the best place near Ladghar, offering stunning scenic views and delicious food. The owner is incredibly friendly and helpful. I’ve stayed here twice, and it’s perfect for bachelor groups. If you prefer privacy, I recommend booking the entire villa to avoid sharing with other groups. Room rates start at just ₹1800, making it the most affordable option in the area. The food is outstanding—the owner is an excellent cook, and you’ll find yourself coming back just for the meals! You can even bring your own fish or chicken and have it cooked for a nominal fee.The property has direct access to the beach, perfect for a stroll, though not ideal for swimming. Ladghar Beach is just a short walk away, where you can enjoy breathtaking sunsets and fun water activities. If you’re looking for a place with great views and amazing food, this is the perfect choice!',
  },
{
  name: 'Ramkrishna Hanchate',
  rating: 5,
  text: `Awesome place for stay and food which is close to Ladghar beach. It's a sea view villa which you can book entirely for group or for big family. You can also book single room. This property is neat, clean, spacious and very well maintained.It's managed by a couple. Both of them are friendly and ensure to give best possible services. They have very good Konkani food options. I would recommend checking with them for menu and availability in advance to avoid last moment rush.Sea view rooms, sea breeze, peaceful and natural surroundings will make your trip memorable. They have good knowledge of nearby region so they can guide you very well.They have good beds, provide extra mattress if needed. Western toilets, shower and spacious balcony/gallery makes your stay comfortable.They also guide you/arrange water sports activities. If you are planning your Dapoli or Ladghar trip then you must consider this property which has very reasonable rates compared to other options in this locality.Thanks to uncle and aunty for delicious food and amazing service..!!`
}
,
 {
  name: 'Prashant Natuskar',
  rating: 5,
  text: `Mauli Dining is really good for stay with Family & kids. You can see sea from balcony of this place which is just next door of this place. Food is good, you should take food that is prepared at this place. You can bring in fish & give it to them, so that they can prepare & serve you.
Ambiance is very good, you will surely love this place.`
},
{
  name: 'MADHUSMITA SAHOO',
  rating: 5,
  text: `We were searching for food at midnight, when we found this place. The food was yummy. It was at a sea site. Though it didn't have good construction, you can see the sea and enjoy the sound of waves when you have your meal.`
},
{
  name: 'Nagaraj DB',
  rating: 5,
  text: `I had a wonderful experience at the hotel Mauli Dining. The rooms were clean, very comfortable, and they went over and beyond to help make our stay enjoyable. I highly recommend this hotel for anyone visiting Ladghar.\n\nBest thing is - Beautiful beach view from hotel 😍`
},
{
  name: 'Swapnil Jangam Bhau',
  rating: 5,
  text: `Beautiful stay with beach view, sunset and beachside. Food is very delicious 😋. Owner is very helpful and calm, excellent service they provide.\n\nIf you're planning to explore Dapoli then this is the place you should stay.\n\nAll the best and thank you for making our stay unforgettable 💖`
},
{
  name: 'Ninad Naik',
  rating: 4,
  text: `Very beautiful place and humble owners. Property is very good with private beach access.\n\nSpacious rooms and big leisure area beside the property. And food is very delicious.\n\nThis is my 2nd visit and would visit again.`
},
{
  name: 'Sampat Thange',
  rating: 5,
  text: `खुप छान अप्रतिम अनुभव आहे माऊली रिसाॅर्ट ला. आम्ही आता शुक्रवार शनिवारी थांबलो होतो. जेवण अप्रतिम आहे, सर्विस पण खुप छान आहे. पुन्हा एकदा भेट अवश्य देणार. आम्ही घरच्या सारखा अनुभव मिळाला. धन्यवाद 🙏`
},
{
  name: 'Sujit Patil',
  rating: 5,
  text: `खूप छान लोकेशन आहे. अप्रतिम जेवण – व्हेज आणि नॉन व्हेज दोन्ही. अगदी आपुलकीने स्वतः मालक सर्वांची काळजी घेतात 👌👍`
},
{
  name: 'Rekha Darade',
  rating: 5,
  text: `खूप छान, अप्रतिम अनुभव आहे माऊली रिसाॅर्ट ला. आम्ही शनिवारी आणि रविवारी थांबलो होतो. जेवण अप्रतिम आहे, सर्विस पण खूप छान आहे. पुन्हा एकदा भेट अवश्य देणार. आम्हाला घरच्या सारखा अनुभव मिळाला.`
}








];

const renderStars = (count) =>
  [...Array(5)].map((_, i) => (
    <span key={i} className={i < count ? 'star filled' : 'star'}>★</span>
  ));

const Reviews = () => {
  return (
    <div className="reviews-section" data-scroll-section>
      <h2>What Our Guests Say</h2>

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
      >
        {reviews.map((review, idx) => (
          <SwiperSlide key={idx}>
            <div className="review-card">
              <p className="review-text">“{review.text}”</p>
              <div className="review-stars">{renderStars(review.rating)}</div>
              <p className="review-name">— {review.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Reviews;
