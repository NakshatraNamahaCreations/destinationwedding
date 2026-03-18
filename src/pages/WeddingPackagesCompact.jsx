// WeddingPackagesCompact.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./WeddingPackagesCompact.css";
import WeddingPopupForm from "./WeddingPopupForm";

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

const WeddingPackagesCompact = () => {
  const [active, setActive] = useState("standard");
  const { ref, inView } = useInViewOnce();
const [showPopup, setShowPopup] = useState(false);
const [selectedPackage, setSelectedPackage] = useState("");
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
        title: "₹15 Lakh",
        label: "BASIC PACKAGE",
        icon: "🎂",
        items: [
          "Intimate wedding",
          "150+ guests",
          "1 Night",
          "Budget-friendly destination",
          "Standard venue",
          "Guest coordination",
          "Elegant decor & stage decor",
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
          "Photography Included",
          "Limited",
           
        ],
      },
      standard: {
        title: "₹30 Lakh",
        label: "STANDARD PACKAGE",
        popular: true,
        icon: "💍",
        items: [
          "Elegant mid-size celebration",
           "250+ guests",
          "1 Night",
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
         "Photography Included",
          "Moderate",
        ],
      },
      luxury: {
        title: "₹40 Lakh",
        label: "LUXURY PACKAGE",
        icon: "🎉",
        items: [
          "Luxury multi-day wedding",
           "350+ guests",
          "1 Night",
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
          "Photography Included",
          "Fully customized",
        ],
      },
    };

    const rows = inclusions.map((label, idx) => ({
      label,
      basic: plans.basic.items[idx],
      standard: plans.standard.items[idx],
      luxury: plans.luxury.items[idx],
    }));

    return { rows, plans };
  }, []);

const handleChoose = (key) => {
  try {
    setActive(key);
    setSelectedPackage(key);
    setShowPopup(true);
  } catch (e) {
    console.error(e);
  }
};

  return (
    <section ref={ref} className={`wpc3 ${inView ? "is-in" : ""}`} id="packages">
      <div className="wpc3__container">
        {/* Header */}
        <div className="wpc3__head">
          <div className="wpc3__kicker">CHOOSE THE RIGHT PACKAGE</div>
          <h2 className="wpc3__title">Reasonable Pricing, Premium Planning</h2>
          <p className="wpc3__sub">
            Compare packages and pick the perfect plan for your destination wedding with your trusted Destination Wedding Planner designed with clarity, elegance, and flexibility.
          </p>
          <div className="wpc3__line" />
        </div>

        {/* Cards */}
        <div className="wpc3__cards">
          {Object.entries(content.plans).map(([key, p], idx) => (
            <button
              key={key}
              type="button"
              className={`wpc3__card ${active === key ? "isActive" : ""}`}
              onClick={() => handleChoose(key)}
              style={{ ["--d"]: `${idx * 110}ms` }}
            >
              {/* top accent */}
             

              <div className="wpc3__cardTop">
                <div>
                  <div className="wpc3__label">{p.label}</div>
                  <div className="wpc3__price">{p.title}</div>
                  <div className="wpc3__mini">
                    Starting package • Custom add-ons available
                  </div>
                </div>

                <div className="wpc3__icon" aria-hidden="true">
                  <span className="wpc3__iconInner">{p.icon}</span>
                </div>
              </div>

              <div className="wpc3__thinLine" />

              <ul className="wpc3__bullets">
                <li>
                  <span className="wpc3__dot" /> {p.items[0]}
                </li>
                <li>
                  <span className="wpc3__dot" /> {p.items[1]}
                </li>
                <li>
                  <span className="wpc3__dot" /> {p.items[2]}
                </li>
                <li>
                  <span className="wpc3__dot" /> {p.items[3]}
                </li>
                <li>
                  <span className="wpc3__dot" /> {p.items[6]}
                </li>
                <li>
                  <span className="wpc3__dot" /> {p.items[16]}
                </li>
                <li>
                  <span className="wpc3__dot" /> {p.items[17]}
                </li>
              </ul>

              <div
  className="wpc3__btnRow"
  onClick={(e) => {
    e.stopPropagation(); // prevent parent card click
    setSelectedPackage(p.label); // send package name
    setShowPopup(true); // open popup
  }}
>
  <span className="wpc3__btnText">Get This Package</span>

  <span className="wpc3__btnArrow" aria-hidden="true">
    →
  </span>

  <span className="wpc3__btnShine" aria-hidden="true" />
</div>

              <span className="wpc3__shine" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {/* subtle blobs (premium) */}
      <div className="wpc3__blob wpc3__blob--a" aria-hidden="true" />
      <div className="wpc3__blob wpc3__blob--b" aria-hidden="true" />

      <WeddingPopupForm
  showPopup={showPopup}
  setShowPopup={setShowPopup}
  selectedPackage={selectedPackage}
/>
    </section>

    
  );
};

export default WeddingPackagesCompact;
