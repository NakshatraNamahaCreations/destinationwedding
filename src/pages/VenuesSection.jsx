import React, { useEffect, useMemo, useRef, useState } from "react";
import "./VenuesSection.css";

// ✅ import local images (put these inside: src/assets/venues/)
import goaImg from "../assets/pc1.webp";
import udaipurImg from "../assets/ds4.jpeg";
import coorgImg from "../assets/ds5.jpg";
import keralaImg from "../assets/ds6.webp";
import jaipurImg from "../assets/pc1.webp";
import manaliImg from "../assets/pc1.webp";
import WeddingPopupForm from "./WeddingPopupForm";
import { NavLink } from "react-router-dom";

export default function VenuesSection() {
  const tabs = ["All", "Beach", "Palace", "Hills"];
  const [active, setActive] = useState("All");

  const trackRef = useRef(null);

  // responsive perView for dots/pages
  const [perView, setPerView] = useState(3);
  const [page, setPage] = useState(0);
const [showPopup, setShowPopup] = useState(false);
  const venues = useMemo(
    () => [
      {
        type: "Beach",
        name: "Goa Beachfront Resorts",
        location: "Goa",
        price: "Starts from ₹18L",
        image: goaImg,
        tag: "Sunset ceremonies",
      },
      {
        type: "Palace",
        name: "Royal Palace Weddings",
        location: "Udaipur",
        price: "Starts from ₹25L",
        image: udaipurImg,
        tag: "Grand royal vibe",
      },
      {
        type: "Hills",
        name: "Hillside Luxury Retreat",
        location: "Coorg",
        price: "Starts from ₹15L",
        image: coorgImg,
        tag: "Misty morning vows",
      },
      {
        type: "Beach",
        name: "Private Island Style Stay",
        location: "Kerala",
        price: "Starts from ₹20L",
        image: keralaImg,
        tag: "Intimate & luxe",
      },
      {
        type: "Palace",
        name: "Heritage Haveli Ceremony",
        location: "Jaipur",
        price: "Starts from ₹16L",
        image: jaipurImg,
        tag: "Traditional elegance",
      },
      {
        type: "Hills",
        name: "Mountain View Wedding Week",
        location: "Manali",
        price: "Starts from ₹14L",
        image: manaliImg,
        tag: "Cozy and scenic",
      },
    ],
    [],
  );

  const filtered = useMemo(() => {
    if (active === "All") return venues;
    return venues.filter((v) => v.type === active);
  }, [venues, active]);

  // decide perView based on screen size
  useEffect(() => {
    const apply = () => {
      try {
        const w = window.innerWidth;
        if (w <= 560) setPerView(1);
        else if (w <= 980) setPerView(2);
        else setPerView(3);
      } catch (e) {}
    };
    apply();
    window.addEventListener("resize", apply, { passive: true });
    return () => window.removeEventListener("resize", apply);
  }, []);

  // when filter changes, reset carousel to start
  useEffect(() => {
    try {
      setPage(0);
      if (trackRef.current) trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    } catch (e) {}
  }, [active]);

  const pageCount = useMemo(() => {
    const count = Math.max(1, Math.ceil(filtered.length / perView));
    return count;
  }, [filtered.length, perView]);

  const scrollToPage = (p) => {
    try {
      const el = trackRef.current;
      if (!el) return;

      const card = el.querySelector(".venueCard");
      if (!card) return;

      const gap = 18;
      const step = card.getBoundingClientRect().width + gap;
      const left = Math.max(0, p * step * perView);

      el.scrollTo({ left, behavior: "smooth" });
      setPage(p);
    } catch (e) {}
  };

  const next = () => {
    try {
      const n = Math.min(pageCount - 1, page + 1);
      scrollToPage(n);
    } catch (e) {}
  };

  const prev = () => {
    try {
      const n = Math.max(0, page - 1);
      scrollToPage(n);
    } catch (e) {}
  };

  const onTrackScroll = () => {
    try {
      const el = trackRef.current;
      if (!el) return;

      const card = el.querySelector(".venueCard");
      if (!card) return;

      const gap = 18;
      const step = card.getBoundingClientRect().width + gap;
      const raw = el.scrollLeft / (step * perView);
      const idx = Math.round(raw);

      if (!Number.isNaN(idx)) {
        const clamped = Math.max(0, Math.min(pageCount - 1, idx));
        setPage(clamped);
      }
    } catch (e) {}
  };

  return (
    <section className="venues" id="venues">
      <div className="venues__container">
        {/* Heading */}
        <div className="venues__headerCenter">
          <div className="venues__script">Choose Yours</div>
          <div className="venues__big">WEDDING PACKAGES & DESTINATIONS</div>
          <div className="venues__divider" />
          <p className="venues__subCenter">
            Explore curated destinations, signature styling, and end-to-end planning crafted for timeless celebrations.
          </p>
        </div>

        {/* Tabs + Controls */}
        <div className="venues__controls">
          <div className="venues__tabs" role="tablist" aria-label="Venue types">
            {tabs.map((t) => (
              <button
                key={t}
                className={`tabBtn ${active === t ? "tabBtn--active" : ""}`}
                onClick={() => {
                  try {
                    setActive(t);
                  } catch (e) {}
                }}
                type="button"
                aria-selected={active === t}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="venues__nav">
            <button className="navBtn" type="button" onClick={prev} aria-label="Previous">
              ‹
            </button>
            <button className="navBtn navBtn--solid" type="button" onClick={next} aria-label="Next">
              ›
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="venues__carousel">
          <div className="venues__track" ref={trackRef} onScroll={onTrackScroll} role="region" aria-label="Venue carousel">
            {filtered.map((v, i) => (
              <article className="venueCard" key={`${v.name}-${i}`}>
                <div className="venueCard__imgWrap">
                  <img src={v.image} alt={v.name} className="venueCard__img" />
                  <div className="venueCard__overlay" />

                  <div className="venueCard__topRow">
                    <div className="chip chip--glass">{v.type}</div>
                    <div className="chip chip--glass chip--muted">{v.location}</div>
                  </div>

                  <div className="venueCard__badge">{v.tag}</div>
                  <div className="venueCard__glow" />
                </div>

                <div className="venueCard__body">
                  <h3 className="venueCard__name">{v.name}</h3>

                  <div className="venueCard__meta">
                    <span className="price">{v.price}</span>
                    <span className="dot" />
                    <span className="note">Inclusive of basic decor</span>
                  </div>

                  <div className="venueCard__features">
                    <div className="feat">Curated venues</div>
                    <div className="feat">Vendor coordination</div>
                    <div className="feat">Guest management</div>
                  </div>

                  <div className="venueCard__actions">
<NavLink to="/contact" className="vBtn vBtn--ghost">
  Get Quote
</NavLink>

  <button
    className="vBtn vBtn--solid"
    onClick={() => setShowPopup(true)}
  >
    Plan Here <span className="arrow">→</span>
  </button>
</div>
                </div>
              </article>
            ))}
          </div>

          {/* Dots */}
          <div className="venues__dots" aria-label="carousel pagination">
            {Array.from({ length: pageCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`dotBtn ${idx === page ? "dotBtn--active" : ""}`}
                onClick={() => scrollToPage(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="venues__cta">
          <div className="venues__ctaText">
            Not sure which package fits your vibe? Your trusted Destination 
            <span>Wedding Planner will shortlist the 3 best options in 24 hours.  </span>
          </div>
          <button
  className="venues__ctaBtn"
  onClick={() => setShowPopup(true)}
>
  Plan my wedding <span className="arrow">→</span>
</button>
        </div>
      </div>
      <WeddingPopupForm
  showPopup={showPopup}
  setShowPopup={setShowPopup}
/>
    </section>
  );
}
