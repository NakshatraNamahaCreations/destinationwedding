import React, { useEffect, useMemo, useState } from "react";
import "./HeroVideoBanner.css";

import ban1 from "../assets/ss.jpg";
import ban2 from "../assets/sk.jpg";
import ban3 from "../assets/bn11.jpg";
import { Link } from "react-router-dom";

export default function HeroVideoBanner() {


  const slides = useMemo(
    () => [
      {
        img: ban1,
        line: "Cinematic destination weddings planned with calm and crafted with style.",
      },
      {
        img: ban2,
        line: "From venue to vows, we manage every detail so you can stay present.",
      },
      {
        img: ban3,
        line: "A wedding week your guests will remember, and you’ll relive forever.",
      },
    ],
    [],
  );

  const [active, setActive] = useState(0);

  // ✅ Typewriter states
  const [typed, setTyped] = useState("");
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // ✅ Autoplay slider
  useEffect(() => {
    try {
      const t = setInterval(() => {
        setActive((p) => (p + 1) % slides.length);
      }, 5200);
      return () => clearInterval(t);
    } catch (e) {
      console.error(e);
    }
  }, [slides.length]);

  // ✅ Reset typing when slide changes
  useEffect(() => {
    try {
      setTyped("");
      setCharIdx(0);
      setDeleting(false);
    } catch (e) {
      console.error(e);
    }
  }, [active]);

  // ✅ Typewriter effect for current slide line
  useEffect(() => {
    try {
      const current = slides[active]?.line || "";
      const speed = deleting ? 20 : 32;

      const timer = setTimeout(() => {
        if (!deleting) {
          setTyped(current.slice(0, charIdx + 1));
          setCharIdx((p) => p + 1);
          if (charIdx + 1 === current.length) setDeleting(true);
        } else {
          setTyped(current.slice(0, Math.max(0, charIdx - 1)));
          setCharIdx((p) => Math.max(0, p - 1));
          if (charIdx - 1 <= 0) setDeleting(false);
        }
      }, deleting && charIdx === current.length ? 950 : speed);

      return () => clearTimeout(timer);
    } catch (e) {
      console.error(e);
    }
  }, [slides, active, charIdx, deleting]);

  return (
    <section className="hero2">
      {/* ✅ Background Slider */}
      <div className="hero2__slider" aria-hidden="true">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`hero2__slide ${i === active ? "isActive" : ""}`}
            style={{ backgroundImage: `url(${s.img})` }}
          />
        ))}
      </div>

      {/* overlays */}
      <div className="hero2__overlay" />
      <div className="hero2__vignette" />
      <div className="hero2__grain" />

      {/* ✅ Left content */}
      <div className="hero2__container hero2__container--left">
        <div className="hero2__leftWrap">
        
          <h1 className="hero2__title">
           Your Personal 
            <br />
           Destination Wedding
            <br />
            <span className="hero2__accent">Planner for a Dream Celebration</span>
          </h1>

          <div className="hero2__typeWrap">
            <span className="hero2__type">{typed}</span>
            <span className="hero2__cursor">|</span>
          </div>

          <p className="hero2__desc">
           With care, creativity, and heart, we plan every detail of your destination wedding, so your special day feels effortless, magical, and unforgettable.
          </p>

          <div className="hero2__cta">
            <Link className="heroBtn heroBtn--pink" to="/venue">
              Explore Venues
              <span className="heroBtn__shine" />
            </Link>

           <button
  className="heroBtn heroBtn--ghost"
  onClick={() => setShowPopup(true)}
>
  Plan my wedding <span className="heroBtn__arrow">→</span>
</button>
          </div>
        </div>
      </div>

      <div className="hero2__scroll">
        <span className="mouse2" />
        <span className="scroll2">Scroll</span>
      </div>

     {showPopup && (
  <div className="weddingPopup">
    <div
      className="weddingPopup__overlay"
      onClick={() => setShowPopup(false)}
    />

    <div className="weddingPopup__card">

      <button
        className="weddingPopup__close"
        onClick={() => setShowPopup(false)}
      >
        ✕
      </button>

      <h2 className="weddingPopup__title">
        Plan Your Wedding
      </h2>

      <form className="weddingPopup__form">

        <input type="text" placeholder="Name" required />

        <input type="tel" placeholder="Phone" required />

        <input type="email" placeholder="Email" required />

        <input type="text" placeholder="Destination" />

        <div className="popupRow">
          <input type="number" placeholder="Guest Count (e.g. 150)" />
          <input type="date" />
        </div>

        <select>
          <option value="">Budget Range</option>
          <option>₹5L – ₹10L</option>
          <option>₹10L – ₹25L</option>
          <option>₹25L – ₹50L</option>
          <option>₹50L+</option>
        </select>

       

        <button type="submit" className="popupSubmit">
          Submit Enquiry
        </button>

      </form>

    </div>
  </div>
)}
    </section>
  );
}
