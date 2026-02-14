import React, { useState } from "react";
import "./QuestionCard.css";

const QuestionCard = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleYesClick = () => {
    setShowPopup(true);
    // Auto hide after 5 seconds
    setTimeout(() => {
      setShowPopup(false);
    }, 5000);
  };

  return (
    <div className="question-section">
      <div className="question-container">
        <div className="question-heart-icon">💕</div>
        <h2 className="question-title">A Special Question for You...</h2>
        <p className="question-text">
          Will you be with me always to love and care me?
        </p>
        <button className="yes-button" onClick={handleYesClick}>
          <span className="button-text">Yes, Always! 💖</span>
          <span className="button-hearts">❤️ 💕 ❤️</span>
        </button>
      </div>

      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <div className="popup-hearts-animation">
              <span className="popup-heart">❤️</span>
              <span className="popup-heart">💕</span>
              <span className="popup-heart">💖</span>
              <span className="popup-heart">💗</span>
              <span className="popup-heart">💝</span>
            </div>
            <h2 className="popup-message">I Love U Ravi 💕</h2>
            <p className="popup-subtitle">Forever and Always ✨</p>
            <button className="popup-close" onClick={() => setShowPopup(false)}>
              Close 💖
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
