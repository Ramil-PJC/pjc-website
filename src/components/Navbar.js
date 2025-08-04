import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">PHILIPPINE JOCKEY CLUB</div>
      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#schedule">Live Schedule</a></li>
        <li><a href="#results">Results</a></li>
        <li><a href="#jockeys">Jockeys & Horses</a></li>
        <li><a href="#betting">Betting Info</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
