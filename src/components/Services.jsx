import React from "react";
import "./Services.css";

function Services() {
  return (
    <>
      <h1 className="serv_taital">Our Ice Cream Services</h1>
      <p className="serv_para">
        tempor incididunt ut labore et dolore magna aliqua
      </p>
      <div className="card_collection">
        <div class="c1">
          <div class="c-body">
            <h5 class="c-title">
              <i class="fa-solid fa-ice-cream"></i> Cookies Ice Cream
            </h5>
            <p class="c-text">
              commodo consequat. Duis aute irure dolor in reprehenderit in
              voluptate velit esse cillum dolore eu fat
            </p>
          </div>
        </div>
        <div class="c1">
          <div class="c-body">
            <h5 class="c-title">
              <i class="fa-solid fa-ice-cream"></i> Cookies Ice Cream
            </h5>
            <p class="c-text">
              commodo consequat. Duis aute irure dolor in reprehenderit in
              voluptate velit esse cillum dolore eu fat
            </p>
          </div>
        </div>
        <div class="c1">
          <div class="c-body">
            <h5 class="c-title">
              <i class="fa-solid fa-ice-cream"></i> Cookies Ice Cream
            </h5>
            <p class="c-text">
              commodo consequat. Duis aute irure dolor in reprehenderit in
              voluptate velit esse cillum dolore eu fat
            </p>
          </div>
        </div>
      </div>
      <button className="btn btn-primary c-button" type="submit">
        Read More
      </button>
    </>
  );
}

export default Services;
