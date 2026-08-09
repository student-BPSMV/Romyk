import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <>
      <footer>
        <div className="foot">
          <div class="left-content">
            <h1 class="foot_taital">Contact Us</h1>
            <hr class="hr1"></hr>
            <ul class="foot_list">
              <li class="listitems">NAME</li>
              <hr></hr>
              <li class="listitems">EMAIL</li>
              <hr></hr>
              <li class="listitems">PHONE NUMBER</li>
              <hr></hr>
              <li class="listitems">MESSAGE</li>
              <hr></hr>
            </ul>
            <button class="foot_button">SEND</button>
          </div>
          <div class="right-content">
            <span>
              <ul class="right_list">
                <li>
                  <i class="fa-solid fa-location-dot"></i> Making this the first
                  true
                </li>
                <li>
                  <i class="fa-solid fa-phone"></i> Call:+01 1234567890
                </li>
                <li>
                  <i class="fa-solid fa-envelope"></i> Email:demo@gmail.com
                </li>
              </ul>
            </span>
            <p class="news">Newsletter</p>
            <input
              type="email"
              placeholder="ENTER YOUR EMAIL"
              class="input_class"
            ></input>
            <button class="foot_button subs">SUBSCRIBE</button>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Contact;
