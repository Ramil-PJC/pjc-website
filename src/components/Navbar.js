import React, { useState } from "react";
import "./Navbar.css";
import PJCLogo from "../pjc_image/PJC_Logo.jpg";

function Navbar() {
     // ✅ Place these here (top of the function)
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img
          src={PJCLogo}
          alt="PJC Logo"
          className="logo-img"
          onClick={() => setMenuOpen(false)}
        />
        <div className="navbar-title-box">
          <span className="navbar-title">Philippine Jockey Club</span>
        </div>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>

      <ul className={`navbar-links ${menuOpen ? "show" : ""}`}>
        <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="#horseOdds" onClick={() => setMenuOpen(false)}>HorseOdds</a></li>
        <li><a href="#horseBettingForm" onClick={() => setMenuOpen(false)}>HorseBettingForm</a></li>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href="#schedule" onClick={() => setMenuOpen(false)}>Live Schedule</a></li>
        <li><a href="#results" onClick={() => setMenuOpen(false)}>Results</a></li>
        <li><a href="#jockeys" onClick={() => setMenuOpen(false)}>Jockeys & Horses</a></li>
        <li><a href="#betting" onClick={() => setMenuOpen(false)}>Betting Info</a></li>               
        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
                
      </ul>
    </nav>
  );
}

export default Navbar;
