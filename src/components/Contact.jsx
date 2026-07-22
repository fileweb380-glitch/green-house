import React from "react";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaTruck,
  FaTiktok,
  FaInstagram
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-title">
        <h4>CONTACT US</h4>
        <h2>Visit GreenHouse Cafe</h2>
        <p>
          We'd love to welcome you! Visit us, call us, or order delivery
          anytime—we're open 24 hours a day.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-card">
          <FaMapMarkerAlt className="contact-icon"/>
          <h3>Location</h3>
          <p>Jimma 1000, Ethiopia</p>
        </div>

        <div className="contact-card">
          <FaPhoneAlt className="contact-icon"/>
          <h3>Restaurant</h3>
          <p>091 722 6655</p>
        </div>

        <div className="contact-card">
          <FaTruck className="contact-icon"/>
          <h3>Delivery</h3>
          <p>9599</p>
        </div>

        <div className="contact-card">
          <FaClock className="contact-icon"/>
          <h3>Opening Hours</h3>
          <p>Open 24 Hours</p>
          <p>Monday - Sunday</p>
        </div>

      </div>
      <div className="contact-buttons">

  <a href="tel:+251917226655" className="contact-btn">
    📞 Call Now
  </a>

  <a href="https://maps.google.com/?q=Green+House+Pizza+Burger+and+Juice+Jimma" target="_blank" rel="noreferrer" className="contact-btn">
    📍 Open in Google Maps
  </a>

</div>

     <div className="social-links">

  <a
    href="https://www.tiktok.com/@greenhouseburger?_r=1&_t=ZS-98DIfMRRmvl"
    target="_blank"
    rel="noreferrer"
  >
    <FaTiktok />
    TikTok
  </a>

  <a
    href="https://www.instagram.com/green_house_et?igsh=Zm0zenR5ZGcxZG9p"
    target="_blank"
    rel="noreferrer"
  >
    <FaInstagram />
    Instagram
  </a>

</div>

    </section>
  );
}