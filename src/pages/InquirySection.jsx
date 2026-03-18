import React, { useEffect, useMemo, useState } from "react";
import "./InquirySection.css";

import flowers from "../assets/sh1.png";
import couple from "../assets/ds3.jpg";

export default function InquirySection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const el = document.querySelector("#inquiry");
      if (!el) return;

      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) setVisible(true);
        },
        { threshold: 0.2 }
      );

      io.observe(el);
      return () => io.disconnect();
    } catch (e) {
      console.error(e);
      setVisible(true);
    }
  }, []);

  const guestOptions = useMemo(
    () => ["0 - 50", "50 - 100", "100 - 200", "200 - 400", "400+"],
    []
  );

  const mealOptions = useMemo(
    () => ["Veg Only", "Mixed Veg & Non-Veg", "Premium Multi-Cuisine", "Not sure yet"],
    []
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    weddingDate: "",
    guests: "",
    meal: "",
  });

  const onChange = (key) => (e) => {
    try {
      setForm((p) => ({ ...p, [key]: e.target.value }));
    } catch (err) {
      console.error(err);
    }
  };

  const onSubmit = (e) => {
    try {
      e.preventDefault();
      console.log("Inquiry Submit:", form);
      alert("Inquiry sent! We will contact you soon.");
      setForm({ name: "", email: "", weddingDate: "", guests: "", meal: "" });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section id="inquiry" className={`inq2 ${visible ? "is-in" : ""}`}>
      <div className="inq2__wrap">
        {/* LEFT PANEL (FORM) */}
        <aside className="inq2__left">
          {/* optional subtle flower decor */}
          <img className="inq2__flowers" src={flowers} alt="" />

          <div className="inq2__formCard">
            <h2 className="inq2__title">Make An Inquiry</h2>

            <form className="inq2__form" onSubmit={onSubmit}>
              <div className="inq2__field">
                <input
                  className="inq2__input"
                  type="text"
                  placeholder="Name"
                  value={form.name}
                  onChange={onChange("name")}
                  required
                />
                <span className="inq2__line" />
              </div>

              <div className="inq2__field">
                <input
                  className="inq2__input"
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={onChange("email")}
                  required
                />
                <span className="inq2__line" />
              </div>

              <div className="inq2__field">
                <input
                  className="inq2__input"
                  type="date"
                  value={form.weddingDate}
                  onChange={onChange("weddingDate")}
                  required
                />
                <span className="inq2__line" />
              </div>

              <div className="inq2__field">
                <select
                  className="inq2__input"
                  value={form.guests}
                  onChange={onChange("guests")}
                  required
                >
                  <option value="" disabled>
                    Number Of Guests
                  </option>
                  {guestOptions.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                <span className="inq2__line" />
              </div>

              <div className="inq2__field">
                <select
                  className="inq2__input"
                  value={form.meal}
                  onChange={onChange("meal")}
                  required
                >
                  <option value="" disabled>
                    Meal Preferences
                  </option>
                  {mealOptions.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <span className="inq2__line" />
              </div>

              <button className="inq2__btn" type="submit">
                SEND AN INQUIRY
              </button>
            </form>
          </div>
        </aside>

        {/* RIGHT PANEL (IMAGE) */}
        <div className="inq2__right">
          <img className="inq2__heroImg" src={couple} alt="Wedding" />

          {/* bottom overlay card like screenshot (decorative) */}
          <div className="inq2__overlay">
            <div className="inq2__overlayInner">
              <div className="inq2__overlayText">
                <div className="inq2__overlayTitle">We Are Getting Married!</div>
                <div className="inq2__overlaySub">
                  Share your details and we’ll get back with packages & availability.
                </div>
              </div>

              <button
                type="button"
                className="inq2__overlayBtn"
                onClick={() => {
                  try {
                    document
                      .querySelector("#inquiry")
                      ?.scrollIntoView({ behavior: "smooth" });
                  } catch (e) {
                    console.error(e);
                  }
                }}
              >
                Discover More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
