import React from "react";
import "./Navbar.css";
import PJCLogo from "../pjc_image/PJC_Logo.jpg";

function Navbar() {
  return (
    <nav className="navbar">
       {/* <div className="navbar-logo">PHILIPPINE JOCKEY CLUB      </div>  */}
         
      <div className="navbar-left">
        <img src={PJCLogo} alt="PJC Logo" className="logo-img" />
        <div className="navbar-title-box">
          <span className="navbar-title">PHILIPPINE JOCKEY CLUB</span>
        </div>
      </div>



      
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
