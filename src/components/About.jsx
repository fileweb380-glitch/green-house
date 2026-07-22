import React from "react";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-image">
        <img src='/photo_2026-07-20_18-10-16.jpg' alt="GreenHouse Cafe" />
      </div>

      <div className="about-content">
        <span>ABOUT US</span>

        <h2>
          Where Nature Meets 
        </h2>

        <p>
          Welcome to Green House Cafe, a place where every cup of juice is
          crafted with passion and every meal is prepared with fresh,
          high-quality ingredients. Our relaxing atmosphere, surrounded by
          beautiful greenery, creates the perfect space to enjoy time with
          friends, family, or simply yourself.
        </p>

        <p>
          Whether you're here for breakfast, lunch, dinner, or a freshly brewed
          coffee, we're committed to making every visit memorable with excellent
          service and unforgettable flavors.
        </p>

        <div className="about-cards">
          <div className="card">
            <h3>100%</h3>
            <p>Premium Juice</p>
          </div>

          <div className="card">
            <h3>🌿 Fresh</h3>
            <p>Organic Ingredients</p>
          </div>

          <div className="card">
            <h3>⭐ 5★</h3>
            <p>Customer Experience</p>
          </div>
        </div>

        <a href="#menu" className="about-btn">
          Explore Our Menu
        </a>
      </div>
    </section>
  );
}