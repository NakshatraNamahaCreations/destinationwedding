import React, { useEffect, useMemo, useRef, useState } from "react";
import "./LoveStorySection.css";

// ✅ Import your local images
import story1 from "../assets/ds1.jpg";
import story2 from "../assets/ds2.jpg";
import story3 from "../assets/ds3.jpg";

function useInViewOnce(options = { threshold: 0.18 }) {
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
      setInView(true);
    }
  }, [options]);

  return { ref, inView };
}

const LoveStorySection = () => {
  const stories = useMemo(
    () => [
      {
        align: "rightCard",
        title: "About Destination Weddings",
        desc:
          "We help couples turn their dream destination wedding into a beautiful, joyful reality anywhere in India. From the first idea to the final farewell, we design weddings that feel personal, well-planned, and affordable while staying comfortably within budget. Our promise is simple: to make your destination wedding smooth, stress-free, and truly unforgettable.",
        img: story1,
      },
      {
        align: "leftCard",
        title: "Who We Are",
        desc:
          "We’re a passionate team of wedding planners who genuinely care about your story. We believe no two weddings should feel the same. That’s why we take the time to understand what matters most to you, your vision, your guest list, and your budget. And then handle everything, from finding the perfect venue to managing every moment of the celebration on ground.",
        img: story2,
      },
      {
        align: "rightCard",
        title: "Why We Started",
        desc:
          "We’ve seen how exciting yet overwhelming destination wedding planning can feel, especially when costs aren’t clear and decisions pile up quickly. We started this journey to make destination weddings simpler, more transparent, and more affordable, without ever compromising on beauty, warmth, or celebration.",
        img: story3,
      },
    ],
    []
  );

  return (
    <section className="ls">
      <div className="ls__container">
        <div className="ls__head">
          <div className="ls__script">Our Story</div>
          <h2 className="ls__title">WHERE YOUR STORY MEETS THE PERFECT DESTINATION</h2>
          <div className="ls__line" />
        </div>

        <div className="ls__rows">
          {stories.map((s, idx) => (
            <StoryRow key={idx} data={s} index={idx} total={stories.length} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StoryRow = ({ data, index, total }) => {
  const { ref, inView } = useInViewOnce({ threshold: 0.2 });

  const isRightCard = data.align === "rightCard";
  const rowClass = isRightCard ? "ls__row ls__row--imgLeft" : "ls__row ls__row--imgRight";

  // Image anim direction depends on where image is placed
  const imgAnim = isRightCard ? "from-left" : "from-right";
  const cardAnim = isRightCard ? "from-right" : "from-left";

  return (
    <div className={`ls__rowWrap ${inView ? "is-in" : ""}`} ref={ref}>
      {/* center line + heart (per section) */}
      <div className="ls__mid" aria-hidden="true">
        <div className="ls__midLine" />
        <div className="ls__heart">
          <span className="ls__heartIcon">❤</span>
        </div>
      </div>

      <div className={rowClass}>
        {/* IMAGE */}
        <div className={`ls__photoArea ${imgAnim}`}>
          <div className={`ls__frame ls__frame--back ${index % 2 === 0 ? "tiltA" : "tiltB"}`} />
          <div className={`ls__frame ls__frame--front ${index % 2 === 0 ? "tiltB" : "tiltA"}`}>
            <img className="ls__photo" src={data.img} alt={data.title} />
          </div>
        </div>

        {/* TEXT CARD */}
        <div className={`ls__cardWrap ${cardAnim}`}>
          <div className="ls__card">
            <div className="ls__cardTitle">{data.title}</div>
            <p className="ls__desc">{data.desc}</p>
          </div>
        </div>
      </div>

      {/* spacing connector for next section */}
      {index !== total - 1 ? <div className="ls__gap" aria-hidden="true" /> : null}
    </div>
  );
};

export default LoveStorySection;
