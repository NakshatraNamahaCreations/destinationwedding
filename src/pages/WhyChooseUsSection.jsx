import React, { useEffect, useMemo, useRef, useState } from "react";
import "./WhyChooseUsSection.css";

function useInViewOnce(options = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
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
  }, [options]);

  return { ref, inView };
}

function AnimatedNumber({ value = 0, duration = 1100, suffix = "" }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const from = 0;
    const to = Number(value) || 0;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setDisplay(Math.round(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function WhyChooseUsSection() {
  const { ref, inView } = useInViewOnce({ threshold: 0.2 });

  const features = useMemo(
    () => [
      {
        title: "End-to-End Planning",
        desc: "Venue, decor, vendors, timeline, rituals — everything managed in one seamless plan.",
        icon: "✨",
      },
      {
        title: "Curated Vendor Network",
        desc: "Trusted photographers, makeup artists, decor teams, and entertainers across destinations.",
        icon: "🤝",
      },
      {
        title: "Transparent Budgeting",
        desc: "Clear packages and cost breakdowns with smart options that match your wedding vision.",
        icon: "📌",
      },
      {
        title: "Guest Experience First",
        desc: "Travel, stay, welcome kits, hospitality desk — your guests feel cared for throughout.",
        icon: "🫶",
      },
      {
        title: "Design-Led Themes",
        desc: "Moodboards, color palettes, decor styling and wedding aesthetics crafted with taste.",
        icon: "🎨",
      },
      {
        title: "On-Ground Coordination",
        desc: "A dedicated team on-site manages timelines, vendors, rituals, and last-minute fixes.",
        icon: "🗓️",
      },
    ],
    [],
  );

  return (
    <section className="whyLight" id="why" ref={ref}>
      <div className="whyLight__container">
        <div className="whyLight__header">
          <div className="whyLight__kicker">WHY CHOOSE US</div>
          <h2 className="whyLight__title">
            Calm planning. Beautiful design. Perfect execution.
          </h2>
          <p className="whyLight__sub">
            We craft destination weddings that feel effortless for you and magical
            for everyone attending — with taste, precision, and complete coordination.
          </p>
        </div>

        {/* Stats */}
        <div className="whyLight__stats">
          <div className="statLight">
            <div className="statLight__value">
              {inView ? <AnimatedNumber value={200} suffix="+" /> : "0+"}
            </div>
            <div className="statLight__label">Weddings Planned</div>
          </div>

          <div className="statLight">
            <div className="statLight__value">
              {inView ? <AnimatedNumber value={50} suffix="+" /> : "0+"}
            </div>
            <div className="statLight__label">Curated Venues</div>
          </div>

          <div className="statLight">
            <div className="statLight__value">
              {inView ? <AnimatedNumber value={180} suffix="+" /> : "0+"}
            </div>
            <div className="statLight__label">Vendor Partners</div>
          </div>

          <div className="statLight statLight--rating">
            <div className="statLight__value">4.9★</div>
            <div className="statLight__label">Average Rating</div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="whyLight__grid">
          {features.map((f) => (
            <article className="whyCardLight" key={f.title}>
              <div className="whyCardLight__top">
                <div className="whyCardLight__icon" aria-hidden="true">
                  {f.icon}
                </div>
                <div className="whyCardLight__title">{f.title}</div>
              </div>
              <div className="whyCardLight__desc">{f.desc}</div>
              <div className="whyCardLight__shine" />
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="whyLight__cta">
          <div className="whyLight__ctaText">
            Want a venue shortlist + rough budget in 24 hours?
            <span>Share your date, guest count, and destination preference.</span>
          </div>
          <a className="whyLight__ctaBtn" href="#plan">
            Plan my wedding →
          </a>
        </div>
      </div>
    </section>
  );
}
