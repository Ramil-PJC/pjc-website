// src/components/Results.jsx
import React from 'react';
import './Results.css';

const Results = () => {
  return (
    <section id="results" className="results-section">
      <div className="container">
        <h2 className="results-title">Race Results</h2>
        <p className="results-description">Check back for the latest race results.</p>
        <a href="#" className="download-btn">Download Results</a>
      </div>
    </section>
  );
};

export default Results;
