import React from 'react';
import './BettingInfo.css';

const BettingInfo = () => {
  return (
    <section id="betting" className="betting-section">
      <div className="container">
        <h2 className="betting-title">Betting Information</h2>
        <p className="betting-description">
          Learn how to place bets, check odds, and understand our betting system.
        </p>
        <div className="betting-buttons">
          <button className="betting-button">How to Bet</button>
          <button className="betting-button">View Odds</button>
        </div>
      </div>
    </section>
  );
};

export default BettingInfo;
