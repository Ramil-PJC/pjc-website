// import React from "react";
// import "./Hero.css";

// function Hero() {
//   return (
//     <section id="home" className="hero">
//       <div className="hero-container">
//         <h1>Welcome to the Philippine Jockey Club</h1>
//         <p>The Heart of Horse Racing in the Philippines</p>
//         <button>Explore Live Races</button>
//       </div>
//     </section>
//   );
// }

// export default Hero;


import React from "react";
import Slider from "react-slick";
import "./Hero.css";

import hero1 from "../pjc_image/Hero/1.jpg";
import hero2 from "../pjc_image/Hero/2.jpg";
import hero3 from "../pjc_image/Hero/3.jpg";

function Hero() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: false,
  };

  return (
    <section id="home" className="hero">
      <Slider {...settings} className="hero-slider">
        {[hero1, hero2, hero3].map((img, index) => (
          <div key={index} className="hero-slide">
            <img src={img} alt={`Hero Slide ${index + 1}`} />
            <div className="hero-text">
              <h1>Welcome to the Philippine Jockey Club</h1>
              <p>The Heart of Horse Racing in the Philippines</p>
              <button>Explore Live Races</button>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}

export default Hero;

