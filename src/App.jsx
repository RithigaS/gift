import { useState } from "react";
import "./App.css";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import LoveMessage from "./components/LoveMessage";
import FloatingHearts from "./components/FloatingHearts";
import QuestionCard from "./components/QuestionCard";
import CursorHearts from "./components/CursorHearts";

function App() {
  return (
    <div className="App">
      <FloatingHearts />
      <CursorHearts />
      <Hero />
      <LoveMessage />
      <Timeline />
      <Gallery />
      <QuestionCard />
    </div>
  );
}

export default App;
