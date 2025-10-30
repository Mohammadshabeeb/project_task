import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ArrowRight } from "lucide-react";

import Left_banner from "../assets/images/left-banner.png";
import p1 from "../assets/images/p1.png";
import p2 from "../assets/images/p2.png";
import p3 from "../assets/images/p3.png";
import p4 from "../assets/images/p4.png";
import p5 from "../assets/images/p5.png";
import p6 from "../assets/images/p6.png";

import "swiper/css";
import "swiper/css/navigation";
import "../Css/BestInPlump.css";

const products = [
  {
    id: 1,
    name: "PLUMP JUICE",
    desc: "Plumping & hydrating lip oil",
    price: "£18.00",
    img: p1,
    colors: ['#CEB9B1', '#A68C83', '#ed4554', '#C0A8A0', '#B59F9C', '#D97A6E', '#EFA195', '#E85C45'],
  },
  {
    id: 2,
    name: "EXTREME MATTE PLUMPING PRIMER",
    desc: "Extreme plumping lip primer",
    price: "£16.00",
    img: p2,
    colors: ['#E3C4B9', '#B97E67', '#d94b41'],
  },
  {
    id: 3,
    name: "PLUMP & FILL",
    desc: "Plumping lip liner",
    price: "£16.00",
    img: p3,
  },
  {
    id: 4,
    name: "MAX PLUMP BALM",
    desc: "Deep hydration for lips",
    price: "£20.00",
    img: p4,
  },
  {
    id: 5,
    name: "MAX PLUMP BALM",
    desc: "Deep hydration for lips",
    price: "£20.00",
    img: p5,
  },
  {
    id: 6,
    name: "MAX PLUMP BALM",
    desc: "Deep hydration for lips",
    price: "£20.00",
    img: p6,
  },
];

const BestInPlump = () => {
  const swiperRef = useRef(null);

  return (
    <section>
      <div className="container bestplump-section">
        <div className="plump-heading">
          <h2 className="plump-title">BEST IN PLUMP</h2>
          <button
            className="arrow-btn"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="best-in-plump">
          <div className="plump-left">
            <img src={Left_banner} alt="Plump Banner" className="left-image" />
            <button className="shop-all-btn">SHOP ALL</button>
          </div>

          <div className="plump-right">
            <Swiper
              modules={[Navigation, Autoplay]}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              spaceBetween={30}
              slidesPerView={3}
              loop={true}
              className="plump-swiper"
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3.3 },
                
              }}
            >
              {products.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="product-card">
                    <img src={item.img} alt={item.name} className="product-img" />
                  </div>
                  <h3>{item.name}</h3>
                  <p className="desc">{item.desc}</p>
                  <p className="price">{item.price}</p>

                  {item.colors && item.colors.length > 0 && (
                    <div className="color-dots">
                      {item.colors.slice(0, 5).map((color, index) => (
                        <span
                          key={index}
                          className="color-dot"
                          style={{ backgroundColor: color }}
                        ></span>
                      ))}
                      {item.colors.length > 5 && (
                        <span className="color-extra">
                          +{item.colors.length - 5}
                        </span>
                      )}
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestInPlump;
