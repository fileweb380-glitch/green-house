import React from "react";

const galleryImages = [
  "/photo_2026-07-20_18-10-16.jpg",
  "/photo_2026-07-21_11-00-48.jpg",
  "/photo_2026-07-21_11-00-39.jpg",
  "/photo_2026-07-21_10-59-48.jpg",
  "/photo_2026-07-21_10-59-38.jpg",
  "/photo_2026-07-21_11-06-43.jpg",
];

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <h4>OUR GALLERY</h4>
      <h2>Moments at Green House</h2>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <div className="gallery-card" key={index}>
            <img src={image} alt={`Gallery ${index + 1}`} />
            <div className="gallery-overlay">
              <h3>Green House</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}