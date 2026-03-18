import React, { useEffect, useMemo, useState } from "react";
import "./TestimonialsSection.css";

// ✅ Replace with your real images (optional)
import t1 from "../assets/wed1.png";
import t2 from "../assets/wed2.png";
import t3 from "../assets/ct1.jpg";

function clampIndex(n, len) {
  if (len <= 0) return 0;
  return ((n % len) + len) % len;
}

export default function TestimonialsSection() {
  const testimonials = useMemo(
    () => [
      {
        name: "Aarav & Nisha",
        place: "Udaipur Palace Wedding",
        rating: 5,
        msg:
          "Everything felt effortless. From vendor coordination to the tiniest decor detail, the team handled it all with calm confidence. Our families actually enjoyed the week!",
        img: t1,
        chips: ["Full Planning", "Vendor Management", "Guest Hospitality"],
      },
      {
        name: "Rahul & Sneha",
        place: "Goa Beach Wedding",
        rating: 5,
        msg:
          "The planning was clear, transparent, and beautifully executed. Guests still talk about the hospitality desk and the smooth timeline—zero stress for us.",
        img: t2,
        chips: ["Timeline Control", "Hospitality Desk", "On-ground Team"],
      },
      {
        name: "Vikram & Priya",
        place: "Manali Hills Wedding",
        rating: 5,
        msg:
          "A perfect blend of tradition and style. The moodboard, vendor selection, and on ground management were top class. It felt cinematic in real life.",
        img: t3,
        chips: ["Moodboard", "Styling", "Execution"],
      },
      {
        name: "Sahil & Riya",
        place: "Jaipur Heritage Wedding",
        rating: 5,
        msg:
          "The team’s coordination is next level. Every function ran on time, guests were taken care of, and we could stay present. Highly recommended.",
        img: t1,
        chips: ["Coordination", "Logistics", "Family Support"],
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  // ✅ autoplay (calm)
  useEffect(() => {
    try {
      const t = setInterval(() => {
        setActive((p) => clampIndex(p + 1, testimonials.length));
        setAnimKey((k) => k + 1);
      }, 5200);
      return () => clearInterval(t);
    } catch (e) {
      console.error(e);
    }
  }, [testimonials.length]);

  const goTo = (i) => {
    try {
      setActive(clampIndex(i, testimonials.length));
      setAnimKey((k) => k + 1);
    } catch (e) {
      console.error(e);
    }
  };

  const goPrev = () => goTo(active - 1);
  const goNext = () => goTo(active + 1);

  const current = testimonials[active];

  return (
    <section className="tsp" id="testimonials">
      <div className="tsp__wrap">
        {/* Header */}
        <div className="tsp__head">
          <span className="tsp__kicker">TESTIMONIALS</span>
          <h2 className="tsp__title">Loved by couples. Trusted by families.</h2>
          <p className="tsp__sub">
            Real stories from destination weddings we planned crafted with style, coordinated
            with calm, and remembered forever.
          </p>
        </div>

        {/* Layout */}
        <div className="tsp__grid">
          {/* LEFT: Selector List */}
          <aside className="tspList">
            <div className="tspList__cap">Select a story</div>

            {testimonials.map((t, i) => (
              <button
                key={t.name + i}
                type="button"
                className={`tspItem ${i === active ? "isActive" : ""}`}
                onClick={() => goTo(i)}
              >
                <span className="tspItem__ava">
                  <img src={t.img} alt={t.name} />
                </span>

                <span className="tspItem__meta">
                  <span className="tspItem__name">{t.name}</span>
                  <span className="tspItem__place">{t.place}</span>
                </span>

                <span className="tspItem__arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}

            {/* dots */}
            <div className="tspDots" role="tablist" aria-label="Testimonials">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`tspDot ${i === active ? "isActive" : ""}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </aside>

          {/* RIGHT: Main Card */}
          <div className="tspMain">
            <div key={animKey} className="tspCard">
              <div className="tspCard__top">
                <div className="tspBigAva">
                  <img src={current.img} alt={current.name} />
                </div>

                <div className="tspMeta">
                  <div className="tspMeta__name">{current.name}</div>
                  <div className="tspMeta__place">{current.place}</div>

                  <div className="tspStars" aria-label={`${current.rating} star rating`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className={i < current.rating ? "isOn" : "isOff"}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                <div className="tspQuoteMark" aria-hidden="true">
                  “
                </div>
              </div>

              <div className="tspCard__body">
                <p className="tspMsg">{current.msg}</p>

                <div className="tspChips">
                  {(current.chips || []).map((c) => (
                    <span key={c} className="tspChip">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Controls */}
              <div className="tspNav">
                <button
                  className="tspNav__btn"
                  type="button"
                  onClick={() => {
                    try {
                      goPrev();
                    } catch (e) {
                      console.error(e);
                    }
                  }}
                >
                  ←
                </button>

                <div className="tspNav__mid">
                  <span className="tspNav__count">
                    {String(active + 1).padStart(2, "0")} /{" "}
                    {String(testimonials.length).padStart(2, "0")}
                  </span>
                  <span className="tspNav__hint">Swipe feel, click control</span>
                </div>

                <button
                  className="tspNav__btn"
                  type="button"
                  onClick={() => {
                    try {
                      goNext();
                    } catch (e) {
                      console.error(e);
                    }
                  }}
                >
                  →
                </button>
              </div>
            </div>

            {/* Bottom trust row */}
            <div className="tspBottom">
              <div className="tspTrust">
                <span className="tspTrust__num">500+</span>
                <span className="tspTrust__txt">Curated venues & verified vendors</span>
              </div>

              <a className="tspCTA" href="#plan">
                Plan my wedding <span className="tspCTA__arr">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* subtle texture blobs (no gradient) */}
      <div className="tsp__blob tsp__blob--a" aria-hidden="true" />
      <div className="tsp__blob tsp__blob--b" aria-hidden="true" />
    </section>
  );
}
