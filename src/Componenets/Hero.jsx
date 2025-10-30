import React from 'react'
import '../Css/hero.css'
import modelImg from '../assets/images/model.png'

const Hero = () => {
  return (
  <div className="container-fluid">
    <div className="container">
        <section className="banner">
      <div className="banner-content">
        <h1>
          BIG LIPS,<br />
          <span>BIGGER ENERGY</span>
        </h1>
        <p>
          Our famous lip liner lines, fills and plumps so you can cheat your way
          to an instant lip lift.
        </p>
        <a href="#" className="btn">
          SHOP PLUMP & FILL
        </a>
      </div>

      <div className="banner-image">
        <img src={modelImg} alt="Model with red lipstick" />
      </div>
    </section>
    </div>
  </div>
  )
}

export default Hero