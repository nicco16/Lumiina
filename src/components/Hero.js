import React, { useEffect, useState } from "react";
import "./Hero.css";

/*
  Hero component:
  - Automatic carousel cycling through slides.
  - Each slide fills the viewport; text is centered.
  - No controls (dots/arrows) to keep it minimal.
*/
const slides = [
  { src: "/images/hero1.jpg", text: "✨ Bienvenido a Lúmiina — Velas artesanales únicas ✨" },
  { src: "/images/hero2.jpg", text: "🌸 Nueva colección de velas aromáticas 🌸" },
  { src: "/images/hero3.jpg", text: "💜 20% OFF en velas decorativas 💜" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // autoplay every 4.5s
    const id = setInterval(() => setIndex(i => (i + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hero-container" role="region" aria-label="Hero">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide ${i === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${s.src})` }}
        >
          <div className="hero-overlay" />
          <div className="hero-text fade-in">
            <h2>{s.text}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}
