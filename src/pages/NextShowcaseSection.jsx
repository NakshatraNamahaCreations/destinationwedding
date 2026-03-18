import React, { useEffect, useRef, useState } from "react";
import "./NextShowcaseSection.css";

// ✅ Replace with your real images
import img1 from "../assets/ds4.jpeg";
import img2 from "../assets/cts.jpg";

function useInViewOnce(options = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    try {
      const el = ref.current;
      if (!el) return;

      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      }, options);

      io.observe(el);
      return () => io.disconnect();
    } catch (e) {
      console.error(e);
      setInView(true);
    }
  }, [options]);

  return { ref, inView };
}

export default function NextShowcaseSection() {
  const { ref, inView } = useInViewOnce();

  return (
    <section ref={ref} className={`nx nx--pink ${inView ? "is-in" : ""}`}>
      <div className="nx__container">
        <div className="nx__row">
          {/* ✅ Card 1 */}
          <article className="nxCard" style={{ "--d": "0ms" }}>
            <div className="nxCard__imgWrap">
              <img className="nxCard__img" src={img1} alt="Pre wedding decoration" />
            </div>

            <div className="nxCard__content">
              <h3 className="nxCard__title">Outside Pre Wedding Decoration</h3>
              <p className="nxCard__text">
                We did this decoration in the outside for a pre wedding ceremony.
                The place was awesome we were make it romantic.
              </p>

              <div className="nxCard__underline" />
            </div>

            <span className="nxCard__shine" aria-hidden="true" />
          </article>

          {/* ✅ Card 2 */}
          <article className="nxCard" style={{ "--d": "120ms" }}>
            <div className="nxCard__imgWrap">
              <img className="nxCard__img" src={img2} alt="Wedding reception decoration" />
            </div>

            <div className="nxCard__content">
              <h3 className="nxCard__title">Wedding Reception in the center</h3>
              <p className="nxCard__text">
                We did this decoration in the outside for a pre wedding ceremony.
                The place was awesome we were make it romantic.
              </p>

              <div className="nxCard__underline" />
            </div>

            <span className="nxCard__shine" aria-hidden="true" />
          </article>
        </div>
      </div>
    </section>
  );
}
