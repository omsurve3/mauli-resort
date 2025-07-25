// HeroPage.js
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../HeroPage.css';

gsap.registerPlugin(ScrollTrigger);

const HeroPage = () => {
  const textRef = useRef(null);

  useEffect(() => {
    // Initial rise + fade-in
    gsap.fromTo(
      textRef.current,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 2.4,
        ease: "power3.out",
      }
    );

    // Fade out on scroll
    const fadeOut = gsap.fromTo(
      textRef.current,
      { opacity: 1 },
      {
        opacity: 0,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top center",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    return () => {
      fadeOut.scrollTrigger?.kill();
    };
  }, []);

  return (
    <div
      className="hero hero-section"
      data-scroll-section
      style={{
        // backgroundImage: `url(${require('../media/ChatGPT Image Jun 15, 2025, 09_52_29 PM.png')})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        textAlign: "center",
      }}
    >
      <div ref={textRef}>
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
          Welcome to Mauli Dining & Resort
        </h1>
        <p style={{ fontSize: "1.5rem" }}>
          Beachfront experience in Ladghar
        </p>
      </div>
    </div>
  );
};

export default HeroPage;
