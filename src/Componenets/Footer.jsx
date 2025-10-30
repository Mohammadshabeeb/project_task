import React from "react";
import "../Css/Footer.css";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-section">
      {/* VIP SIGNUP */}
      <div className="vip-box">
        <div className="vip-left">
          <h2>GET ON THE VIP LIST</h2>
          <p>
            Sign up for 15% off and be the first to know about our latest offers
            & news
          </p>
        </div>

        <div className="vip-form">
          <form>
            <div className="input-row">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
            </div>
            <button type="submit" className="signup-btn">
              SIGN UP
            </button>
            <p className="policy">
              *By signing up, you agree to our{" "}
              <a href="#">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="footer-main">
        <div className="footer-col">
          <h4>SHOP</h4>
          <ul>
            <li><a href="#">Lip</a></li>
            <li><a href="#">Face</a></li>
            <li><a href="#">Kits</a></li>
            <li><a href="#">Shop All</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>ABOUT</h4>
          <ul>
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Clinically Proven</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>HELP</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        <div className="footer-social">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaTiktok /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
