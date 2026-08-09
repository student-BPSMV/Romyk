import React from "react";
import Image_1 from "../assets/img-1.png";
import Image_2 from "../assets/img-2.png";
import Image_3 from "../assets/img-3.png";
import Image_4 from "../assets/img-4.png";
import Image_5 from "../assets/img-5.png";
import "./Featured.css";

function Featured() {
  return (
    <div className="featured_container">
      <div className="feat_content">
        <h1 className="feat_head">Our Featured Ice Cream</h1>
        <p className="feat_para">
          tempor incididunt ut labore et dolore magna aliqua
        </p>
      </div>
      <div class="row row-cols-1 row-cols-md-3 g-4">
        <div class="col">
          <div class="card h-100">
            <div className="img_cont">
              <img src={Image_1} className="card-img-top_1" alt="..." />
            </div>
            <div class="card-body">
              <h3 class="card-head">$10</h3>
              <h5 class="card-title">Triple Treat Temptation</h5>
              <button className="btn btn-primary button" type="submit">
                Add To Cart
              </button>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card h-100">
            <div className="img_cont">
              <img src={Image_2} class="card-img-top_2" alt="..." />
            </div>
            <div class="card-body">
              <h3 class="card-head">$10</h3>
              <h5 class="card-title">Sweet Symphony</h5>
              <button className="btn btn-primary button" type="submit">
                Add To Cart
              </button>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card h-100">
            <div className="img_cont">
              <img src={Image_1} class="card-img-top_3" alt="..." />
            </div>
            <div class="card-body">
              <h3 class="card-head">$10</h3>
              <h5 class="card-title">Golden Drizzle Trio</h5>
              <button className="btn btn-primary button" type="submit">
                Add To Cart
              </button>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card h-100">
            <div className="img_cont">
              <img src={Image_3} class="card-img-top_4" alt="..." />
            </div>
            <div class="card-body">
              <h3 class="card-head">$10</h3>
              <h5 class="card-title">Buttersoch Ice Cream</h5>
              <button className="btn btn-primary button" type="submit">
                Add To Cart
              </button>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card h-100">
            <img src={Image_4} class="card-img-top_5" alt="..." />
            <div class="card-body">
              <h3 class="card-head">$10</h3>
              <h5 class="card-title">Chocolate Ice Cream</h5>
              <button className="btn btn-primary button" type="submit">
                Add To Cart
              </button>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card h-100">
            <div className="img_cont">
              <img src={Image_5} class="card-img-top_6" alt="..." />
            </div>
            <div class="card-body">
              <h3 class="card-head">$10</h3>
              <h5 class="card-title">Strawberry Ice Cream</h5>
              <button className="btn btn-primary button" type="submit">
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      </div>
      <button className="btn btn-primary last" type="submit">
        See More
      </button>
    </div>
  );
}

export default Featured;
