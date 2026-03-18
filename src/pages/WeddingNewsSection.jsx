import React, { useEffect, useMemo, useRef, useState } from "react";
import "./WeddingNewsSection.css";

// ✅ Replace with your real images (src/assets/blog/)
import img1 from "../assets/blog/ds1.jpg";
import img2 from "../assets/blog/ds1.jpg";
import img3 from "../assets/blog/ds1.jpg";

export default function WeddingNewsSection() {
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const blogs = useMemo(
    () => [
      {
        id: 1,
        date: "25 Nov 2025",
        tag: "Destination",
        title: "Why Udaipur Is The Most Magical Destination Wedding City",
        excerpt:
          "From palace venues to sunset pheras by the lake — here’s how to plan a royal celebration that feels effortless.",
        image: img1,
        href: "/blog/udaipur-destination-wedding",
      },
      {
        id: 2,
        date: "22 Nov 2025",
        tag: "Beach Wedding",
        title: "Goa Beach Wedding: Best Resorts & Decor Themes",
        excerpt:
          "A clean plan for your beach ceremony — best resorts, decor palettes, weather tips, and guest experiences.",
        image: img2,
        href: "/blog/goa-beach-wedding",
      },
      {
        id: 3,
        date: "18 Nov 2025",
        tag: "Decor",
        title: "Top 10 Fresh Floral Decor Ideas for Destination Weddings",
        excerpt:
          "From tropical blooms to pastel minimal mandaps — these floral concepts elevate every moment on camera.",
        image: img3,
        href: "/blog/floral-decor-ideas",
      },
    ],
    []
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        try {
          if (entry.isIntersecting) setVisible(true);
        } catch (e) {}
      },
      { threshold: 0.18 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="wn3" id="news" ref={wrapRef}>
      <div className="wn3__container">
        {/* Heading */}
        <div className={`wn3__head ${visible ? "is-visible" : ""}`}>
          <div className="wn3__script">Latest News</div>
          <h2 className="wn3__title">READ OUR WEDDING NEWS</h2>
          <div className="wn3__rule" />
          <p className="wn3__sub">
            Handpicked reads on destination weddings, decor, venues, styling, and planning.
          </p>
        </div>

        {/* 3 Card Grid */}
        <div className={`wn3__grid ${visible ? "is-visible" : ""}`}>
          {blogs.map((b, idx) => (
            <a
              key={b.id}
              href={b.href}
              className="wn3Card"
              style={{ ["--d"]: `${idx * 120}ms` }}
            >
              <div className="wn3Card__media">
                <img className="wn3Card__img" src={b.image} alt={b.title} />
                <div className="wn3Card__shade" />
                <div className="wn3Card__shine" />

                <div className="wn3Card__tag">{b.tag}</div>

                <div className="wn3Card__datePill">
                  <span className="wn3Card__dot" />
                  {b.date}
                </div>
              </div>

              <div className="wn3Card__body">
                <h3 className="wn3Card__h">{b.title}</h3>
                <p className="wn3Card__p">{b.excerpt}</p>

                <div className="wn3Card__cta">
                  Read More <span className="wn3Arr">→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* background accents */}
      <div className="wn3__blob wn3__blob--a" aria-hidden="true" />
      <div className="wn3__blob wn3__blob--b" aria-hidden="true" />
      <div className="wn3__grain" aria-hidden="true" />
    </section>
  );
}
