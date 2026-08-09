import React from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleUser,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">
            <img
              src={logo}
              alt="LOGO"
              width="100"
              height="30"
              className="d-inline-block align-text-top"
            />
          </span>
          <ul className="nav_list">
            <li className="items_1">Home</li>
            <li className="items">About</li>
            <li className="items">Icecream</li>
            <li className="items">Services</li>
            <li className="items">Blog</li>
            <li className="items">Contact Us</li>
          </ul>
          <div className="nav_right">
            <span className="login">
              Login
              <FontAwesomeIcon icon={faCircleUser} />
            </span>
            <span>
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </span>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
