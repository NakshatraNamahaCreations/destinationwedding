import { Link } from "react-router-dom";
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./TimelessMemoriesSection.css";

import img1 from "../assets/ct3.jpg";
import img2 from "../assets/ds1.jpg";
import img3 from "../assets/ds1.jpg";
import img4 from "../assets/ds3.jpg";
import img5 from "../assets/bn9.jpg";
import img6 from "../assets/bn10.jpg";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <path d="M256 8c137 0 248 111 248 248S393 504 256 504 8 393 8 256 119 8 256 8zm-28.9 143.6l75.5 72.4H120c-13.3 0-24 10.7-24 24v16c0 13.3 10.7 24 24 24h182.6l-75.5 72.4c-9.7 9.3-9.9 24.8-.4 34.3l11 10.9c9.4 9.4 24.6 9.4 33.9 0L404.3 273c9.4-9.4 9.4-24.6 0-33.9L271.6 106.3c-9.4-9.4-24.6-9.4-33.9 0l-11 10.9c-9.5 9.6-9.3 25.1.4 34.4z" />
    </svg>
  );
}

const steps = [
  {
    step: "01",
    title: "Dream It Together",
    desc:
      "Share your preferences, budget, and the moments you wish to create with your dedicated Destination Wedding Planner.",
   
    mainImg: img1,
    secImg: img2,
    cta: "Designed Just for You",
  },
  {
    step: "02",
    title: "Designed Just for You",
    desc:
      "Get your exclusive, tailor-made wedding package with unique venues, styling, and luxury weddings, all curated just for you. ",
  
    mainImg: img3,
    secImg: img4,
    cta: "Begin Your Forever",
  },
  {
    step: "03",
    title: "Begin Your Forever",
    desc:
      "Book your wedding dates and relax, knowing your dream destination wedding is coming alive with the help of your trusted Wedding Planner.",
   
    mainImg: img5,
    secImg: img6,
    cta: "Book Your Dates",
  },
];

export default function TimelessMemoriesSection() {
  const [activeStep, setActiveStep] = useState("01");
  const cardRefs = useRef({});

  const stepIds = useMemo(() => steps.map((s) => s.step), []);

  useEffect(() => {
    let observer;

    try {
      const opts = {
        root: null,
        rootMargin: "-40% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      };

      observer = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];

        if (visible?.target?.dataset?.step) {
          setActiveStep(visible.target.dataset.step);
        }
      }, opts);

      stepIds.forEach((id) => {
        const el = cardRefs.current[id];
        if (el) observer.observe(el);
      });
    } catch (e) {}

    return () => {
      try {
        if (observer) observer.disconnect();
      } catch (e) {}
    };
  }, [stepIds]);

  const scrollToStep = (step) => {
    try {
      const el = cardRefs.current[step];
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {}
  };

  return (
    <section className="timeless-memories-section">
      <div className="container">
        <div className="timeless-header timeless-header--center">
          <h2 className="timeless-title timeless-title--hero">
            How Your <span className="timeless-accent">Destination Wedding</span> Comes Alive
            <br />
       
          </h2>

          <p className="timeless-desc timeless-desc--center">
            Explore handpicked wedding inspiration and save your favourites. Build your ideabook.
          </p>

          <span className="timeless-underline" aria-hidden="true" />
        </div>

        <div className="timeless-layout">
          {/* ✅ LEFT (BIGGER) */}
          <aside className="timeless-timeline" aria-label="Steps timeline">
            <div className="timeless-timeline-inner">
              <span className="timeless-timeline-rail" aria-hidden="true" />

              {steps.map((s) => {
                const isActive = activeStep === s.step;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => scrollToStep(s.step)}
                    className={`timeless-timeline-item ${isActive ? "is-active" : ""}`}
                  >
                    <span className="timeless-timeline-dot" aria-hidden="true" />
                    <div className="timeless-timeline-text">
                      <div className="timeless-timeline-step">STEP {s.step}</div>
                      <div className="timeless-timeline-title">{s.title}</div>
                      {/* <div className="timeless-timeline-sub">
                        {s.desc}
                      </div> */}
                    </div>
                    <span className="timeless-timeline-glow" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* ✅ RIGHT (SMALLER) */}
          <div className="timeless-cards timeless-cards--right">
            {steps.map((s, i) => (
              <div
                key={s.step}
                className="timeless-sticky-wrapper"
                data-step={s.step}
                ref={(node) => {
                  if (node) cardRefs.current[s.step] = node;
                }}
                style={{ position: "sticky", top: 110, zIndex: 2 + i }}
              >
                <article className="timeless-card timeless-card--step">
                  <div className="timeless-card-inner">
                    <div className="timeless-card-content">
                      <div className="timeless-step-row">
                        <span className="timeless-step-pill">Step {s.step}</span>
                        <span className="timeless-step-line" />
                      </div>

                      <h3 className="timeless-names">{s.title}</h3>

                      <p className="timeless-text">{s.desc}</p>

                 
                  
                    </div>

                    <div className="timeless-card-images">
                      <div className="timeless-main-img">
                        <img src={s.mainImg} alt={s.title} loading="lazy" />
                      </div>

                      <div className="timeless-side-block">
                        <div className="timeless-sec-img">
                          <img src={s.secImg} alt={`${s.title} preview`} loading="lazy" />
                        </div>

                        <Link to="#" className="timeless-learn-btn">
                         
                       
                        </Link>
                      </div>
                    </div>
                  </div>

                  <span className="timeless-card-sheen" aria-hidden="true" />
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
