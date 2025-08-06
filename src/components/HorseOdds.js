// HorseOdds.js
import React from "react";
import "./HorseOdds.css";

function HorseOdds() {
  const staticData = [
    {
      race: "Race 1 - Manila Turf Club",
      time: "2025-08-06T14:30:00",
      bookmakers: [
        {
          name: "BetPH",
          odds: [
            { horse: "Lightning Bolt", price: 2.5 },
            { horse: "Midnight Star", price: 3.1 },
            { horse: "Golden Runner", price: 4.0 },
          ],
        },
      ],
    },
    {
      race: "Race 2 - San Lazaro",
      time: "2025-08-06T15:15:00",
      bookmakers: [
        {
          name: "PinoyBets",
          odds: [
            { horse: "Silver Dash", price: 2.9 },
            { horse: "Storm Rider", price: 3.3 },
            { horse: "Red Fury", price: 3.8 },
          ],
        },
      ],
    },
  ];

  return (
        <section id="horseOdds" >
    <div className="horse-odds">
      <h2 className="horse-odds-title">Upcoming Horse Racing Odds</h2>
      {staticData.map((item, index) => (
        <div key={index} className="horse-odds-card">
          <h3>{item.race}</h3>
          <p className="race-time">
            Start Time: {new Date(item.time).toLocaleString()}
          </p>
          {item.bookmakers.map((bm, idx) => (
            <div key={idx} className="horse-odds-bookmaker">
              <strong>{bm.name}</strong>
              <div className="horse-odds-list">
                {bm.odds.map((o, i) => (
                  <div key={i} className="horse-odds-outcome">
                    <span>{o.horse}</span>
                    <span className="odds-price">@ {o.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
    </section>
  );
}

export default HorseOdds;
