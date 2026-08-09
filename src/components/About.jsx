import React from "react";
import AboutImg from "../assets/about-img.png";
import "./About.css";
function About() {
  return (
    <div className="container">
      <div className="img_container">
        <img src={AboutImg} className="about_img" alt="About Image"></img>
      </div>
      <div className="sidebar">
        <h1 className="about_taital">About Icecream</h1>
        <p className="about_para">
          Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
          exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore euconsectetur adipiscing esequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu.
        </p>
        <button className="btn btn-primary" type="submit">
          Read More
        </button>
      </div>
    </div>
  );
}

export default About;
