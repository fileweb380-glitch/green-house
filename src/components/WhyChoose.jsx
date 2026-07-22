import React from "react";
import {
  FaTruck,
  FaGlassWhiskey,
  FaLeaf,
  FaCar,
  FaUsers,
  FaCalendarCheck
} from "react-icons/fa";

export default function WhyChooseUs() {
  return (
    <section className="why" id="why">

      <div className="why-title">
        <h4>WHY CHOOSE US</h4>
        <h2>More Than Just a Cafe</h2>

        <p>
          At GreenHouse Cafe, we combine delicious food, premium coffee,
          outstanding service, and a relaxing atmosphere to create an
          unforgettable experience for every guest.
        </p>
      </div>

      <div className="why-container">

        <div className="why-card">
          <FaTruck className="why-icon"/>
          <h3>Fast Delivery</h3>
          <p>
            Enjoy your favorite meals and drinks delivered quickly and fresh.
          </p>
        </div>

        <div className="why-card">
          <FaCar className="why-icon"/>
          <h3>Drive-Through</h3>
          <p>
            Grab your order quickly without leaving your vehicle.
          </p>
        </div>

        <div className="why-card">
  <FaGlassWhiskey className="why-icon" />
  <h3>Fresh Juice</h3>
  <p>
    Enjoy freshly squeezed fruit juices made from natural ingredients, packed
    with refreshing flavor and served every day.
  </p>
</div>

        <div className="why-card">
          <FaLeaf className="why-icon"/>
          <h3>Fresh Ingredients</h3>
          <p>
            Every meal is prepared using fresh and high-quality ingredients.
          </p>
        </div>

        <div className="why-card">
          <FaUsers className="why-icon"/>
          <h3>Family Friendly</h3>
          <p>
            Perfect for families, tourists, university students, and groups.
          </p>
        </div>

        <div className="why-card">
          <FaCalendarCheck className="why-icon"/>
          <h3>Reservations</h3>
          <p>
            Reserve your table in advance for a smooth dining experience.
          </p>
        </div>

      </div>

    </section>
  );
}