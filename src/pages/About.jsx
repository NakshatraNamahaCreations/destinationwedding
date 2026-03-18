// About.jsx
import React from "react";
import "./About.css";

import bannerImg from "../assets/bn1.jpg";
import g1 from "../assets/bn2.jpg";
import g2 from "../assets/bn3.jpg";
import FaqSectionAbout from "./FaqSectionAbout";
import leftCouple from "../assets/wed1.png";
import rightMandap from "../assets/wed2.png";
import { Helmet } from "react-helmet-async";

export default function About() {
  const highlights = [
    { k: "250+", v: "Weddings delivered" },
    { k: "30+", v: "Luxury venues" },
    { k: "4.9★", v: "Client rating" },
    { k: "24/7", v: "Guest concierge" },
  ];

  const steps = [
    {
      title: "Concept & Experience",
      desc: "Our journey starts with understanding your vibe – story, theme, guest experience, and function flow to deliver personalized wedding services with our wedding planning specialists at our destination wedding company.",
    },
    {
      title: "Venue & Vendor Curation",
      desc: "Our experienced wedding planning specialists at our destination wedding company curate premium venues and vendors, ensuring smooth and flawless wedding planning services for you.",
    },
    {
      title: "Design, Decor & Production",
      desc: "Our luxury wedding planners at our destination wedding company design and deliver each aspect of your wedding with the precision of a production, ensuring you receive the best wedding services.",
    },
    {
      title: "Hospitality & Execution",
      desc: "Our experienced wedding planning specialists at our destination wedding company deliver flawless execution and hospitality services, making your wedding experience with our wedding planners absolutely effortless for you.",
    },
  ];

  const attractions = [
    {
      title: "Accommodation ",
      desc: "We take care of guest accommodations and ensure a smooth check-in process for you with our destination wedding company.",
    },
    {
      title: "Styling & Dress Code",
      desc: "We create mood boards and define color schemes and dress code for you with our luxury wedding planners.",
    },
    {
      title: "Transfers & Parking",
      desc: "We take care of airport transfers and parking for you with our wedding planning specialists.",
    },
    {
      title: "Guest Concierge",
      desc: "We offer a helpline service and on-ground support for guests with our destination wedding company.",
    },
    {
      title: "Event Flow & Timelines",
      desc: "We create minute-by-minute itineraries for you with our wedding planning specialists.",
    },
    {
      title: "Premium Hospitality",
      desc: "We offer welcome kits, check-in desks, and other experiences beyond weddings for you with our destination wedding experts.",
    },
  ];

  return (
    <>

    <Helmet>
            <title>Destination Wedding Company | Crafted Weddings with Precision</title>
    
            <meta
              name="description"
              content="Find out more about our leading destination wedding company and our luxury wedding planners and personalized services."
            />
    
        
          </Helmet>


      {/* ===== SEPARATE BANNER SECTION ===== */}
      <header className="aboutBanner">
        <div className="aboutBanner__img">
          <img src={bannerImg} alt="About us banner" />
          <div className="aboutBanner__overlay" />
        </div>

        <div className="aboutBanner__content">
          <div className="aboutBanner__tag">ABOUT US</div>

          <h1 className="aboutBanner__title">
            Luxury destination weddings
            <br />
            crafted with calm precision  <br />
            <span > by Our Destination Wedding Company</span>

          </h1>

          <p className="aboutBanner__sub">
            Venue • Decor • Hospitality • Control-room execution
          </p>

          <div className="aboutBanner__ctaRow">
            <a className="aboutBanner__cta aboutBanner__cta--primary" href="/contact">
              Get a Proposal
            </a>
            <a className="aboutBanner__cta aboutBanner__cta--ghost" href="tel:+917605968434">
              Call Now
            </a>
          </div>
        </div>

        {/* quick stats */}
        <div className="aboutBanner__stats">
          {highlights.map((h) => (
            <div className="aboutBanner__stat" key={h.v}>
              <div className="aboutBanner__statK">{h.k}</div>
              <div className="aboutBanner__statV">{h.v}</div>
            </div>
          ))}
        </div>
      </header>

      {/* ===== MAIN ABOUT CONTENT ===== */}
      <section className="aboutPage">
        <div className="aboutPage__wrap">
          {/* ===== STORY + GALLERY (Premium split) ===== */}
          <div className="aboutStory">
            <div className="aboutStory__left">
              <div className="aboutStory__badge">Our Story</div>
              <h2 className="aboutStory__title">
                Calm planning. Bold design.
                <br />
                Luxury execution.
              </h2>
              <p className="aboutStory__desc">
               As a premier destination wedding planning company, we offer comprehensive wedding planning services from initial venue selection to final farewells. Our mission is simple: to craft unforgettable weddings that reflect your style and make lasting memories.
              </p>

              <div className="aboutStory__points">
                <div className="aboutStory__point">
                  <span className="aboutStory__tick">✓</span> Transparent budgets & timelines
                </div>
                <div className="aboutStory__point">
                  <span className="aboutStory__tick">✓</span> Premium vendor network
                </div>
                <div className="aboutStory__point">
                  <span className="aboutStory__tick">✓</span> Guest-first hospitality standards
                </div>
                <div className="aboutStory__point">
                  <span className="aboutStory__tick">✓</span> Dedicated on-ground team
                </div>
              </div>

              <div className="aboutStory__quote">
                <div className="aboutStory__quoteMark">“</div>
                <div className="aboutStory__quoteText">
                  The best weddings aren’t just events
                  <br />
                  they’re experiences your guests remember.
                </div>
                <div className="aboutStory__quoteBy">— Our Planning Philosophy</div>
              </div>
            </div>

            <div className="aboutStory__right">
              <div className="aboutGallery">
                <div className="aboutGallery__card">
                  <img src={g1} alt="Wedding moment" />
                </div>
                <div className="aboutGallery__card aboutGallery__card--tall">
                  <img src={g2} alt="Wedding decor" />
                </div>
              </div>

              <div className="aboutMiniCard">
                <div className="aboutMiniCard__top">
                  <div className="aboutMiniCard__pill">Signature Planning</div>
                  <div className="aboutMiniCard__title">End-to-end destination expertise</div>
                </div>
                <div className="aboutMiniCard__desc">
                  Venue, vendors, decor, hospitality, travel logistics, and flawless execution 
                  managed with calm control-room precision.
                </div>
              </div>
            </div>
          </div>

          {/* ===== HOW WE WORK ===== */}
          <div className="aboutSectionHead">
            <div className="aboutSectionHead__kicker">How We Work</div>
            <h3 className="aboutSectionHead__title">A Luxury Process by Our Destination Wedding Company with Control-Room Precision</h3>
          </div>

          <div className="aboutTimeline">
            {steps.map((s, idx) => (
              <div className="aboutTimeline__item" key={s.title}>
                <div className="aboutTimeline__left">
                  <div className="aboutTimeline__no">{String(idx + 1).padStart(2, "0")}</div>
                  <div className="aboutTimeline__line" />
                </div>

                <div className="aboutTimeline__card">
                  <div className="aboutTimeline__title">{s.title}</div>
                  <div className="aboutTimeline__desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* ===== EVENT ATTRACTIONS ===== */}
          <div className="aboutSectionHead aboutSectionHead--space">
            <div className="aboutSectionHead__kicker">Event Attractions</div>
            <h3 className="aboutSectionHead__title">
             Information that makes destination weddings effortless for you
            </h3>
            <p className="aboutSectionHead__sub">
              We offer customized wedding services that guarantee an enjoyable and memorable guest experience with details that showcase our expertise as a destination wedding company.
            </p>
          </div>

          <div className="aboutMasonry">
            {attractions.map((a, i) => (
              <div
                className={`aboutMasonry__card ${i % 3 === 0 ? "aboutMasonry__card--wide" : ""}`}
                key={a.title}
              >
                <div className="aboutMasonry__top">
                  <div className="aboutMasonry__pill">Signature</div>
                  <div className="aboutMasonry__title">{a.title}</div>
                </div>
                <div className="aboutMasonry__desc">{a.desc}</div>
              </div>
            ))}
          </div>



        </div>
      </section>
      <FaqSectionAbout/>

    </>
  );
}