import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-background">
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>
        <div className="circle circle3"></div>
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-text">✨ First Year Anniversary ✨</span>
        </div>

        <h1 className="hero-title">
          <span className="title-line">Our Beautiful</span>
          <span className="title-line gradient-text">Love Story</span>
        </h1>

        <div className="hero-subtitle">
          <p className="subtitle-text">
            Celebrating 50% Acceptance Anniversary
          </p>
          <div className="heart-divider">
            <span className="heart">❤️</span>
          </div>
          <p className="date-text">February 14, 2025 - Forever</p>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">365+</div>
            <div className="stat-label">Days of Love</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">∞</div>
            <div className="stat-label">Memories</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">1</div>
            <div className="stat-label">Special You</div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
          <p className="scroll-text">Scroll to explore our journey</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
