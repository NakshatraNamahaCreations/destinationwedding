import React, { useEffect, useMemo, useRef, useState } from "react";
import "./StepsSection.css";

import shape3 from "../assets/ds1.jpg";
import storyFlower from "../assets/ds2.jpg";

export default function StepsSection() {
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

  const steps = useMemo(
    () => [
      {
        title: "Dream It Together",
        desc: "Share your destination preferences, budget range, and the kind of moments you wish to create.",
        mini: "Tell us your vibe • dates • guest count",
        badge: "Discovery",
        icon: "✦",
      },
      {
        title: "Designed Just for You",
        desc: "We present a personalised wedding plan featuring exclusive venues, elegant styling, and curated experiences.",
        mini: "Venue shortlist • styling • experiences",
        badge: "Plan",
        icon: "❖",
      },
      {
        title: "Begin Your Forever",
        desc: "Secure your dates with a small confirmation amount and relax as we bring your dream wedding to life.",
        mini: "Lock dates • confirm • relax",
        badge: "Celebrate",
        icon: "✶",
      },
    ],
    []
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => {
      setActive((p) => (p + 1) % steps.length);
    }, 4200);
    return () => clearInterval(t);
  }, [visible, steps.length]);

  const a = steps[active];

  return (
    <section className="howLuxury" ref={wrapRef}>
      {/* Decorative shape */}
      <div className="howLuxury__shape" aria-hidden="true">
        <img src={shape3} alt="" />
      </div>

      <div className="howLuxury__container">
        <div className="howLuxury__header">
          <h2 className="howLuxury__title">How Your Destination Wedding Comes Alive</h2>
        </div>

        <div className="howLuxury__layout">
          {/* LEFT TIMELINE */}
          <div className="howLuxury__timeline">
            {steps.map((s, idx) => (
              <button
                key={s.title}
                className={`howLuxury__step ${idx === active ? "active" : ""}`}
                onClick={() => setActive(idx)}
              >
                <div className="howLuxury__dot">{s.icon}</div>
                <div>
                  <div className="howLuxury__badge">{s.badge}</div>
                  <div className="howLuxury__stepTitle">{s.title}</div>
                  <div className="howLuxury__mini">{s.mini}</div>
                </div>
              </button>
            ))}
          </div>

          {/* RIGHT CONTENT CARD */}
          <div className="howLuxury__spot">
            <div className="howLuxury__flower" aria-hidden="true">
              <img src={storyFlower} alt="" />
            </div>

            <div className="howLuxury__spotInner">
              <div className="howLuxury__pill">
                {a.icon} {a.badge}
              </div>

              <h3 className="howLuxury__spotTitle">{a.title}</h3>
              <p className="howLuxury__desc">{a.desc}</p>

              <div className="howLuxury__actions">
                <a href="#plan" className="howLuxury__btn outline">
                  Share Preferences
                </a>
                <a href="#plan" className="howLuxury__btn solid">
                  Get My Plan →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
