import React from "react";
import "./Gallery.css";

const Gallery = () => {
  const galleryImages = [
    { name: "gallery1.jpg", caption: "Us 💕" },
    { name: "gallery2.jpg", caption: "Together Forever" },

    { name: "gallery4.jpg", caption: "Sweet Memories" },
    { name: "gallery5.jpg", caption: "Love & Happiness" },
    { name: "gallery6.jpg", caption: "Our Journey" },
    { name: "gallery7.jpg", caption: "Our Journey" },
  ];

  return (
    <div className="gallery-section">
      <div className="gallery-header">
        <h2 className="gallery-title">Our Memories Gallery</h2>
        <p className="gallery-subtitle">
          Captured moments of our beautiful journey 📸
        </p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <div key={index} className="gallery-item">
            <div className="gallery-image-wrapper">
              <img
                src={`/images/${image.name}`}
                alt={image.caption}
                className="gallery-image"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              <div className="gallery-placeholder" style={{ display: "none" }}>
                <span className="gallery-placeholder-icon">📷</span>
                <span className="gallery-placeholder-text">
                  Add {image.name}
                </span>
              </div>
              <div className="gallery-overlay">
                <span className="gallery-caption">{image.caption}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="gallery-footer">
        <p className="footer-text">
          Every picture tells our story of love, laughter, and togetherness 💖
        </p>
      </div>
    </div>
  );
};

export default Gallery;
