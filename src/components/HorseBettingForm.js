// HorseBettingForm.js
import React, { useState } from "react";
import "./HorseBettingForm.css";

const races = {
  "Race 1 - Manila Turf": ["Lightning Bolt", "Midnight Star", "Golden Runner"],
  "Race 2 - San Lazaro": ["Silver Dash", "Storm Rider", "Red Fury"],
  "Race 3 - Metro Track": ["Blue Flame", "Thunder Hoof", "Iron Clad"],
  "Race 4 - Batangas Derby": ["Speed Fury", "Jade Arrow", "Crimson Rush"],
  "Race 5 - Cavite Clash": ["Moon Dancer", "Black Stallion", "Golden Blaze"],
  "Race 6 - Laguna Stakes": ["Ocean Wind", "Mystic Fire", "Turbo Jet"],
  "Race 7 - Clark Challenge": ["Night Hawk", "Blazing Star", "Ghost Rider"],
  "Race 8 - Pampanga Cup": ["Sky Storm", "Wild Rocket", "Bronze Bullet"]
};

const betTypes = ["Win", "DD", "Trifecta", "Quarter", "WTA"];

function HorseBettingForm() {
  const [selectedRace, setSelectedRace] = useState("");
  const [selectedHorse, setSelectedHorse] = useState("");
  const [betType, setBetType] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedRace || !selectedHorse || !betType || !amount) {
      alert("Please complete all fields.");
      return;
    }

    console.log("Submitted Bet:", {
      race: selectedRace,
      horse: selectedHorse,
      betType,
      amount,
    });

    alert(`You placed ₱${amount} on ${selectedHorse} (${selectedRace}) for ${betType}`);
    setSelectedRace("");
    setSelectedHorse("");
    setBetType("");
    setAmount("");
  };

  return (
            <section id="horseBettingForm" >
    <div className="betting-form-container">
      <h2>Place Your Bet</h2>
      <form onSubmit={handleSubmit} className="betting-form">
        <label>
          Select Race:
          <select
            value={selectedRace}
            onChange={(e) => {
              setSelectedRace(e.target.value);
              setSelectedHorse("");
            }}
          >
            <option value="">-- Choose Race --</option>
            {Object.keys(races).map((race, index) => (
              <option key={index} value={race}>
                {race}
              </option>
            ))}
          </select>
        </label>

        {selectedRace && (
          <label>
            Select Horse:
            <select
              value={selectedHorse}
              onChange={(e) => setSelectedHorse(e.target.value)}
            >
              <option value="">-- Choose Horse --</option>
              {races[selectedRace].map((horse, idx) => (
                <option key={idx} value={horse}>
                  {horse}
                </option>
              ))}
            </select>
          </label>
        )}

        <label>
          Select Bet Type:
          <select
            value={betType}
            onChange={(e) => setBetType(e.target.value)}
          >
            <option value="">-- Choose Bet Type --</option>
            {betTypes.map((type, idx) => (
              <option key={idx} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label>
          Bet Amount (₱):
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            min="10"
          />
        </label>

        <button type="submit">Submit Bet</button>
      </form>
    </div>
    </section>
  );
}

export default HorseBettingForm;
