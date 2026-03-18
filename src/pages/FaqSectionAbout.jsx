import React, { useMemo, useState } from "react";
import "./FaqSection.css";

const FaqSectionAbout = () => {
  const faqs = useMemo(
    () => [
      {
        q: "What services does your destination wedding company provide?",
        a: "We provide end-to-end services for destination weddings. Our services include venue selection, decor, and execution of the wedding event.",
      },
       {
        q: "How do you customize weddings for each client?",
        a: "Our luxury wedding planners offer personalized wedding services. Our experienced and skilled wedding planners will understand your requirements and provide the best services for your special day.",
      },
       {
        q: "Which destinations do you plan weddings in?",
        a: "Our experienced and skilled wedding planners specialize in popular destinations like Goa, Kerala, Mysore, Bangalore, and more. Our experts will make sure that the wedding event is flawlessly executed at the selected destinations.",
      },
       {
        q: "How do you handle guest logistics and accommodations?",
        a: "Our wedding planning specialists will take care of the accommodation and execution of the event for the guests and make the experience a memorable one for them.",
      },
      {
        q: "Why should we choose your destination wedding company?",
        a: "Our experienced and skilled wedding planners will make sure that the wedding event is executed with calm precision and expertise.",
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

export default FaqSectionAbout;
