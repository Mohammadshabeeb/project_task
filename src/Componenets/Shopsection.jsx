import React from "react";
import "../Css/Shopsection.css";

import lipImg from "../assets/images/lip.png";
import faceImg from "../assets/images/face.png";
import kitsImg from "../assets/images/kits.png";

const ShopSection = () => {
  const items = [
    { id: 1, title: "LIP", image: lipImg },
    { id: 2, title: "FACE", image: faceImg },
    { id: 3, title: "KITS", image: kitsImg },
  ];

  return (
    <section >
     <div className="container shop-section">
         {items.map((item) => (
        <div className="shop-card" key={item.id}>
          <img src={item.image} alt={item.title} />
          <div className="shop-overlay">
            <span>SHOP</span>
            <h2>{item.title}</h2>
          </div>
        </div>
      ))}
     </div>
    </section>
  );
};

export default ShopSection;
