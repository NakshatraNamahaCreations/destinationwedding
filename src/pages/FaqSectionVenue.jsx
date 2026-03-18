import React, { useMemo, useState } from "react";
import "./FaqSection.css";

const FaqSectionVenue = () => {
  const faqs = useMemo(
    () => [
      {
        q: "What types of destination wedding venues do you offer ?",
        a: "We offer palaces, beaches, forts, resorts, and 5-star hotels, and we have carefully handpicked these venues for our couples.",
      },
       {
        q: "How can I get a curated venue shortlist ?",
        a: "We are a destination wedding company, and we can provide you with a personal and curated list of venues in just 48 hours.",
      },
       {
        q: "Can you plan weddings in Goa, Kerala, or Bangalore ?",
        a: "We specialize in destination wedding venues in India, including Goa, Kerala, Mysore, and Bangalore.",
      },
       {
        q: "Do you manage guest logistics and accommodation ?",
        a: "We can absolutely help you with this, and our team of wedding planning experts can take care of this.",
      },
     {
        q: "Why choose your destination wedding venues ?",
        a: "We can provide you with a range of curated and luxurious destination wedding venues, and our team of experts can help make your destination wedding a reality.",
      },
       
    ],
    []
  );

  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    try {
      setOpenIndex((prev) => (prev === idx ? -1 : idx));
    } catch (e) {}
  };

  return (
    <section className="faq3" id="faq">
      <div className="faq3__container">
        {/* Head */}
        <div className="faq3__head">
          {/* <p className="faq3__kicker">FAQ</p> */}
          <h2 className="faq3__title">Frequently Asked Questions</h2>
          <div className="faq3__rule" />
          <p className="faq3__sub">
            Quick answers to help you plan your destination wedding with confidence.
          </p>
        </div>

        {/* ✅ Center FAQ only */}
        <div className="faq3__center">
          <div className="faq3__card">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className={`faq3__item ${isOpen ? "isOpen" : ""}`}>
                  <button
                    type="button"
                    className="faq3__question"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq3__qtext">{item.q}</span>

                    <span className="faq3__icon" aria-hidden="true">
                      <span className="faq3__iconLine faq3__iconLine--h" />
                      <span className="faq3__iconLine faq3__iconLine--v" />
                    </span>
                  </button>

                  {/* Smooth open/close */}
                  <div className="faq3__answerWrap">
                    <div className="faq3__answerInner">
                      <div className="faq3__answer">{item.a}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Background accents */}
      <div className="faq3__blob faq3__blob--a" aria-hidden="true" />
      <div className="faq3__blob faq3__blob--b" aria-hidden="true" />
      <div className="faq3__grain" aria-hidden="true" />
    </section>
  );
};

export default FaqSectionVenue;
