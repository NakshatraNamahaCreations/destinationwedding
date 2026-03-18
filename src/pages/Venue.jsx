// Venue.jsx
import React, { useMemo, useState } from "react";
import "./Venue.css";
import WeddingPopupForm from "./WeddingPopupForm";
// ✅ Replace with your real venue images
import v1 from "../assets/venue1.jpg";
import v2 from "../assets/venue2.jpg";
import v3 from "../assets/venue3.jpg";
import v4 from "../assets/venue4.jpg";
import v5 from "../assets/venue5.jpg";
import v6 from "../assets/venue6.jpg";
import FaqSectionVenue from "./FaqSectionVenue";
import leftCouple from "../assets/wed1.png";
import rightMandap from "../assets/wed2.png";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function Venue() {

  const [showPopup, setShowPopup] = useState(false);

  const venues = [
    {
      id: 1,
      name: "Palace Garden Resort",
      location: "Mysore, Karnataka",
      type: "Palace",
      vibe: ["Royal", "Luxury"],
      guests: 350,
      price: "₹18L - ₹35L",
      rating: 4.9,
      tags: ["Lake View", "Indoor + Outdoor", "5-Star"],
      cover: v1,
      gallery: [v1, v2, v3],
      about:
        "A royal property with grand lawns, heritage architecture, and high-end hospitality—perfect for a luxury multi-day wedding.",
      bestFor: ["Sangeet", "Wedding", "Reception"],
      highlights: ["Lake-side mandap", "Royal suites", "Luxury banquet"],
    },
    {
      id: 2,
      name: "Beachside Luxury Retreat",
      location: "Goa",
      type: "Beach",
      vibe: ["Beach", "Modern"],
      guests: 250,
      price: "₹15L - ₹30L",
      rating: 4.8,
      tags: ["Beach Venue", "Sunset", "Private Villas"],
      cover: v2,
      gallery: [v2, v3, v1],
      about:
        "Private beach access, sunset ceremonies, and elegant styling possibilities with premium villas and curated culinary options.",
      bestFor: ["Haldi", "Mehendi", "Wedding"],
      highlights: ["Beach mandap", "Private villas", "Sunset view"],
    },
    {
      id: 3,
      name: "Heritage Fort Courtyard",
      location: "Ooty, Tamilnadu",
      type: "Fort",
      vibe: ["Royal", "Heritage"],
      guests: 500,
      price: "₹22L - ₹45L",
      rating: 4.9,
      tags: ["Heritage", "Massive Courtyard", "Iconic"],
      cover: v3,
      gallery: [v3, v2, v1],
      about:
        "A statement venue with an iconic courtyard and heritage rooms. Best suited for large guest lists and royal themes.",
      bestFor: ["Sangeet", "Wedding", "Reception"],
      highlights: ["Fort courtyard", "Heritage rooms", "Grand entry"],
    },
    {
      id: 4,
      name: "Hilltop Boutique Resort",
      location: "Coorg, Karnataka",
      type: "Resort",
      vibe: ["Nature", "Minimal"],
      guests: 180,
      price: "₹10L - ₹22L",
      rating: 4.7,
      tags: ["Hills", "Boutique", "Intimate"],
      cover: v4,
      gallery: [v4, v5, v6],
      about:
        "Intimate destination wedding setup with lush views and calm vibes—ideal for smaller guest counts and minimal luxury styling.",
      bestFor: ["Mehendi", "Wedding"],
      highlights: ["Hilltop lawns", "Boutique rooms", "Nature views"],
    },
    {
      id: 5,
      name: "Modern 5-Star Banquet",
      location: "Bengaluru, Karnataka",
      type: "Hotel",
      vibe: ["Modern", "Luxury"],
      guests: 600,
      price: "₹20L - ₹50L",
      rating: 4.8,
      tags: ["5-Star", "Banquet", "City Luxury"],
      cover: v5,
      gallery: [v5, v6, v4],
      about:
        "Premium banquets, large capacity, flawless service, and city accessibility—perfect for big receptions and sangeets.",
      bestFor: ["Sangeet", "Reception"],
      highlights: ["Huge banquet", "Top catering", "City access"],
    },
    {
      id: 6,
      name: "Lakeside Lawn & Villa",
      location: "Alleppey, Kerala",
      type: "Lake",
      vibe: ["Nature", "Beach"],
      guests: 220,
      price: "₹12L - ₹28L",
      rating: 4.8,
      tags: ["Lakeside", "Lawn", "Boathouse"],
      cover: v6,
      gallery: [v6, v5, v4],
      about:
        "Lakeside wedding aesthetics, dreamy lawns, and Kerala hospitality—ideal for scenic ceremonies and warm celebrations.",
      bestFor: ["Haldi", "Wedding", "Reception"],
      highlights: ["Lakeside lawn", "Boathouse entry", "Scenic views"],
    },
  ];

  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [vibe, setVibe] = useState("All");
  const [sort, setSort] = useState("Recommended");
  const [selected, setSelected] = useState(null);

  const typeOptions = ["All", "Palace", "Beach", "Fort", "Resort", "Hotel", "Lake"];
  const vibeOptions = ["All", "Royal", "Luxury", "Modern", "Nature", "Heritage", "Beach", "Minimal"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let data = venues.filter((v) => {
      const matchesQuery =
        !q || v.name.toLowerCase().includes(q) || v.location.toLowerCase().includes(q);

      const matchesType = type === "All" || v.type === type;
      const matchesVibe = vibe === "All" || v.vibe.includes(vibe);

      return matchesQuery && matchesType && matchesVibe;
    });

    if (sort === "Rating") data.sort((a, b) => b.rating - a.rating);
    if (sort === "Guests") data.sort((a, b) => b.guests - a.guests);
    if (sort === "Recommended") data.sort((a, b) => b.rating - a.rating); // simple default

    return data;
  }, [venues, query, type, vibe, sort]);

  const openVenue = (v) => setSelected(v);
  const closeVenue = () => setSelected(null);

  return (
    <>

    <Helmet>
                <title>Destination Wedding Venues | Iconic Locations for Your Wedding</title>
        
                <meta
                  name="description"
                  content="Discover top destination wedding venues including palaces, beaches, and luxury resorts. Curated options for unforgettable weddings and experiences."
                />
        
            
              </Helmet>


    <div className="venuePage">
      {/* ===== Banner ===== */}
      <header className="venueHero">
        <div className="venueHero__img">
          <img src={v1} alt="Wedding venue banner" />
          <div className="venueHero__overlay" />
        </div>

        <div className="venueHero__content">
          <div className="venueHero__tag">VENUES</div>

          <h1 className="venueHero__title">
           Find Destination Wedding Venues
            <br />
            That Feel  <span>Iconic</span>.
          </h1>

          <p className="venueHero__sub">
            Curated resorts, palaces, beaches & heritage properties—matched to your guest count and
            style.
          </p>

          <div className="venueHero__chips">
            <span className="venueHero__chip">Palace wedding venues</span>
            <span className="venueHero__chip">Beach wedding venues</span>
            <span className="venueHero__chip">Forts and heritage properties</span>
            <span className="venueHero__chip">Modern 5-star luxury resorts</span>
          </div>
        </div>
      </header>

      {/* ===== Content Wrapper ===== */}
      <section className="venueBody">
        <div className="venueWrap">
          {/* ===== Toolbar ===== */}
          {/* <div className="venueToolbar">
            <div className="venueSearch">
              <span className="venueSearch__icon">⌕</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search venue or location (ex: Goa, Udaipur)..."
              />
            </div>

            <div className="venueFilters">
              <div className="venueSelect">
                <label>Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  {typeOptions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="venueSelect">
                <label>Vibe</label>
                <select value={vibe} onChange={(e) => setVibe(e.target.value)}>
                  {vibeOptions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="venueSelect">
                <label>Sort</label>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option>Recommended</option>
                  <option>Rating</option>
                  <option>Guests</option>
                </select>
              </div>
            </div>

            <div className="venueCTA">
              <a className="venueCTA__btn" href="/contact">
                Get Venue Shortlist
              </a>
            </div>
          </div> */}

          {/* ===== Featured strip ===== */}
          <div className="venueFeatured">
            <div className="venueFeatured__left">
              <div className="venueFeatured__kicker">Signature Service</div>
              <div className="venueFeatured__title">Personalized Wedding Services for Every Venue</div>
              <div className="venueFeatured__desc">
                We handle everything so that your wedding at our curated destination wedding venues is seamless:
              </div>
            </div>

            {/* <div className="venueFeatured__right">
              <div className="venueStat">
                <div className="venueStat__k">48 hrs</div>
                <div className="venueStat__v">shortlist delivery</div>
              </div>
              <div className="venueStat">
                <div className="venueStat__k">Best rates</div>
                <div className="venueStat__v">negotiated deals</div>
              </div>
              <div className="venueStat">
                <div className="venueStat__k">Control room</div>
                <div className="venueStat__v">execution team</div>
              </div>
            </div> */}



             <div className="venueFeatured__right">
              <div className="venueStat">
                <div className="venueStat__k">Venue scouting, shortlisting, and negotiation for best rates</div> 
              </div>
              <div className="venueStat">
                <div className="venueStat__k">Room blocks, guest logistics, and on-ground execution</div>
              </div>
              <div className="venueStat">
                <div className="venueStat__k">Shortlist delivery within 48 hours</div>
              </div>
              <div className="venueStat">
                <div className="venueStat__k">Control-room coordination for flawless execution</div>
              </div>
            </div>
          </div>
          <br />

          {/* ===== Grid ===== */}
          <div className="venueGrid">
            {filtered.map((v) => (
              <article className="venueCard" key={v.id} onClick={() => openVenue(v)}>
                <div className="venueCard__media">
                  <img src={v.cover} alt={v.name} />
                  <div className="venueCard__fade" />

                  <div className="venueCard__topPills">
                    <span className="venuePill venuePill--glass">{v.type}</span>
                    <span className="venuePill venuePill--glass">★ {v.rating.toFixed(1)}</span>
                  </div>

                  <div className="venueCard__bottom">
                    <div className="venueCard__name">{v.name}</div>
                    <div className="venueCard__loc">{v.location}</div>
                  </div>
                </div>

                <div className="venueCard__body">
                  <div className="venueMeta">
                    <div className="venueMeta__item">
                      <div className="venueMeta__k">Guests</div>
                      <div className="venueMeta__v">{v.guests}+</div>
                    </div>
                    <div className="venueMeta__item">
                      <div className="venueMeta__k">Budget</div>
                      <div className="venueMeta__v">{v.price}</div>
                    </div>
                    <div className="venueMeta__item">
                      <div className="venueMeta__k">Vibe</div>
                      <div className="venueMeta__v">{v.vibe.slice(0, 2).join(", ")}</div>
                    </div>
                  </div>

                  <div className="venueTags">
                    {v.tags.slice(0, 3).map((t) => (
                      <span className="venueTag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="venueCard__action">
                    <button className="venueBtn" type="button" onClick={(e) => (e.stopPropagation(), openVenue(v))}>
                      View Details
                    </button>
                    <button
  className="venueBtn venueBtn--ghost"
  onClick={(e) => {
    e.stopPropagation();
    setShowPopup(true);
  }}
>
  Get Quote
</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="venueEmpty">
              <div className="venueEmpty__title">No venues found</div>
              <div className="venueEmpty__desc">Try changing filters or search a different location.</div>
            </div>
          )}
        </div>
      </section>

      {/* ===== Modal ===== */}
      {selected && (
        <div className="venueModal" role="dialog" aria-modal="true" onClick={closeVenue}>
          <div className="venueModal__card" onClick={(e) => e.stopPropagation()}>
            <button className="venueModal__close" onClick={closeVenue} aria-label="Close">
              ✕
            </button>

            <div className="venueModal__grid">
              <div className="venueModal__media">
                <img src={selected.cover} alt={selected.name} />

                <div className="venueModal__mediaBar">
                  <span className="venuePill venuePill--dark">{selected.type}</span>
                  <span className="venuePill venuePill--dark">★ {selected.rating.toFixed(1)}</span>
                  <span className="venuePill venuePill--dark">{selected.guests}+ guests</span>
                </div>
              </div>

              <div className="venueModal__info">
                <div className="venueModal__name">{selected.name}</div>
                <div className="venueModal__loc">{selected.location}</div>

                <div className="venueModal__priceRow">
                  <div className="venuePrice">
                    <div className="venuePrice__k">Estimated Budget</div>
                    <div className="venuePrice__v">{selected.price}</div>
                  </div>
                  <div className="venuePrice">
                    <div className="venuePrice__k">Best for</div>
                    <div className="venuePrice__v">{selected.bestFor.join(", ")}</div>
                  </div>
                </div>

                <div className="venueModal__about">{selected.about}</div>

                <div className="venueModal__high">
                  <div className="venueModal__hTitle">Highlights</div>
                  <div className="venueModal__hGrid">
                    {selected.highlights.map((h) => (
                      <div className="venueHi" key={h}>
                        <span className="venueHi__dot" />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="venueModal__gallery">
                  {selected.gallery.map((g, idx) => (
                    <div className="venueThumb" key={idx}>
                      <img src={g} alt={`${selected.name} ${idx + 1}`} />
                    </div>
                  ))}
                </div>

                <div className="venueModal__ctaRow">
                  <button
  className="venueBtn venueBtn--primary"
  onClick={() => setShowPopup(true)}
>
  Request Shortlist
</button>
                  <a className="venueBtn venueBtn--ghost" href="tel:+917605968434">
                    Call Now
                  </a>
                </div>

                <div className="venueModal__note">
                  Tip: Share guest count + city preference and we’ll send 6–10 best-fit options.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    <FaqSectionVenue/>
<WeddingPopupForm
  showPopup={showPopup}
  setShowPopup={setShowPopup}
/>
    </>
  );
}