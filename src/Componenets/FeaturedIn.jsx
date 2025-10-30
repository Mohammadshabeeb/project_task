import React from "react";
import "../Css/FeaturedIn.css";

import f1 from "../assets/images/fabulous.png";
import f2 from "../assets/images/closer.png";
import f3 from "../assets/images/refinery29.png";
import f4 from "../assets/images/mailonline.png";
import f5 from "../assets/images/thismorning.png";
import f6 from "../assets/images/cosmopolitan.png";

const FeaturedIn = () => {
  const logos = [f1, f2, f3, f4, f5, f6];

  return (
    <section className="featured-section">
      <h3 className="featured-title">FEATURED IN</h3>
      <div className="featured-slider">
        <div className="slider-track">
          {logos.concat(logos).map((logo, index) => (
            <div className="slide" key={index}>
              <img src={logo} alt="brand logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedIn;
