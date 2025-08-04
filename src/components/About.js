import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-flex">
          <div className="about-image-wrapper">
            <img
              src="https://placehold.co/600x400?text=Horse+Racing+Event"
              alt="Horse Racing Event"
              className="about-image"
            />
          </div>
          <div className="about-text">
            <h2 className="about-heading">Our Story</h2>
            <p className="about-paragraph">
              The Philippine Jockey Club has been a cornerstone of horse racing in the Philippines since its establishment in 1867.
            </p>
            <p className="about-paragraph">
              We are dedicated to promoting the sport, ensuring fair play, and providing a premier racing experience for all enthusiasts.
            </p>
            <button className="about-button">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
