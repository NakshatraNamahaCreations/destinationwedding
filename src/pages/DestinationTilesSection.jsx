import React, { useMemo } from "react";
import "./DestinationTilesSection.css";

// ✅ Replace with your images (put inside src/assets/tiles/)
import tile1 from "../assets/ds1.jpg";
import tile2 from "../assets/ds2.jpg";
import tile3 from "../assets/ds3.jpg";

export default function DestinationTilesSection() {
  const tiles = useMemo(
    () => [
      {
        title: "Beach Weddings",
        sub: "Bangalore • Goa",
        img: tile1,
        href: "#venues",
      },
      {
        title: "Palace Weddings",
        sub: "Mysore • Bangalore",
        img: tile2,
        href: "#venues",
      },
      {
        title: "Hillside Weddings",
        sub: "Kerala • Bangalore",
        img: tile3,
        href: "#venues",
      },
    ],
    [],
  );

  return (
    <section className="dts" id="styles">
      <div className="dts__container">
        <div className="dts__grid">
          {tiles.map((t, idx) => (
            <a
              key={t.title}
              className="dtsTile"
              href={t.href}
              style={{ ["--delay"]: `${idx * 90}ms` }}
            >
              <img className="dtsTile__img" src={t.img} alt={t.title} />
              <div className="dtsTile__shade" />

              <div className="dtsTile__label">
                <div className="dtsTile__title">{t.title}</div>
                <div className="dtsTile__sub">{t.sub}</div>
              </div>

              {/* hover sparkle line */}
              <div className="dtsTile__line" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
