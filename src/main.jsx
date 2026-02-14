import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Welcome message
console.log(
  "%c💖 Valentine's Day Website 💖",
  "color: #ff6b9d; font-size: 24px; font-weight: bold;",
);
console.log(
  "%cMade with love for Ravi 💕",
  "color: #c44569; font-size: 16px; font-style: italic;",
);
console.log(
  "%cCelebrating our first year together! 🎉",
  "color: #ff6b9d; font-size: 14px;",
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
