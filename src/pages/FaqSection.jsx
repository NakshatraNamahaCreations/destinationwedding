import React, { useMemo, useState } from "react";
import "./FaqSection.css";

const FaqSection = () => {
  const faqs = useMemo(
    () => [
      {
        q: "What is the cost of a destination wedding in Bangalore, Kerala, Goa, or Mysore?",
        a: "The destinations offer great value for money on premium venues and experiences.",
      },
       {
        q: "Which are the best locations for destination weddings in South India?",
        a: "Bangalore, Kerala, Goa, and Mysore are the top destinations for an unforgettable wedding experience.",
      },
       {
        q: "Do you provide complete wedding planning?",
        a: "Yes, our team of wedding planners will assist you with all aspects of the wedding.",
      },
       {
        q: "Can packages be customized?",
        a: "Absolutely! All our packages can be customized as per your requirements.",
      },
      {
        q: "How early should we book with a destination wedding planner ?",
        a: "We recommend that you book at least 6 to 12 months in advance.",
      },
       {
        q: "Do you handle vendor coordination?",
        a: "Yes, we work with verified vendors in Bangalore, Kerala, Goa, and Mysore.",
      },
   ]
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

export default FaqSection;
