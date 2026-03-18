import React, { useState } from "react";
import "./DestinationAbout.css";

const DestinationAbout = () => {
  const [open, setOpen] = useState({
    about: false,
    who: false,
    why: false,
  });

  const toggle = (key) => {
    try {
      setOpen((prev) => ({ ...prev, [key]: !prev[key] }));
    } catch (e) {}
  };

  const splitText = (text, limit = 185) => {
    if (!text) return { short: "", rest: "" };
    if (text.length <= limit) return { short: text, rest: "" };
    return { short: text.slice(0, limit).trim() + "...", rest: text.slice(limit).trim() };
  };

  const aboutText =
    "We help couples turn their dream destination wedding into a beautiful, joyful reality anywhere in India. From the first idea to the final farewell, we design weddings that feel personal, well-planned, and affordable while staying comfortably within budget. Our promise is simple: to make your destination wedding smooth, stress-free, and truly unforgettable.";

  const whoText =
    "We’re a passionate team of wedding planners who genuinely care about your story. We believe no two weddings should feel the same. That’s why we take the time to understand what matters most to you, your vision, your guest list, and your budget. And then handle everything, from finding the perfect venue to managing every moment of the celebration on ground.";

  const whyText =
    "We’ve seen how exciting yet overwhelming destination wedding planning can feel, especially when costs aren’t clear and decisions pile up quickly. We started this journey to make destination weddings simpler, more transparent, and more affordable, without ever compromising on beauty, warmth, or celebration.";

  const about = splitText(aboutText, 190);
  const who = splitText(whoText, 190);
  const why = splitText(whyText, 190);

  return (
    <section className="dab">
      <div className="dab__container">
        {/* Header */}
        <div className="dab__head">
          <div className="dab__script">Our Story</div>
          <h2 className="dab__title">Destination Weddings, Made Easy</h2>
          <div className="dab__line" />
          <p className="dab__sub">
            Elegant planning, transparent pricing, and unforgettable experiences across India.
          </p>
        </div>

        <div className="dab__grid">
          {/* LEFT: Image Collage */}
          <div className="dab__left">
            <div className="dab__collage">
              <div className="dab__img dab__img--big">
                <img
                  src="https://images.pexels.com/photos/1488311/pexels-photo-1488311.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Destination wedding"
                />
              </div>

              <div className="dab__img dab__img--small">
                <img
                  src="https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Wedding decor"
                />
              </div>

              <div className="dab__img dab__img--mid">
                <img
                  src="https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Wedding couple"
                />
              </div>

              {/* Floating stats cards */}
              <div className="dab__float dab__float--one">
                <div className="dab__floatNum">250+</div>
                <div className="dab__floatTxt">Weddings Planned</div>
              </div>

              <div className="dab__float dab__float--two">
                <div className="dab__floatNum">6–9</div>
                <div className="dab__floatTxt">Months Ideal Booking</div>
              </div>

              <div className="dab__float dab__float--three">
                <div className="dab__floatNum">Pan-India</div>
                <div className="dab__floatTxt">Destination Support</div>
              </div>
            </div>
          </div>

          {/* RIGHT: Content blocks */}
          <div className="dab__right">
            {/* Card wrapper */}
            <div className="dab__card">
              <Block
                title="About Destination Weddings"
                badge="01"
                shortText={about.short}
                restText={about.rest}
                isOpen={open.about}
                onToggle={() => toggle("about")}
              />
              <Block
                title="Who We Are"
                badge="02"
                shortText={who.short}
                restText={who.rest}
                isOpen={open.who}
                onToggle={() => toggle("who")}
              />
              <Block
                title="Why We Started"
                badge="03"
                shortText={why.short}
                restText={why.rest}
                isOpen={open.why}
                onToggle={() => toggle("why")}
              />

              <div className="dab__actions">
                <a className="dab__btn dab__btn--solid" href="/contact">
                  Get a Free Consultation
                </a>
                <a className="dab__btn dab__btn--ghost" href="/services">
                  View Services
                </a>
              </div>

              <div className="dab__note">
                We keep everything clear — inclusions, budget planning, and on-ground coordination.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Block = ({ title, badge, shortText, restText, isOpen, onToggle }) => {
  return (
    <div className={`dab__block ${isOpen ? "isOpen" : ""}`}>
      <div className="dab__blockTop">
        <div className="dab__badge">{badge}</div>
        <div className="dab__blockTitle">{title}</div>

        <button type="button" className="dab__toggle" onClick={onToggle}>
          {isOpen ? "Show Less" : "Read More"}
        </button>
      </div>

      <div className="dab__text">
        {isOpen ? (
          <>
            {shortText.replace("...", "")}
            {restText ? " " + restText : ""}
          </>
        ) : (
          shortText
        )}
      </div>

      <div className="dab__divider" />
    </div>
  );
};

export default DestinationAbout;
