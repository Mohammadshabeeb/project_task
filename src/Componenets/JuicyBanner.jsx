import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { ArrowRight } from "lucide-react";

import "swiper/css";
import "../Css/JuicyBanner.css";

import leftImage from "../assets/images/lipimage.png";
import product from "../assets/images/product1.png";

const products = [
  {
    id: 1,
    name: "PLUMP JUICE",
    desc: "Coconut • Clear",
    price: "£18.00",
    img: product,
  },
  {
    id: 2,
    name: "EXTREME PLUMP",
    desc: "Peach • Sheer",
    price: "£20.00",
    img: product,
  },
  {
    id: 3,
    name: "HYDRA BALM",
    desc: "Mint • Transparent",
    price: "£22.00",
    img: product,
  },
];

const JuicyBanner = () => {
  const swiperRef = useRef(null);

  return (
    <section className="juicy-section">
      <div className="juicy-container">

        {/* LEFT SIDE */}
        <div className="juicy-left">
          <img src={leftImage} alt="Lips" className="left-img" />
          <div className="left-content">
            <div className="trending">TRENDING ON TIKTOK</div>
            <h2 className="juicy-title">
              YOUR LIPS <br /> BUT JUICIER
            </h2>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="juicy-right">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            loop={true}
            className="juicy-swiper"
          >
            {products.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="product-slide">
                  <img src={item.img} alt={item.name} className="product-img" />
                  <div className="product-info">
                    <h3 className="product-name">{item.name}</h3>
                    <p className="product-desc">{item.desc}</p>
                    <p className="product-price">{item.price}</p>
                    <button className="cart-btn">ADD TO CART</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            className="next-btn"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <ArrowRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default JuicyBanner;
