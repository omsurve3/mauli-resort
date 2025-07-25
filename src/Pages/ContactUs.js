import React from 'react';
import '../ContactUs.css';
import { FaPhoneAlt, FaEnvelope, FaInstagram } from 'react-icons/fa';

const ContactUs = () => {
  return (
    <div className="contact-us-section" data-scroll-section>
      <h2 className="contact-title">Get in Touch with Us</h2>
      <p className="contact-subtitle">We'd love to hear from you 🌊</p>

      <div className="contact-info-wrapper">
        <div className="contact-box phone-box">
          <FaPhoneAlt className="contact-icon" />
          <h3>Call Us</h3>
          <p className="hover-call">
            <a href="tel:+919763731166">+91 9763731166</a>
            <span className="tooltip-note">Try WhatsApp call if unreachable 📱</span>
          </p>
          <p className="hover-call">
            <a href="tel:+919699913925">+91 9699913925</a>
            <span className="tooltip-note">Try WhatsApp call if unreachable 📱</span>
          </p>
        </div>

        <div className="contact-box">
          <FaEnvelope className="contact-icon" />
          <h3>Email Us</h3>
          <p>
            <a href="mailto:maulidiningladghar@gmail.com">maulidining.ladghar@gmail.com</a>
          </p>
        </div>

        <div className="contact-box">
          <FaInstagram className="contact-icon" />
          <h3>Instagram</h3>
          <a
            href="https://www.instagram.com/mauli_resort_and_dining?igsh=bzQzcmg5MHdwajZ0"
            target="_blank"
            rel="noopener noreferrer"
          >
            mauli_resort_and_dining
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
