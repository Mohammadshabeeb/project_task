import React from "react";
import "../Css/PlumpingKits.css";
import p5 from "../assets/images/p5.png";
import p2 from "../assets/images/p2.png";
import p6 from "../assets/images/p6.png";
import p4 from "../assets/images/p4.png";

const PlumpingKits = () => {
  const products = [
    {
      id: 1,
      title: "THE FULL WORKS",
      desc: "Buff, prep & plump kit",
      price: "£42.00",
      oldPrice: "£54.00",
      discount: "22% OFF",
      img: p5,
      colors: ["#CEB9B1", "#A68C83", "#7F6B63"],
    },
    {
      id: 2,
      title: "FILTER FREE",
      desc: "Smooth, plump & prep kit",
      price: "£35.00",
      oldPrice: "£42.00",
      discount: "16% OFF",
      img: p2,
      colors: ["#C0A8A0", "#B59F9C", "#7F6B63"],
    },
    {
      id: 3,
      title: "PLUMP & FILL LINER BUNDLES",
      desc: "Plumping lip liner kit",
      price: "£35.00",
      oldPrice: "£48.00",
      discount: "27% OFF",
      img: p6,
      colors: ["#703A4A", "#4B3A36", "#8C2626"],
    },
    {
      id: 4,
      title: "PREP & PLUMP",
      desc: "Prime, hydrate & plump kit",
      price: "£24.00",
      oldPrice: "£30.00",
      discount: "20% OFF",
      img: p4,
      colors: ["#E87552", "#F5A47A", "#F6B79E"],
    },
  ];

  return (
    <section className="plump-section">
      <div className="plump-header">
        <h2>PLUMPING KITS</h2>
        <button className="shop-btn">SHOP ALL KITS</button>
      </div>

      <div className="plump-grid">
        {products.map((item) => (
     <div>
             <div className="plump-card" key={item.id}>
            <span className="discount">{item.discount}</span>
            <div className="product-img">
              <img src={item.img} alt={item.title} />
            </div>
          
          </div>
            <div className="product-info">
              <h4>{item.title}</h4>
              <p className="desc">{item.desc}</p>

              {/* Color Swatches */}
              <div className="color-row">
                {item.colors.map((clr, i) => (
                  <span
                    key={i}
                    className="color-dot"
                    style={{ backgroundColor: clr }}
                  ></span>
                ))}
              </div>

              <p className="price">
                <span className="new">{item.price}</span>{" "}
                <span className="old">{item.oldPrice}</span>
              </p>
            </div>
     </div>
        ))}
      </div>
    </section>
  );
};

export default PlumpingKits;
