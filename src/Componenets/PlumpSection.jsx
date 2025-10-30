import React from "react";
import "../Css/PlumpSection.css";
import plumbimage from '../assets/images/plump.png'


const PlumpSection = () => {
  return (
    <section className="plump-section">
      <div className="container">
        <div className="plump-image-div">
        <img src={plumbimage} alt="Plump Texture" />
      </div>

      <h2 className="plump-heading-div">
        PRODUCTS PROVEN <br /> TO PLUMP
      </h2>

      <p className="plump-description">
        Clean, conscious and clinically proven, our plumpers deliver real results so you can plump
        up your beauty, naturally.
      </p>

      <button className="plump-button">SEE THE RESULTS</button>
      </div>
    </section>
  );
};

export default PlumpSection;
