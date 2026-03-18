// src/pages/Gallery.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./Gallery.css";

// ✅ Replace these with your real images
import g1 from "../assets/bn1.jpg";
import g2 from "../assets/bn2.jpg";
import g3 from "../assets/bn3.jpg";
import g4 from "../assets/bn1.jpg";
import g5 from "../assets/bn2.jpg";
import g6 from "../assets/bn3.jpg";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import WeddingPopupForm from "./WeddingPopupForm";

export default function Gallery() {
  const items = [
    { id: 1, src: g1, title: "Udaipur Palace Wedding", city: "Udaipur", tag: "Royal" },
    { id: 2, src: g2, title: "Goa Beach Haldi", city: "Goa", tag: "Beach" },
    { id: 3, src: g3, title: "Jaipur Fort Sangeet", city: "Jaipur", tag: "Heritage" },
    { id: 4, src: g4, title: "Coorg Intimate Wedding", city: "Coorg", tag: "Nature" },
    { id: 5, src: g5, title: "Bengaluru Reception", city: "Bengaluru", tag: "Luxury" },
    { id: 6, src: g6, title: "Kerala Lakeside Ceremony", city: "Alleppey", tag: "Scenic" },
    { id: 7, src: g2, title: "Mehendi Moments", city: "Goa", tag: "Beach" },
    { id: 8, src: g3, title: "Royal Entry Night", city: "Jaipur", tag: "Royal" },
    { id: 9, src: g1, title: "Mandap Aesthetic", city: "Udaipur", tag: "Luxury" },
    { id: 10, src: g5, title: "Sangeet Lights", city: "Bengaluru", tag: "Modern" },
    { id: 11, src: g6, title: "Sunset Vows", city: "Kerala", tag: "Scenic" },
    { id: 12, src: g4, title: "Intimate Decor", city: "Coorg", tag: "Nature" },
  ];

  const tags = ["All", "Royal", "Beach", "Heritage", "Nature", "Luxury", "Modern", "Scenic"];

  const [activeTag, setActiveTag] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(-1);
  const [showPopup, setShowPopup] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((x) => {
      const tagOk = activeTag === "All" || x.tag === activeTag;
      const qOk = !q || x.title.toLowerCase().includes(q) || x.city.toLowerCase().includes(q);
      return tagOk && qOk;
    });
  }, [items, activeTag, query]);

  const selected = selectedIdx >= 0 ? filtered[selectedIdx] : null;

  const open = (idx) => setSelectedIdx(idx);
  const close = () => setSelectedIdx(-1);

  const prev = () => setSelectedIdx((i) => (i <= 0 ? filtered.length - 1 : i - 1));
  const next = () => setSelectedIdx((i) => (i >= filtered.length - 1 ? 0 : i + 1));

  // ✅ Keyboard: Esc / arrows
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, filtered.length]);

  // ✅ lock scroll while lightbox open
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  // ✅ chips scroller
  const chipRowRef = useRef(null);
  const scrollChips = (dir) => {
    if (!chipRowRef.current) return;
    chipRowRef.current.scrollBy({ left: dir * 220, behavior: "smooth" });
  };

  return (
    <>
    <Helmet>
  <title>Destination Wedding Gallery | Real Weddings & Luxury Celebrations</title>

  <meta
    name="description"
    content="Explore our destination wedding gallery featuring real weddings, beautiful venues, decor inspiration, and unforgettable celebrations across Bangalore, Goa, Kerala, and Mysore."
  />
              
                   </Helmet>


    <div className="g2">
      {/* ===== HERO (premium) ===== */}
      <header className="g2Hero">
        <div className="g2Hero__bg">
          <img src={g1} alt="Gallery banner" />
          <div className="g2Hero__overlay" />
          <div className="g2Hero__noise" />
        </div>

        <div className="g2Hero__wrap">
          <div className="g2Hero__top">
            <div className="g2Pill g2Pill--glass">GALLERY</div>
            <div className="g2Hero__mini">
              Curated destination weddings • decor • moments
            </div>
          </div>

          <h1 className="g2Hero__title">
            A gallery of
            <br />
            <span>signature moments</span>
          </h1>

          <p className="g2Hero__sub">
            Explore real celebrations—royal palaces, beach vows, heritage sangeets, and intimate
            nature weddings.
          </p>

          <div className="g2Bar">
            <div className="g2Search">
              <span className="g2Search__icon">⌕</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city or event (Goa, Udaipur, Haldi)…"
              />
            </div>

            <Link className="g2Btn g2Btn--primary" to="/contact">
              Get a Proposal
            </Link>
          </div>

          {/* chips with arrows */}
          <div className="g2ChipsWrap">
            <button
              className="g2ChipArrow"
              type="button"
              onClick={() => scrollChips(-1)}
              aria-label="Scroll tags left"
            >
              ‹
            </button>

            <div className="g2Chips" ref={chipRowRef}>
              {tags.map((t) => (
                <button
                  key={t}
                  className={`g2Chip ${activeTag === t ? "g2Chip--active" : ""}`}
                  onClick={() => setActiveTag(t)}
                  type="button"
                >
                  {t}
                </button>
              ))}
            </div>

            <button
              className="g2ChipArrow"
              type="button"
              onClick={() => scrollChips(1)}
              aria-label="Scroll tags right"
            >
              ›
            </button>
          </div>
        </div>
      </header>

      {/* ===== BODY ===== */}
      <section className="g2Body">
        <div className="g2Wrap">
          {/* top row */}
          <div className="g2Top">
            <div className="g2Top__left">
              <div className="g2Top__count">
                <span>{filtered.length}</span> moments
              </div>
              <div className="g2Top__hint">Tip: Use Arrow keys in full-screen view</div>
            </div>

            <div className="g2Top__right">
              <div className="g2Pill">Premium curated</div>
              <div className="g2Pill">High-impact aesthetics</div>
            </div>
          </div>

          {/* ===== Luxury “Bento” grid (more attractive than masonry) ===== */}
          <div className="g2Grid">
            {filtered.map((x, idx) => {
              const mod = idx % 10;

              // ✅ Bento patterns: some big, some tall, most normal
              const cls =
                mod === 0
                  ? "g2Card g2Card--xl"
                  : mod === 3
                  ? "g2Card g2Card--tall"
                  : mod === 6
                  ? "g2Card g2Card--wide"
                  : "g2Card";

              return (
                <button className={cls} key={x.id} onClick={() => open(idx)} type="button">
                  <img src={x.src} alt={x.title} loading="lazy" />
                  <div className="g2Card__shade" />
                  <div className="g2Card__tag">{x.tag}</div>

                  <div className="g2Card__meta">
                    <div className="g2Card__title">{x.title}</div>
                    <div className="g2Card__sub">
                      <span className="g2Dot" />
                      {x.city}
                    </div>
                  </div>

                  <div className="g2Card__hover">
                    <div className="g2Card__hoverTxt">View full screen</div>
                    <div className="g2Card__hoverIcon">↗</div>
                  </div>
                </button>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="g2Empty">
              <div className="g2Empty__title">No results</div>
              <div className="g2Empty__desc">Try another tag or keyword.</div>
            </div>
          )}

          {/* ===== CTA strip ===== */}
          <div className="g2CtaStrip">
            <div className="g2CtaStrip__left">
              <div className="g2CtaStrip__kicker">Want a similar vibe?</div>
              <div className="g2CtaStrip__title">
                We’ll curate venues + decor + timelines for your destination wedding.
              </div>
              <div className="g2CtaStrip__sub">
                Share guest count, destination and budget range — we respond fast.
              </div>
            </div>

            <div className="g2CtaStrip__right">
              <button
  className="g2Btn g2Btn--primary"
  onClick={() => setShowPopup(true)}
>
  Start Planning
</button>
           <Link className="g2Btn g2Btn--primary" to="/contact">
  Plan this vibe
</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== LIGHTBOX (with prev/next) ===== */}
      {selected && (
        <div className="g2Lb" role="dialog" aria-modal="true" onClick={close}>
          <div className="g2Lb__card" onClick={(e) => e.stopPropagation()}>
            <button className="g2Lb__close" onClick={close} aria-label="Close">
              ✕
            </button>

            <button className="g2Lb__nav g2Lb__nav--left" onClick={prev} aria-label="Previous">
              ‹
            </button>
            <button className="g2Lb__nav g2Lb__nav--right" onClick={next} aria-label="Next">
              ›
            </button>

            <div className="g2Lb__img">
              <img src={selected.src} alt={selected.title} />
            </div>

            <div className="g2Lb__info">
              <div className="g2Pill">{selected.tag}</div>
              <div className="g2Lb__title">{selected.title}</div>
              <div className="g2Lb__sub">{selected.city}</div>

              <div className="g2Lb__row">
                <a className="g2Btn g2Btn--primary" href="/contact">
                  Plan this vibe
                </a>
                <a className="g2Btn g2Btn--ghost" href="tel:+917605968434">
                  Call Now
                </a>
              </div>

              <div className="g2Lb__note">
                Tip: Tell us your guest count + destination — we’ll share a shortlist within 48
                hours.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    <WeddingPopupForm
  showPopup={showPopup}
  setShowPopup={setShowPopup}
/>
    </>
  );
}