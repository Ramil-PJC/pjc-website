import React from 'react';
import './LiveSchedule.css';

const LiveSchedule = () => {
  return (
    <section id="schedule" className="schedule-section">
      <div className="schedule-container">
        <h2 className="schedule-heading">Live Race Schedule</h2>
        <div className="schedule-grid">
          {/* Race 1 */}
          <div className="race-card">
            <h3 className="race-title">Race 1</h3>
            <p className="race-date">Date: March 15, 2023</p>
            <p className="race-time">Time: 3:00 PM</p>
          </div>

          {/* Race 2 */}
          <div className="race-card">
            <h3 className="race-title">Race 2</h3>
            <p className="race-date">Date: March 15, 2023</p>
            <p className="race-time">Time: 4:00 PM</p>
          </div>

          {/* Race 3 */}
          <div className="race-card">
            <h3 className="race-title">Race 3</h3>
            <p className="race-date">Date: March 15, 2023</p>
            <p className="race-time">Time: 5:00 PM</p>
          </div>
        </div>

        <div className="schedule-button-wrapper">
          <button className="schedule-button">View Full Schedule</button>
        </div>
      </div>
    </section>
  );
};

export default LiveSchedule;
