import React, { useEffect, useState } from "react";
import "./StartPlanningCTA.css";

const StartPlanningCTA = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    countryCode: "+91",
  });

  // ✅ ESC to close + prevent background scroll
  useEffect(() => {
    const onKey = (e) => {
      try {
        if (e.key === "Escape") setOpen(false);
      } catch (err) {}
    };

    window.addEventListener("keydown", onKey);

    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";

    return () => {
      try {
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      } catch (err) {}
    };
  }, [open]);

  const close = () => {
    try {
      setOpen(false);
    } catch (err) {}
  };

  const onChange = (key, val) => {
    try {
      setForm((p) => ({ ...p, [key]: val }));
    } catch (err) {}
  };

  const onSubmit = (e) => {
    try {
      e.preventDefault();

      // ✅ Replace this with your API call
      console.log("Lead:", form);

      alert("Submitted! (Connect API next)");
      setOpen(false);
    } catch (err) {}
  };

  return (
    <>
      {/* ✅ Floating CTA */}
      <div className="spcta">
        <button className="spcta__btn" type="button" onClick={() => setOpen(true)}>
          <span className="spcta__spark" />
          <span className="spcta__text">Start My Wedding Planning</span>
          <span className="spcta__arrow">→</span>
        </button>
      </div>

      {/* ✅ Modal */}
      {open && (
        <div className="spmodal" onClick={close}>
          <div className="spmodal__box" onClick={(e) => e.stopPropagation()}>
            <button className="spmodal__close" type="button" onClick={close}>
              ✕
            </button>

            <div className="spmodal__title">Get a quick quote from us!</div>
            <div className="spmodal__sub">
              Share a few basic details so that our wedding planner can contact you.
            </div>

            <form className="spmodal__form" onSubmit={onSubmit}>
              <div className="spmodal__field">
                <input
                  value={form.name}
                  onChange={(e) => onChange("name", e.target.value)}
                  placeholder="Enter your name"
                  className="spmodal__input"
                  type="text"
                />
              </div>

              <div className="spmodal__field spmodal__phoneRow">
                <select
                  className="spmodal__code"
                  value={form.countryCode}
                  onChange={(e) => onChange("countryCode", e.target.value)}
                >
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                  <option value="+971">+971</option>
                </select>

                <input
                  value={form.phone}
                  onChange={(e) => onChange("phone", e.target.value)}
                  placeholder="Enter phone number"
                  className="spmodal__input"
                  type="tel"
                />
              </div>

              <div className="spmodal__field">
                <select
                  className="spmodal__input spmodal__select"
                  value={form.location}
                  onChange={(e) => onChange("location", e.target.value)}
                >
                  <option value="">Tell us your event location</option>
                  <option value="Goa">Goa</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Mysore">Mysore</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <button className="spmodal__submit" type="submit">
                Submit
              </button>

              <div className="spmodal__brand">
                <span className="spmodal__flower">✿</span> The Wedding Company
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default StartPlanningCTA;
