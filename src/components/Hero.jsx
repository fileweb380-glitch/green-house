import React from "react";

export default function Hero() {
  return (
    <section className="hero">

      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src='/video_2026-07-20_17-59-28.mp4' type="video/mp4" />
      </video>

      <div className="overlay"></div>

      <div className="hero-content">
        <h1>Welcome To <span>Green House</span></h1>

        <p>
          Fresh Juices, Healthy Food, Beautiful Moments. with Takeaway and Fast Delivery 
          Experience nature and flavor together.
        </p>

        <div className="hero-buttons">
          <a href="#menu" className="btn">Explore Menu</a>
          <a href="#contact" className="btn2">Book a Table</a>
        </div>
      </div>

    </section>
  );
}