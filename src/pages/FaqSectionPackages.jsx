import React, { useMemo, useState } from "react";
import "./FaqSection.css";

const FaqSectionPackages = () => {
  const faqs = useMemo(
    () => [
      {
        q: "What types of destination wedding packages do you offer?",
        a: "We offer destination wedding packages of different kinds, from luxurious to ultra-luxurious, namely Signature, Royal, and Imperial.",
      },
       {
        q: "How is the destination wedding cost determined?",
        a: "The cost of a destination wedding varies according to the destination, category of venues, number of guests, decor, and other logistical requirements. We can offer you a customized estimate for each package.",
      },
       {
        q: "Can I get an affordable destination wedding package?",
        a: "Yes, you can! We offer Signature and customized packages for affordable destination weddings.",
      },
       {
        q: "What services are included in the packages?",
        a: "We offer negotiation of venues, decor, vendors, and other logistical services for destination weddings.",
      },
       {
        q: "How do I request a tailored wedding package?",
        a: "You can request a customized package for your destination wedding. Just let us know your destination and guest count, and we shall send you a curated list of destination wedding packages.",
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

export default FaqSectionPackages;
