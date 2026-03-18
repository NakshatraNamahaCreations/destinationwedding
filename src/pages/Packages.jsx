// src/pages/Packages.jsx
import React, { useMemo, useState } from "react";
import "./Packages.css";

import heroImg from "../assets/bn2.jpg";
import p1 from "../assets/bn1.jpg";
import p2 from "../assets/bn2.jpg";
import p3 from "../assets/bn3.jpg";
import { Helmet } from "react-helmet-async";
import FaqSectionPackages from "./FaqSectionPackages";
import leftCouple from "../assets/wed1.png";
import rightMandap from "../assets/wed2.png";
import { Link } from "react-router-dom";

export default function Packages() {
  const packages = [
    {
      id: "signature",
      name: "Signature",
      price: "₹15L+",
      subtitle: " Intimate luxury • 150+ guests • 1 Night Celebration",
      tone: "Essential luxury planning with refined styling and smooth coordination for a seamless single-night celebration, created by an experienced destination wedding planner in Bangalore.",
      badge: "Best Value",
      cover: p1,
      highlights: [
         "Photography Included",
        "Venue shortlist + negotiation",
        "Moodboard & styling direction",
        "Vendor curation + management",
        "Guest hospitality & rooming list support",
        "Detailed 1-Night timeline + on-ground coordination",
      ],
      deliverables: [
        "Venue contracts & structured planning",
        "Budget mapping & vendor follow-ups",
        "Hospitality desk & check-in support",
        "Run-of-show + team briefing",
        "Decor supervision + Photography",
      ],
    },
    {
      id: "royal",
      name: "Royal",
      price: "₹30L+",
      subtitle: "Elegant Premium • 250+ guests • 1 Night Celebration",
      tone: "Upgraded decor, structured logistics planning, and a dedicated control room concept for a smooth 1-Night celebration, led by an experienced destination wedding planner based in Bangalore.",
      badge: "Most Popular",
      cover: p2,
      highlights: [
         "Photography Included",
        "Creative concept + event storytelling",
        "Enhanced decor + production planning",
        "Airport pickups + transfers plan",
        "Dedicated project manager",
        "1 Night on-ground execution crew",
      ],
      deliverables: [
        "Everything in Signature",
        "Transport flow & guest arrivals",
        "Vendor SLA & time blocks",
        "Stage & lighting direction + Photography",
        "Bride & groom styling assistance",
      ],
    },
    {
      id: "imperial",
      name: "Imperial",
      price: "₹40L+",
      subtitle: "Ultra-luxury • 350+ guests • 1 Night Celebration",
      tone: "Full-scale luxury production with concierge hospitality and multi-team execution, provided by a trusted destination wedding planner in Bangalore.",
      badge: "Ultra Luxury",
      cover: p3,
      highlights: [
        "Photography Included",
        "Full luxury production + design control",
        "VIP concierge + itinerary design",
        "Multi-team on-ground operations",
        "Rehearsals + risk management",
        "High-end hospitality standards",
      ],
      deliverables: [
        "Everything in Royal",
        "VIP handling + concierge desk + Photography",
        "Experience design + events + guest flow",
        "Rehearsals + contingency planning",
        "On-ground night control room",
      ],
    },
  ];

  const [activeId, setActiveId] = useState("royal");
  const active = useMemo(
    () => packages.find((p) => p.id === activeId),
    [activeId, packages]
  );


  return (
  <>

              <Helmet>
                  <title>Destination Wedding Packages | Custom Plans & Affordable Pricing</title>
          
                  <meta
                    name="description"
                    content="Find out about our premium wedding packages - Signature, Royal & Imperial options. Tailored plans, luxury venues, and cost options."
                  />
          
               </Helmet>
  
  <div className="pkLux">
      {/* ===== HERO ===== */}
      <header className="pkLuxHero">
        <div className="pkLuxHero__media">
          <img src={heroImg} alt="Destination wedding packages" />
          <div className="pkLuxHero__shade" />
        </div>

        <div className="pkLuxHero__wrap">
          <div className="pkLuxHero__topline">
            <span className="pkLuxKicker">Wedding Packages</span>
            <span className="pkLuxDot" />
            <span className="pkLuxMiniText">Destination • Luxury • Hospitality</span>
          </div>

          <h1 className="pkLuxHero__title">
            Destination Wedding Packages : 
            <br />
            <span>Designed with restraint. Executed with precision.</span>
          </h1>

          <p className="pkLuxHero__sub">
           Our destination wedding packages are designed with restraint and executed with precision, ensuring they are balanced with transparent destination wedding costs, whether you want an ultra-luxury destination wedding or an affordable destination wedding.
          </p>

          <div className="pkLuxHero__cta">
            <Link className="pkLuxBtn pkLuxBtn--primary" to="/contact">
              Request proposal
            </Link>
            <a className="pkLuxBtn pkLuxBtn--line" href="tel:+917605968434">
              Call planner
            </a>
          </div>

          <div className="pkLuxHero__meta">
            <div className="pkLuxMeta">
              <div className="pkLuxMeta__n">250+</div>
              <div className="pkLuxMeta__t">Weddings delivered</div>
            </div>
            <div className="pkLuxMeta">
              <div className="pkLuxMeta__n">30+</div>
              <div className="pkLuxMeta__t">Luxury venues</div>
            </div>
            <div className="pkLuxMeta">
              <div className="pkLuxMeta__n">4.9★</div>
              <div className="pkLuxMeta__t">Client rating</div>
            </div>
          </div>
        </div>
      </header>

      {/* ===== BODY ===== */}
      <section className="pkLuxBody">
        <div className="pkLuxWrap">
          <div className="pkLuxGrid">
            {/* LEFT: Sticky selector */}
            <aside className="pkLuxSide">
              <div className="pkLuxSide__card">
                <div className="pkLuxSide__head">
                  <div className="pkLuxSide__kicker">Select Tier</div>
                  <div className="pkLuxSide__hint">Tap to preview details</div>
                </div>

                <div className="pkLuxTiers">
                  {packages.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`pkLuxTier ${activeId === p.id ? "is-active" : ""}`}
                      onClick={() => setActiveId(p.id)}
                    >
                      <div className="pkLuxTier__row">
                        <div className="pkLuxTier__name">{p.name}</div>
                        <div className="pkLuxTier__price">{p.price}</div>
                      </div>
                      <div className="pkLuxTier__sub">{p.subtitle}</div>
                      <div className="pkLuxTier__badge">{p.badge}</div>
                    </button>
                  ))}
                </div>

                <div className="pkLuxSide__note">
                  Pricing is indicative. Final quote depends on destination, venue category,
                  guest count, decor level, and logistics.
                </div>

                <div className="pkLuxSide__actions">
                  <Link className="pkLuxBtn pkLuxBtn--primary pkLuxBtn--full" to="/contact">
                    Get exact quote
                  </Link>
                  <a className="pkLuxBtn pkLuxBtn--ghost pkLuxBtn--full" href="tel:+917605968434">
                    Talk to us
                  </a>
                </div>
              </div>
            </aside>

            {/* RIGHT: Editorial package view */}
            <main className="pkLuxMain">
              <div className="pkLuxPanel">
                <div className="pkLuxCover">
                  <img src={active.cover} alt={active.name} />
                  <div className="pkLuxCover__shade" />

                  <div className="pkLuxCover__label">
                    <div className="pkLuxTag">{active.badge}</div>
                    <div className="pkLuxCover__name">{active.name}</div>
                    <div className="pkLuxCover__subtitle">{active.subtitle}</div>
                  </div>
                </div>

                <div className="pkLuxContent">
                  <div className="pkLuxHeader">
                    

                    <div className="pkLuxChips">
                      <div className="pkLuxChip">Scope clarity</div>
                      <div className="pkLuxChip">Vendor control</div>
                      <div className="pkLuxChip">Hospitality ops(1 Night)</div>
                    </div>
                    
                  </div>
                  <div>
                      <div className="pkLuxPrice">{active.price}</div>
                      <div className="pkLuxTone">{active.tone}</div>
                    </div>

                  <div className="pkLuxDivider" />

                  <section className="pkLuxSection">
                    <div className="pkLuxSection__head">
                      <h3>Highlights</h3>
                      <p>What you get as standard in this tier.</p>
                    </div>

                    <div className="pkLuxList">
                      {active.highlights.map((x) => (
                        <div className="pkLuxItem" key={x}>
                          <span className="pkLuxMark" />
                          <span>{x}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="pkLuxDivider" />

                  <section className="pkLuxSection">
                    <div className="pkLuxSection__head">
                      <h3>Deliverables</h3>
                      <p>Key outputs your team receives.</p>
                    </div>

                    <div className="pkLuxPills">
                      {active.deliverables.map((x) => (
                        <div className="pkLuxPill" key={x}>
                          {x}
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="pkLuxDivider" />

                  <section className="pkLuxSection">
                    <div className="pkLuxSection__head">
                      <h3>Comparison</h3>
                      <p>Clear tier separation across scope.</p>
                    </div>

                    <div className="pkLuxTable">
                      <div className="pkLuxRow pkLuxRow--head">
                        <div className="pkLuxCell pkLuxCell--feat">Feature</div>
                        <div className="pkLuxCell">Signature</div>
                        <div className="pkLuxCell">Royal</div>
                        <div className="pkLuxCell">Imperial</div>
                      </div>

                      {[
                        ["Photography", "✓", "✓", "✓"],
                        ["Venue negotiation & contracts", "✓", "✓", "✓"],
                        ["Moodboard + theme direction", "✓", "✓", "✓"],
                        ["Vendor curation + management", "✓", "✓", "✓"],
                        ["Timeline + run-of-show control",  "✓(1 Night)", "✓ (1 Night)", "✓(1 Night)"],
                        ["Transport + arrivals planning", "—", "✓", "✓"],
                        ["Enhanced decor + lighting direction", "—", "✓", "✓"],
                        ["Control room + execution crew", "—", "✓", "✓"],
                        ["VIP concierge + itinerary design", "—", "—", "✓"],
                        ["Rehearsals + risk management", "—", "—", "✓"],
                      ].map((r) => (
                        <div className="pkLuxRow" key={r[0]}>
                          <div className="pkLuxCell pkLuxCell--feat">{r[0]}</div>
                          <div className="pkLuxCell">{r[1]}</div>
<div className="pkLuxCell">{r[2]}</div>
<div className="pkLuxCell">{r[3]}</div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>

              <div className="pkLuxFooterCta">
                <div>
                  <div className="pkLuxFooterCta__k">Next step</div>
                  <div className="pkLuxFooterCta__t">
                   Share your destination + guest count to explore our exclusive destination wedding packages tailored to your celebration.
                  </div>
                  <div className="pkLuxFooterCta__s">
                  We will reply with a curated venue shortlist and estimate range.
                  </div>
                </div>

                <div className="pkLuxFooterCta__actions">
                  <Link className="pkLuxBtn pkLuxBtn--primary" to="/contact">
                    Request proposal
                  </Link>
                  <a className="pkLuxBtn pkLuxBtn--ghost" href="tel:+917605968434">
                    Call planner
                  </a>
                </div>
              </div>
            </main>
          </div>
        </div>
      </section>
    </div>
            <FaqSectionPackages/>

            
                 
    </>
  );
}