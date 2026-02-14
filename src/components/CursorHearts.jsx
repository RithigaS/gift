import React, { useEffect, useState } from "react";
import "./CursorHearts.css";

const CursorHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    let heartId = 0;

    const handleMouseMove = (e) => {
      const heartSymbols = ["❤️", "💕", "💖", "💗", "💝", "💓", "💞"];
      const randomHeart =
        heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

      const newHeart = {
        id: heartId++,
        x: e.clientX,
        y: e.clientY,
        symbol: randomHeart,
      };

      setHearts((prevHearts) => [...prevHearts, newHeart]);

      // Remove heart after animation completes
      setTimeout(() => {
        setHearts((prevHearts) =>
          prevHearts.filter((heart) => heart.id !== newHeart.id),
        );
      }, 1000);
    };

    // Throttle mouse move events
    let lastTime = 0;
    const throttleDelay = 50; // Create heart every 50ms

    const throttledMouseMove = (e) => {
      const now = Date.now();
      if (now - lastTime >= throttleDelay) {
        handleMouseMove(e);
        lastTime = now;
      }
    };

    window.addEventListener("mousemove", throttledMouseMove);

    return () => {
      window.removeEventListener("mousemove", throttledMouseMove);
    };
  }, []);

  return (
    <div className="cursor-hearts-container">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="cursor-heart"
          style={{
            left: `${heart.x}px`,
            top: `${heart.y}px`,
          }}
        >
          {heart.symbol}
        </div>
      ))}
    </div>
  );
};

export default CursorHearts;
