import React, { useMemo } from "react";
import "./AutoGallery.css";

import g1 from "../assets/ds1.jpg";
import g2 from "../assets/ds2.jpg";
import g3 from "../assets/ds3.jpg";
import g4 from "../assets/ds4.jpeg";
import g5 from "../assets/ds5.jpg";
import g6 from "../assets/ds6.webp";
import g7 from "../assets/ds1.jpg";
import g8 from "../assets/ds1.jpg";
import g9 from "../assets/ds3.jpg";
import g10 from "../assets/ds2.jpg";

const AutoGallery = () => {
  const images = useMemo(
    () => [
      { src: g1, className: "tile tile--bigLeft" },
      { src: g2, className: "tile tile--topSmall1" },
      { src: g3, className: "tile tile--topSmall2" },
      { src: g4, className: "tile tile--wideMid" },
      { src: g5, className: "tile tile--topWideRight" },
      { src: g6, className: "tile tile--bottomLeftSmall" },
      { src: g7, className: "tile tile--bottomLeftSmall2" },
      { src: g8, className: "tile tile--centerRightBig" },
      { src: g9, className: "tile tile--bottomRightSmall1" },
      { src: g10, className: "tile tile--bottomRightSmall2" },
    ],
    [],
  );

  return (
    <section className="gal">
      <div className="gal__container">
        <div className="gal__head">
          <div className="gal__script">Gallery</div>
          <h2 className="gal__title">OUR MOMENTS</h2>
          <div className="gal__line" />
      
        </div>

        {/* ✅ marquee wrapper */}
        <div className="gal__marquee">
          <div className="gal__marqueeTrack">
            {/* ✅ First panel */}
            <div className="gal__panel">
              {images.map((img, i) => (
                <div key={`a-${i}`} className={img.className}>
                  <img src={img.src} alt={`gallery-a-${i}`} loading="lazy" />
                </div>
              ))}
            </div>

            {/* ✅ Duplicate panel (important for seamless loop) */}
            <div className="gal__panel">
              {images.map((img, i) => (
                <div key={`b-${i}`} className={img.className}>
                  <img src={img.src} alt={`gallery-b-${i}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>

       
      </div>
    </section>
  );
};

export default AutoGallery;
