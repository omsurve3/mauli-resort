import React, { useEffect, useRef, useState } from 'react';
import HeroPage from './Pages/HeroPage';
import SectionCards from './Pages/SectionCards';
import EventsPage from './Pages/EventsPage';
import LocomotiveScroll from 'locomotive-scroll';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import 'locomotive-scroll/dist/locomotive-scroll.css';
import './App.css';
import NearbyPlaces from './Pages/NearbyPlaces';
import FoodGallery from './Pages/FoodGallery';
import RoomsGallery from './Pages/RoomsGallery';
import ReachUs from './Pages/ReachUs';
import Reviews from './Pages/Review';
import ContactUs from './Pages/ContactUs';
import Amenities from './Pages/Amenities';

// Optional: Overlay content components (can be styled and separated later)

gsap.registerPlugin(ScrollTrigger);

function App() {
  const scrollRef = useRef(null);
  const locoScrollRef = useRef(null);
  const overlayRef = useRef(null);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    locoScrollRef.current = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
    });

    ScrollTrigger.scrollerProxy(scrollRef.current, {
      scrollTop(value) {
        return arguments.length
          ? locoScrollRef.current.scrollTo(value, 0, 0)
          : locoScrollRef.current.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: scrollRef.current.style.transform ? 'transform' : 'fixed',
    });

    locoScrollRef.current.on('scroll', ScrollTrigger.update);
    ScrollTrigger.addEventListener('refresh', () => locoScrollRef.current.update());
    ScrollTrigger.refresh();

    return () => {
      if (locoScrollRef.current) locoScrollRef.current.destroy();
      ScrollTrigger.removeEventListener('refresh', () => locoScrollRef.current?.update());
    };
  }, []);

  useEffect(() => {
    if (activeCard && overlayRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 1, ease: 'power3.out' }
      );
      locoScrollRef.current?.stop();
    } else {
      locoScrollRef.current?.start();
    }
  }, [activeCard]);

  const handleClose = () => {
    gsap.to(overlayRef.current, {
      y: '100%',
      opacity: 0,
      duration: 1,
      ease: 'power3.in',
      onComplete: () => setActiveCard(null),
    });
  };

  return (
    <div ref={scrollRef} data-scroll-container className="App">
      <HeroPage />
      <SectionCards setActiveCard={setActiveCard} />
      <EventsPage />
      <Amenities/>
      <ReachUs />
      <Reviews/>
      <ContactUs/>


    {activeCard && (
  <div className="overlay" ref={overlayRef}>
    <button className="close-btn" onClick={handleClose}>✕</button>

    {activeCard === 'rooms' && <RoomsGallery />}
    {activeCard === 'food' && <FoodGallery />}
    {activeCard === 'nearby' && <NearbyPlaces />}
  </div>
)}

    </div>
  );
}

export default App;
