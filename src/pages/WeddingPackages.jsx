import React, { useMemo, useState } from "react";
import "./WeddingPackages.css";

const WeddingPackages = () => {
  const [active, setActive] = useState("standard"); // default highlight

  const content = useMemo(() => {
    const inclusions = [
      "Ideal For",
      "Guest Count",
      "Wedding Duration",
      "Destination / Location",
      "Venue Selection & Booking",
      "Accommodation Management",
      "Wedding Decor & Styling",
      "Floral & Lighting Decor",
      "Photography",
      "Pre-Wedding Shoot",
      "Makeup & Styling",
      "Mehendi & Haldi Setup",
      "Entertainment",
      "Catering Coordination",
      "Invitations",
      "Guest Logistics",
      "Wedding Planning & Coordination",
      "On-Ground Management",
      "Customization Level",
    ];

    const plans = {
      basic: {
        title: "₹15 Lakh Package",
        label: "BASIC PACKAGE",
        desc: "Perfect for intimate wedding celebrations with essential premium support.",
        accent: "basic",
        items: [
          "Intimate wedding",
          "Up to 80 guests",
          "1 Day",
          "Budget-friendly destination",
          "Standard venue",
          "Guest coordination",
          "Elegant mandap & stage decor",
          "Basic floral & lighting",
          "1 Photographer (Wedding Day)",
          "Not listed",
          "Bride (1 look)",
          "Basic setup",
          "DJ",
          "Standard menu planning",
          "Digital invites",
          "Basic coordination",
          "Dedicated planner",
          "Event-day support",
          "Limited",
        ],
      },
      standard: {
        title: "₹30 Lakh Package",
        label: "STANDARD PACKAGE",
        desc: "Most popular choice for elegant mid-size celebrations with premium upgrades.",
        accent: "standard",
        popular: true,
        items: [
          "Elegant mid-size celebration",
          "Up to 150 guests",
          "2 Days",
          "Premium destination",
          "Premium venue",
          "Room blocking & coordination",
          "Theme-based decor",
          "Premium florals & enhanced lighting",
          "Photo + Video team",
          "Local shoot",
          "Bride (2 looks)",
          "Decor + artists",
          "DJ + Live Music",
          "Multi-cuisine planning",
          "Premium e-invites",
          "Airport & local transfers",
          "Planning + execution team",
          "Multi-day coordination",
          "Moderate",
        ],
      },
      luxury: {
        title: "₹40 Lakh Package",
        label: "LUXURY PACKAGE",
        desc: "Designed for luxury multi-day weddings with white-glove end-to-end execution.",
        accent: "luxury",
        items: [
          "Luxury multi-day wedding",
          "Up to 250 guests",
          "3 Days",
          "Luxury destination",
          "Luxury resort / palace",
          "Luxury room planning & upgrades",
          "Signature luxury decor",
          "Designer florals & architectural lighting",
          "Premium photo & cinematic film",
          "Destination pre-wedding shoot",
          "Bride + family styling",
          "Luxury themed setups",
          "Live band + Dance performances",
          "Curated gourmet menus",
          "E-invites + wedding stationery",
          "End-to-end guest management",
          "Full-scale planning team",
          "White-glove execution",
          "Fully customized",
        ],
      },
    };

    // build table rows
    const rows = inclusions.map((label, idx) => ({
      label,
      basic: plans.basic.items[idx],
      standard: plans.standard.items[idx],
      luxury: plans.luxury.items[idx],
    }));

    return { inclusions, plans, rows };
  }, []);

  const onChoose = (key) => {
    try {
      setActive(key);
      // Replace this with your navigation / modal / whatsapp
      // alert(`Selected: ${content.plans[key].title}`);
    } catch (e) {}
  };

  return (
    <section className="pkg">
      <div className="pkg__container">
        {/* Heading */}
        <div className="pkg__head">
          <div className="pkg__script">Choose Yours</div>
          <h2 className="pkg__title">WEDDING PACKAGES</h2>
          <div className="pkg__divider" />
          <p className="pkg__sub">
            Compare inclusions across packages and choose the perfect destination wedding plan.
          </p>
        </div>

        {/* Cards */}
        <div className="pkg__cards">
          {Object.entries(content.plans).map(([key, p]) => (
            <button
              key={key}
              type="button"
              className={`pkg__card pkg__card--${p.accent} ${
                active === key ? "isActive" : ""
              }`}
              onClick={() => onChoose(key)}
            >
              {p.popular && <div className="pkg__badge"></div>}

              <div className="pkg__label">{p.label}</div>
              <div className="pkg__price">{p.title}</div>

              <div className="pkg__orn" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <p className="pkg__desc">{p.desc}</p>

              <div className="pkg__quick">
                <div className="pkg__quickItem">
                  <div className="pkg__quickK">Ideal for</div>
                  <div className="pkg__quickV">{p.items[0]}</div>
                </div>
                <div className="pkg__quickItem">
                  <div className="pkg__quickK">Guests</div>
                  <div className="pkg__quickV">{p.items[1]}</div>
                </div>
                <div className="pkg__quickItem">
                  <div className="pkg__quickK">Duration</div>
                  <div className="pkg__quickV">{p.items[2]}</div>
                </div>
              </div>

              <div className="pkg__cta">Choose Plan</div>
            </button>
          ))}
        </div>

        {/* Comparison */}
        <div className="pkg__compare">
          <div className="pkg__compareTop">
            <div className="pkg__compareTitle">Inclusions Comparison</div>
            <div className="pkg__hint">Tip: Scroll table on mobile →</div>
          </div>

          <div className="pkg__tableWrap">
            <div className="pkg__table">
              {/* Header row */}
              <div className="pkg__thead">
                <div className="pkg__th pkg__th--left">Inclusions</div>
                <div className={`pkg__th ${active === "basic" ? "isHL" : ""}`}>
                  ₹15 Lakh
                </div>
                <div className={`pkg__th ${active === "standard" ? "isHL" : ""}`}>
                  ₹30 Lakh
                </div>
                <div className={`pkg__th ${active === "luxury" ? "isHL" : ""}`}>
                  ₹40 Lakh
                </div>
              </div>

              {/* Body rows */}
              {content.rows.map((r, idx) => (
                <div
                  key={r.label}
                  className={`pkg__tr ${idx % 2 === 0 ? "isAlt" : ""}`}
                >
                  <div className="pkg__td pkg__td--left">{r.label}</div>

                  <div className={`pkg__td ${active === "basic" ? "isHL" : ""}`}>
                    <span className="pkg__pill pkg__pill--basic">{r.basic}</span>
                  </div>

                  <div className={`pkg__td ${active === "standard" ? "isHL" : ""}`}>
                    <span className="pkg__pill pkg__pill--standard">{r.standard}</span>
                  </div>

                  <div className={`pkg__td ${active === "luxury" ? "isHL" : ""}`}>
                    <span className="pkg__pill pkg__pill--luxury">{r.luxury}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom buttons */}
          <div className="pkg__actions">
            <button type="button" className="pkg__btn" onClick={() => onChoose("basic")}>
              Select ₹15 Lakh
            </button>
            <button
              type="button"
              className="pkg__btn pkg__btn--solid"
              onClick={() => onChoose("standard")}
            >
              Select ₹30 Lakh
            </button>
            <button type="button" className="pkg__btn" onClick={() => onChoose("luxury")}>
              Select ₹40 Lakh
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingPackages;
