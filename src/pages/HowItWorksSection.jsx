import React, { useMemo } from "react";
import "./HowItWorksSection.css";

export default function HowItWorksSection() {
  const steps = useMemo(
    () => [
      {
        no: "01",
        title: "Dream It Together",
        desc:
          "Share your destination preferences, budget range, and the kind of moments you wish to create.",
        icon: "sparkle",
        accent: "peach",
      },
      {
        no: "02",
        title: "Designed Just for You",
        desc:
          "We present a personalised wedding plan featuring exclusive venues, elegant styling, and curated experiences.",
        icon: "map",
        accent: "lavender",
      },
      {
        no: "03",
        title: "Begin Your Forever",
        desc:
          "Secure your dates with a small confirmation amount and relax as we bring your dream wedding to life.",
        icon: "heart",
        accent: "sky",
      },
    ],
    [],
  );

  return (
    <section id="how-it-works" className="hiwA">
      <div className="hiwA__container">
        <div className="hiwA__head">
          <div className="hiwA__pill">How it works</div>
          <h2 className="hiwA__title">A premium planning flow in 3 elegant steps</h2>
          <p className="hiwA__sub">
            Scroll — each next step smoothly comes above and sits on top of the previous step.
          </p>
        </div>

        {/* ✅ Only this block has stacking behavior */}
        <div className="hiwAStack">
          {steps.map((s, i) => (
            <section
              key={s.no}
              className={`hiwAStep ${i === 0 ? "hiwAStep--first" : ""}`}
              style={{
                "--z": 30 + i, // next always above
                "--accent": s.accent,
              }}
            >
              <article className="hiwACard">
                {/* Decorative */}
                <span className="hiwACard__glow" aria-hidden="true" />
                <span className="hiwACard__shine" aria-hidden="true" />

                {/* Left side: icon + step */}
                <div className="hiwALeft">
                  <div className="hiwAIconWrap">
                    <StepIcon type={s.icon} />
                    <span className="hiwAIconPulse" aria-hidden="true" />
                  </div>

                  <div className="hiwAStepNo">
                    <span className="hiwAStepNo__label">STEP</span>
                    <span className="hiwAStepNo__value">{s.no}</span>
                  </div>

                  <div className="hiwADivider" aria-hidden="true" />

                  <div className="hiwABadges">
                    <span className="hiwABadge">Luxury planning</span>
                    <span className="hiwABadge">Transparent pricing</span>
                  </div>
                </div>

                {/* Right side: content */}
                <div className="hiwARight">
                  <h3 className="hiwARight__h">{s.title}</h3>
                  <p className="hiwARight__p">{s.desc}</p>

                  <div className="hiwAFeatureRow">
                    <div className="hiwAFeature">
                      <span className="hiwAFeature__dot" />
                      Dedicated planner
                    </div>
                    <div className="hiwAFeature">
                      <span className="hiwAFeature__dot" />
                      Venue shortlist in 24h
                    </div>
                    <div className="hiwAFeature">
                      <span className="hiwAFeature__dot" />
                      End-to-end execution
                    </div>
                  </div>

                  <div className="hiwAActions">
                    <a className="hiwABtn hiwABtn--ghost" href="#plan">
                      Get Quote
                    </a>
                    <a className="hiwABtn hiwABtn--solid" href="#plan">
                      Plan Here →
                    </a>
                  </div>
                </div>
              </article>
            </section>
          ))}
        </div>

        <div className="hiwA__cta">
          <div className="hiwA__ctaText">
            Want us to shortlist the best venues and a budget breakup?
            <span>Share your dates and city — we’ll send your plan in 24 hours.</span>
          </div>
          <a className="hiwA__ctaBtn" href="#plan">
            Get my plan →
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------
   Inline SVG icons (no libs)
---------------------------- */
function StepIcon({ type }) {
  if (type === "map") {
    return (
      <svg className="hiwAIcon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 18l-6 2V6l6-2 6 2 6-2v14l-6 2-6-2z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M9 4v14" stroke="currentColor" strokeWidth="1.8" />
        <path d="M15 6v14" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }

  if (type === "heart") {
    return (
      <svg className="hiwAIcon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 20s-7-4.6-9.2-8.6C1 8.2 3 5.6 6 5.4c1.7-.1 3.1.8 4 2.1.9-1.3 2.3-2.2 4-2.1 3 .2 5 2.8 3.2 6-2.2 4-9.2 8.6-9.2 8.6z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.2 11.3l1.7 1.7 4.2-4.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // sparkle (default)
  return (
    <svg className="hiwAIcon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2l1.2 4.2L17.4 8l-4.2 1.2L12 13.4 10.8 9.2 6.6 8l4.2-1.8L12 2z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M19 11l.8 2.7L22.5 15l-2.7.8L19 18.5l-.8-2.7L15.5 15l2.7-1.3L19 11z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M4.7 12l.7 2.2L7.6 15l-2.2.7-.7 2.2-.7-2.2L1.8 15l2.2-.8.7-2.2z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
