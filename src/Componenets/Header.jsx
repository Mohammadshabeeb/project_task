import React, { useState, useEffect } from "react";
import "../Css/Header.css";
import Logo from "../assets/images/logo.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className={`container-fluid fixed-header ${isSticky ? "sticky" : ""}`}>
        <div className="container">
          <div className="top-bar">
            <p>FREE UK SHIPPING ON ORDERS OVER £40</p>
          </div>

          <header className="header">
            <div className="header-left">
              {/* Menu Toggle */}
              <button
                className={`menu-toggle ${menuOpen ? "close-btn" : ""}`}
                onClick={toggleMenu}
              >
                {menuOpen ? "✕" : "☰"}
              </button>

              {/* Navigation Links */}
              <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
                <a href="#" onClick={toggleMenu}>
                  SHOP
                </a>
                <a href="#" onClick={toggleMenu}>
                  ABOUT
                </a>
                <a href="#" onClick={toggleMenu}>
                  LEARN
                </a>
              </nav>
            </div>

            <div className="header-center">
              <div className="logo">
                <img src={Logo} alt="Logo" />
              </div>
            </div>

            <div className="header-right">
              <button className="header-btn">SEARCH</button>
              <button className="header-btn cart-btn-icon">
                CART{" "}
                <div className="cart-count">
                  <span>0</span>
                </div>
              </button>
            </div>
          </header>

          {menuOpen && <div className="overlay" onClick={toggleMenu}></div>}
        </div>
      </div>
    </>
  );
};

export default Header;
