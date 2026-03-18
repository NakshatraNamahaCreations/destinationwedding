// CapturingMagicSection.jsx
import React, { useMemo, useState } from "react";
import "./CapturingMagicSection.css";

// ✅ Replace with your real images
import g1 from "../assets/wed1.png";
import g2 from "../assets/wed2.png";
import g3 from "../assets/wed3.png";
import g4 from "../assets/ds1.jpg";
import g5 from "../assets/ds2.jpg";
import g6 from "../assets/dc.jpg";
import g7 from "../assets/wed2.png";
import g8 from "../assets/wed2.png";
import g9 from "../assets/wed2.png";
import g10 from "../assets/bans.jpg";

export default function CapturingMagicSection() {
  const images = useMemo(() => [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10], []);

  // ✅ Middle image highlighted by default
  const [activeIndex, setActiveIndex] = useState(Math.floor(images.length / 2));

  const next = () => setActiveIndex((p) => Math.min(images.length - 1, p + 1));
  const prev = () => setActiveIndex((p) => Math.max(0, p - 1));

  return (
    <section className="cmX" id="gallery">
      <div className="cmX__wrap">
        {/* Heading */}
        <div className="cmX__head">
          <h2 className="cmX__title">
            Capturing your wedding’s magic,
            <br />
            one moment at a time
          </h2>

          <div className="cmX__underline" aria-hidden="true">
            <svg viewBox="0 0 420 32" className="cmX__underlineSvg">
              <path
                d="M10 18 C 95 3, 165 28, 220 18 C 275 8, 330 26, 410 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="cmX__sub">
            We document the emotion, detail, and energy of your celebration—so your
            memories stay vivid, beautiful, and timeless for years to come.
          </p>
        </div>

        {/* Coverflow Carousel */}
        <div className="cmX__carousel" role="region" aria-label="Wedding moments carousel">
          <button className="cmX__nav cmX__nav--left" type="button" onClick={prev}>
            ‹
          </button>

          <div className="cmX__stage">
            {images.map((src, idx) => {
              const diff = idx - activeIndex;
              const abs = Math.abs(diff);

              let cls = "cmX__card";
              if (diff === 0) cls += " is-active";
              if (diff < 0) cls += " is-left";
              if (diff > 0) cls += " is-right";
              if (abs >= 3) cls += " is-far";

              return (
                <button
                  key={idx}
                  className={cls}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open image ${idx + 1}`}
                  style={{
                    // ✅ More professional + bigger cards
                    "--x": `${diff * 185}px`,
                    "--scale":
                      diff === 0 ? 1.16 : abs === 1 ? 0.95 : abs === 2 ? 0.82 : 0.66,
                    "--rot":
                      diff === 0
                        ? "-1.5deg"
                        : diff < 0
                        ? `${12 + abs * 4}deg`
                        : `${-(12 + abs * 4)}deg`,
                    "--z": diff === 0 ? 50 : 36 - abs * 8,
                    "--blur": abs === 0 ? "0px" : abs === 1 ? "0.25px" : abs === 2 ? "0.55px" : "1.2px",
                    "--opacity": abs === 0 ? 1 : abs === 1 ? 0.94 : abs === 2 ? 0.78 : 0.35,
                  }}
                >
                  <img className="cmX__img" src={src} alt={`Wedding moment ${idx + 1}`} />
                  <span className="cmX__shine" aria-hidden="true" />
                  <span className="cmX__stroke" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <button className="cmX__nav cmX__nav--right" type="button" onClick={next}>
            ›
          </button>
        </div>
      </div>

      {/* ✅ U-Shape Curve Bottom */}
      <div className="cmX__curve" aria-hidden="true">
        <svg className="cmX__curveSvg" viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path
            d="M0,20 
               C 240,120 520,175 720,175
               C 920,175 1200,120 1440,20
               L1440,180 L0,180 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
