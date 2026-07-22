import React from "react";
import {
  FaInstagram,
  FaTiktok,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaTruck
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-box">
          <h2>
            Green <span>House</span>
          </h2>

          <p>
            Fresh coffee, delicious food, and a cozy atmosphere.
            Visit us for dine-in, takeaway, and fast delivery.
          </p>

          <div className="footer-social">

            <a 
              href="YOUR_INSTAGRAM_LINK"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.tiktok.com/@greenhouseburger?_r=1&_t=ZS-98DIfMRRmvl"
              target="_blank"
              rel="noreferrer"
            >
              <FaTiktok />
            </a>

          </div>
        </div>


        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>

        </div>


        {/* Services */}
        <div className="footer-box">

          <h3>Services</h3>

          <p>🍔 Food</p>
          <p>🚚 Delivery</p>
          <p>🚗 Drive Through</p>
          <p>🍽️ Dine-in</p>

        </div>


        {/* Contact */}
        <div className="footer-box">

          <h3>Contact</h3>

          <p>
            <FaMapMarkerAlt />
            Jimma 1000, Ethiopia
          </p>

          <p>
            <FaPhoneAlt />
            091 722 6655
          </p>

          <p>
            <FaTruck />
            Delivery: 9599
          </p>

        </div>


      </div>


      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} GreenHouse Cafe. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}