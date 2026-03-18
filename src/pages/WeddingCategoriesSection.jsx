// WeddingCategoriesSection.jsx
import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import "./WeddingCategoriesSection.css";

import bridalLehengasImg from "../assets/ct1.jpg";
import weddingDressesImg from "../assets/ct22.jpg";
import blouseDesignsImg from "../assets/bs.jpg";
import sareesImg from "../assets/ss.webp";
import mehendiDesignsImg from "../assets/md.webp";
import jewelleryImg from "../assets/jw.jpg";
import makeupImg from "../assets/ct4.jpg";
import hairstylesImg from "../assets/hr.webp";
import decorationIdeasImg from "../assets/dc.jpg";
import photoshootPosesImg from "../assets/bn2.jpg";
import preWeddingShootImg from "../assets/bn1.jpg";
import groomDressesImg from "../assets/gr.webp";
import accessoriesImg from "../assets/ct1.jpg";
import weddingCakesImg from "../assets/ck.jpg";
import weddingThemesImg from "../assets/wd.webp";

function useInViewOnce(options = { threshold: 0.18 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    try {
      const el = ref.current;
      if (!el) return;

      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      }, options);

      obs.observe(el);
      return () => obs.disconnect();
    } catch (err) {
      console.error("IntersectionObserver error:", err);
      setInView(true);
    }
  }, [options]);

  return { ref, inView };
}

export default function WeddingCategoriesSection() {
  const { ref, inView } = useInViewOnce();
  const trackRef = useRef(null);
  const autoTimerRef = useRef(null);
  const isHoveringRef = useRef(false);

  const items = useMemo(
    () => [
      { label: "Bridal Lehengas", icon: bridalLehengasImg },
      { label: "Wedding Dresses", icon: weddingDressesImg },
      { label: "Blouse Designs", icon: blouseDesignsImg },
      { label: "Sarees", icon: sareesImg },
      { label: "Mehendi Designs", icon: mehendiDesignsImg },
      { label: "Jewellery", icon: jewelleryImg },
      { label: "Makeup", icon: makeupImg },
      { label: "Hairstyles", icon: hairstylesImg },
      { label: "Decoration Ideas", icon: decorationIdeasImg },
      { label: "Photoshoot Poses", icon: photoshootPosesImg },
      { label: "Pre Wedding Shoot", icon: preWeddingShootImg },
      { label: "Groom Dresses", icon: groomDressesImg },
      { label: "Accessories", icon: accessoriesImg },
      { label: "Wedding Cakes", icon: weddingCakesImg },
      { label: "Wedding Themes", icon: weddingThemesImg },
    ],
    []
  );

  const scrollByCards = useCallback((dir) => {
    try {
      const el = trackRef.current;
      if (!el) return;

      const card = el.querySelector(".wcSlide");
      const cardW = card ? card.getBoundingClientRect().width : 260;
      const gap = 18;
      const amount = (cardW + gap) * (dir === "next" ? 2 : -2);

      el.scrollBy({ left: amount, behavior: "smooth" });
    } catch (e) {
      console.error(e);
    }
  }, []);

  const autoStep = useCallback(() => {
    try {
      const el = trackRef.current;
      if (!el) return;

      const nearEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (nearEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollByCards("next");
      }
    } catch (e) {
      console.error(e);
    }
  }, [scrollByCards]);

  useEffect(() => {
    try {
      if (!inView) return;

      if (autoTimerRef.current) clearInterval(autoTimerRef.current);

      autoTimerRef.current = setInterval(() => {
        if (!isHoveringRef.current) autoStep();
      }, 2600);

      return () => {
        if (autoTimerRef.current) clearInterval(autoTimerRef.current);
      };
    } catch (e) {
      console.error(e);
    }
  }, [inView, autoStep]);

  const onCardClick = useCallback(() => {
    try {
      const el = document.getElementById("plan");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <section className="wc wc--solid" ref={ref}>
      <div className="wc__container">
        <div className={`wcHero ${inView ? "is-in" : ""}`}>
          <h2 className="wcHero__title">
            Curated <span>Wedding Ideas</span> for Your <br />
            Special Day
          </h2>

          <p className="wcHero__sub">
            Explore handpicked wedding inspiration and save your favourites.
            Build your ideabook.
          </p>

          <div className="wcHero__line" />
        </div>

        <div className={`wcCarousel ${inView ? "is-in" : ""}`}>
          <button
            type="button"
            className="wcNav wcNav--left"
            aria-label="Previous categories"
            onClick={() => scrollByCards("prev")}
          >
            ‹
          </button>

          <div
            className="wcTrack"
            ref={trackRef}
            onMouseEnter={() => {
              isHoveringRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveringRef.current = false;
            }}
          >
            {items.map((it, i) => (
              <button
                key={it.label}
                type="button"
                className={`wcSlide ${inView ? "is-in" : ""}`}
                style={{ "--d": `${i * 70}ms` }}
                onClick={() => onCardClick(it.label)}
              >
                <div className="wcCard__circle">
                  <div className="wcCard__ring" />
                  <img className="wcCard__img" src={it.icon} alt={it.label} />
                </div>

                <div className="wcCard__label">{it.label}</div>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="wcNav wcNav--right"
            aria-label="Next categories"
            onClick={() => scrollByCards("next")}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
