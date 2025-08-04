import React from 'react';
import './Footer.css';
import { FaFacebook, FaTwitter, FaYoutube, FaInstagram, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo and Description */}
        <div className="footer-top">
          <img src="https://placehold.co/120x60?text=PJC+Logo" alt="PJC Logo" className="footer-logo" />
          <p className="footer-description">
            Philippine Jockey Club — Leading horse racing and sports entertainment since 1867.
          </p>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <p><strong>Address:</strong> Carmona, Cavite, Philippines</p>
          <p><strong>Phone:</strong> +63 912 345 6789</p>
          <p><strong>Email:</strong> info@pjc.ph</p>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <p><strong>Subscribe for updates:</strong></p>
          <form onSubmit={(e) => e.preventDefault()} className="newsletter-form">
            <input type="email" placeholder="Your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        {/* Links */}
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#schedule">Live Schedule</a>
          <a href="#results">Results</a>
          <a href="#jockeys">Jockeys & Horses</a>
          <a href="#betting">Betting Info</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Social Media */}
        <div className="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer"><FaYoutube /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
        </div>

        {/* Footer Bottom */}
        <p className="footer-text">
          &copy; {new Date().getFullYear()} Philippine Jockey Club. All rights reserved.
        </p>

        <button onClick={scrollToTop} className="back-to-top" title="Back to Top">
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
