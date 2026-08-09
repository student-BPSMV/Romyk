import React from "react";
import Banner from "../assets/banner-img.png";
import "./Hero.css";
function Hero() {
  return (
    <>
      <div className="Hero_section">
        <div className="Hero_container">
          <h1 className="banner_taital">Ice Cream</h1>
          <p className="banner_text">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>
          <button className="btn btn-primary" type="submit">
            Order Now
          </button>
        </div>
        <div className="Hero_image">
          <img src={Banner} className="hero-img" alt="Ice-cream" />
        </div>
      </div>
    </>
  );
}

export default Hero;
