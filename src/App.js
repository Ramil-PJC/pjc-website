import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from './components/About';
import LiveSchedule from './components/LiveSchedule';
import Results from './components/Results';
import Jockeys from './components/Jockeys';
import BettingInfo from './components/BettingInfo';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HorseOdds from './components/HorseOdds';
import HorseBettingForm from "./components/HorseBettingForm";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <HorseOdds />
       <HorseBettingForm />
      <About />
      <LiveSchedule />
      <Results /> 
      <Jockeys />
      <BettingInfo />
      <Contact />
      <Footer />
      {/* <main style={{ padding: "2rem" }}>
        <h1>Welcome to Philippine Jockey Club</h1>
        <p>This is a placeholder homepage.</p>
      </main> */}
    </>
  );
}

export default App;
