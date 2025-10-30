import React from "react";
import "../Css/InstaShowcase.css";

// Import your images
import img1 from "../assets/images/user1.png";
import img2 from "../assets/images/user2.png";
import img3 from "../assets/images/user3.png";
import img4 from "../assets/images/user4.png";
import img5 from "../assets/images/user5.png";
import img6 from "../assets/images/user6.png";

const InstaShowcase = () => {
  const images = [img1, img2, img3, img4, img5, img6];

  return (
    <section className="insta-section">
      <div className="insta-header">
        <h3>@PROJECT_COSMETICS</h3>
        <button className="follow-btn">FOLLOW US</button>
      </div>

      <div className="insta-slider">
        <div className="insta-track">
          {images.concat(images).map((img, i) => (
            <div className="insta-item" key={i}>
              <img src={img} alt={`insta-${i}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstaShowcase;
