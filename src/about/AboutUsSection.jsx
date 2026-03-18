// src/pages/AboutUsSection.jsx
import React from "react";
import "./AboutUsSection.css";

// ✅ Replace these with your real images
import coupleImg from "../assets/couple.jpg"; 
import founder1 from "../assets/founder1.jpg"; // optional
import founder2 from "../assets/founder2.jpg"; 
import { Link } from "react-router-dom";

export default function AboutUsSection() {

  return (
    <section id="about" className="ourStory">
      <div className="ourStory__wrap">
        {/* Title */}
        <div className="ourStory__title">
          <div className="ourStory__kicker">DESTINATION WEDDING PLANNERS</div>
          <h2>Our Story</h2>
          <p>
            Luxury weddings crafted with calm precision—curated venues, refined decor,
            flawless hospitality, and unforgettable guest experiences.
          </p>
        </div>

        {/* Main layout */}
        <div className="ourStory__grid">
          {/* Left card */}
          <article className="ourStory__card ourStory__card--left">
            <h3>Our Promise</h3>
            <div className="ourStory__line" />
            <p>
              From the first shortlist to the final farewell, we deliver an end-to-end
              destination wedding experience with premium styling, strict timelines,
              and thoughtful planning.
            </p>

            <div className="ourStory__mini">
              <span>•</span> Venue scouting & negotiation
            </div>
            <div className="ourStory__mini">
              <span>•</span> Decor, production & styling
            </div>
            <div className="ourStory__mini">
              <span>•</span> Hospitality & guest management
            </div>

            <div className="ourStory__social">
              <a href="#" aria-label="Instagram">⌁</a>
              <a href="#" aria-label="Facebook">⌁</a>
              <a href="#" aria-label="Pinterest">⌁</a>
            </div>
          </article>

          {/* Center circle image */}
          <div className="ourStory__center">
            <div className="ourStory__circle">
              <img src={coupleImg} alt="Destination Wedding Couple" />
            </div>
          </div>

          {/* Right card */}
          <article className="ourStory__card ourStory__card--right">
            <h3>How We Work</h3>
            <div className="ourStory__line" />
            <p>
              We design your wedding like a luxury production—concept first, then the
              best vendors, then flawless execution with on-ground coordination.
            </p>

            <div className="ourStory__mini">
              <span>•</span> Theme & moodboard creation
            </div>
            <div className="ourStory__mini">
              <span>•</span> Vendor curation & budgets
            </div>
            <div className="ourStory__mini">
              <span>•</span> Day-of execution & control room
            </div>

            <div className="ourStory__social">
              <a href="#" aria-label="Instagram">⌁</a>
              <a href="#" aria-label="Facebook">⌁</a>
              <a href="#" aria-label="Pinterest">⌁</a>
            </div>
          </article>
        </div>

        {/* ✅ EXTRA LUXURY BLOCK (added) */}
        <div className="ourStory__extra">
          <div className="ourStory__extraLeft">
            <div className="ourStory__badge">LUXURY • TRUST • DETAIL</div>
            <h3>We plan weddings that feel effortless—and look extraordinary.</h3>
            <p>
              Our team handles every moving part—from guest logistics to premium decor—
              so you can be present for the moments that matter.
            </p>

            <div className="ourStory__bullets">
              <div className="ourStory__bullet">✓ Transparent planning & budgets</div>
              <div className="ourStory__bullet">✓ Premium vendor network</div>
              <div className="ourStory__bullet">✓ Dedicated on-ground team</div>
              <div className="ourStory__bullet">✓ Luxury hospitality standards</div>
            </div>

            <div className="ourStory__ctaRow">
              <Link className="ourStory__cta ourStory__cta--primary" to="/contact">
                Contact Us
              </Link>
              <a className="ourStory__cta ourStory__cta--ghost" href="tel:+917605968434">
                Call Now
              </a>
            </div>
          </div>

          <div className="ourStory__extraRight">
            <div className="ourStory__statCard">
              <div className="ourStory__statNum">250+</div>
              <div className="ourStory__statTxt">Weddings delivered</div>
            </div>
            <div className="ourStory__statCard">
              <div className="ourStory__statNum">30+</div>
              <div className="ourStory__statTxt">Luxury venues</div>
            </div>
            <div className="ourStory__statCard">
              <div className="ourStory__statNum">4.9★</div>
              <div className="ourStory__statTxt">Client rating</div>
            </div>
          </div>
        </div>

        {/* Optional founder row (if you want) */}
        <div className="ourStory__founders">
          <div className="ourStory__founder">
            <img src={founder1} alt="Founder" />
            <div>
              <div className="ourStory__founderName">Lead Planner</div>
              <div className="ourStory__founderRole">Luxury Weddings</div>
            </div>
          </div>
          <div className="ourStory__founder">
            <img src={founder2} alt="Co-Founder" />
            <div>
              <div className="ourStory__founderName">Production Head</div>
              <div className="ourStory__founderRole">Decor & Execution</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}