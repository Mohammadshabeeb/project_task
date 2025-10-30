import React from "react";
import "../Css/PlumpBanner.css";
import bannerImage from "../assets/images/plumpbanner.png"; 

const PlumpBanner = () => {
  return (
    <section className="plump-section-made">
      <div className="plump-container">
        <div className="plump-image">
          <img src={bannerImage} alt="Plump Banner" />
          <div className="vertical-bar">
            <div className="marquee-text">
              <span>
                YOU ARE YOUR BEST PROJECT • YOU ARE YOUR BEST PROJECT • YOU ARE
                YOUR BEST PROJECT •
              </span>
            </div>
          </div>
        </div>

        <div className="plump-content">
          <h2>
            MADE TO PLUMP, <br /> MADE FOR EVERYONE
          </h2>
          <p>
            We’re here to empower you to celebrate your natural beauty and have
            fun while doing it. That’s why we’ve created derm-approved, clean
            and conscious plumpers that you can actually feel good about
            obsessing over.
          </p>
          <button className="discover-btn">DISCOVER MORE</button>
        </div>
      </div>
    </section>
  );
};

export default PlumpBanner;
