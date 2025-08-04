// src/components/Jockeys.jsx
import React from 'react';
import './Jockeys.css';

const Jockeys = () => {
  return (
    <section id="jockeys" className="jockeys-section">
      <div className="container">
        <h2 className="jockeys-title">Jockeys & Horses</h2>
        <p className="jockeys-description">
          Meet our talented jockeys and their magnificent horses.
        </p>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by name or win rate"
            className="search-input"
          />
          <button className="search-button">Search</button>
        </div>
      </div>
    </section>
  );
};

export default Jockeys;
