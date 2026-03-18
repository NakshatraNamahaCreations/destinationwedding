// src/components/Header.jsx
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Header.css";
import logo from "../assets/deslogo.png";

// ✅ Add your call icon (PNG/SVG)


export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // ✅ Plan modal
  const [planOpen, setPlanOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    destination: "",
    guests: "",
    eventDate: "",
    budget: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState("");

  const location = useLocation();

  // ✅ scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ✅ lock body scroll when drawer open OR modal open
  useEffect(() => {
    document.body.style.overflow = open || planOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, planOpen]);

  // ✅ close drawer/modal on route change
  useEffect(() => {
    setOpen(false);
    setPlanOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // ✅ ESC closes modal
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setPlanOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // toast auto-hide
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const closeMenu = () => setOpen(false);

  const isHome = location.pathname === "/";
  const sectionHref = (id) => (isHome ? `/#${id}`.replace("/#", "#") : `/#${id}`);

  const openPlanModal = (e) => {
    e?.preventDefault?.();
    closeMenu();
    setPlanOpen(true);
  };
  const closePlanModal = () => setPlanOpen(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const validate = () => {
    const nameOk = form.name.trim().length >= 2;
    const phoneOk = /^[0-9]{10}$/.test(form.phone.trim());
    const emailOk =
      !form.email.trim() ||
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());

    if (!nameOk) return "Please enter your name";
    if (!phoneOk) return "Enter a valid 10-digit phone number";
    if (!emailOk) return "Enter a valid email";
    return "";
  };

  const handleSubmitPlan = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);

      const err = validate();
      if (err) {
        setToast(err);
        return;
      }

      // ✅ Connect backend here if needed

      await new Promise((r) => setTimeout(r, 650));

      setToast("Thanks! We’ll contact you shortly.");
      setForm({
        name: "",
        phone: "",
        email: "",
        destination: "",
        guests: "",
        eventDate: "",
        budget: "",
        message: "",
      });
      setPlanOpen(false);
    } catch (error) {
      console.error(error);
      setToast("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <header className={`hdr2 ${scrolled ? "hdr2--scrolled" : ""}`}>
        <div className="hdr2__inner">
          {/* Logo */}
          <Link to="/" className="hdr2__brand" onClick={closeMenu}>
            <img className="hdr2__logo" src={logo} alt="Destination Wedding Logo" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hdr2__nav">
            {/* <a href={sectionHref("home")} className="hdr2__link" onClick={closeMenu}>
              HOME
            </a> */}
             <NavLink
              to="/"
              onClick={closeMenu}
              className={({ isActive }) =>
                `hdr2__link ${isActive ? "hdr2__link--active" : ""}`
              }
            >
             HOME
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) =>
                `hdr2__link ${isActive ? "hdr2__link--active" : ""}`
              }
            >
              ABOUT US
            </NavLink>

            <NavLink
              to="/venue"
              onClick={closeMenu}
              className={({ isActive }) =>
                `hdr2__link ${isActive ? "hdr2__link--active" : ""}`
              }
            >
              VENUES
            </NavLink>

            <NavLink
              to="/packages"
              onClick={closeMenu}
              className={({ isActive }) =>
                `hdr2__link ${isActive ? "hdr2__link--active" : ""}`
              }
            >
              OUR PACKAGES
            </NavLink>

            <NavLink
              to="/gallery"
              onClick={closeMenu}
              className={({ isActive }) =>
                `hdr2__link ${isActive ? "hdr2__link--active" : ""}`
              }
            >
              GALLERY
            </NavLink>

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) =>
                `hdr2__link ${isActive ? "hdr2__link--active" : ""}`
              }
            >
              CONTACT US
            </NavLink>
          </nav>

          {/* Actions */}
          <div className="hdr2__actions">
            {/* ✅ UPDATED CALL BUTTON WITH ICON */}
         

            {/* ✅ open modal */}
            <a className="hdr2__btn" href="#plan" onClick={openPlanModal}>
              Plan my wedding
              <span className="hdr2__btnGlow" />
            </a>

            {/* Mobile Toggle */}
            <button
              type="button"
              className={`hdr2__burger ${open ? "is-open" : ""}`}
              onClick={() => setOpen((p) => !p)}
              aria-label="Open menu"
              aria-expanded={open ? "true" : "false"}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`hdr2Drawer ${open ? "hdr2Drawer--open" : ""}`}>
        <div className="hdr2Drawer__backdrop" onClick={closeMenu} />

        <aside className="hdr2Drawer__panel" role="dialog" aria-modal="true">
          <div className="hdr2Drawer__top">
            <Link to="/" onClick={closeMenu} className="hdr2__brand">
              <img className="hdr2Drawer__logo" src={logo} alt="Logo" />
            </Link>

            <button className="hdr2Drawer__close" onClick={closeMenu} aria-label="Close">
              ✕
            </button>
          </div>

          <div className="hdr2Drawer__links">
            <a href={sectionHref("home")} onClick={closeMenu}>
              Home
            </a>

            <NavLink to="/about" onClick={closeMenu}>
              About Us
            </NavLink>

            <NavLink to="/venue" onClick={closeMenu}>
              Venues
            </NavLink>

            <NavLink to="/packages" onClick={closeMenu}>
              Our Packages
            </NavLink>

            <NavLink to="/gallery" onClick={closeMenu}>
              Gallery
            </NavLink>

            <NavLink to="/contact" onClick={closeMenu}>
              Contact Us
            </NavLink>
          </div>

          <div className="hdr2Drawer__cta">
            <button className="hdr2Drawer__btn" type="button" onClick={openPlanModal}>
              Plan my wedding →
            </button>

            <a className="hdr2Drawer__ghost" href="tel:+917605968434" onClick={closeMenu}>
              Call Now
            </a>
          </div>

          <div className="hdr2Drawer__note">
            Destination weddings planned with calm, crafted with style, and delivered
            flawlessly.
          </div>
        </aside>
      </div>

      {/* Plan Wedding Modal */}
      <div className={`hdr2Modal ${planOpen ? "hdr2Modal--open" : ""}`}>
        <div className="hdr2Modal__backdrop" onClick={closePlanModal} />
        <div
          className="hdr2Modal__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Plan my wedding form"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="hdr2Modal__head">
            <div>
              <div className="hdr2Modal__kicker">Plan my wedding</div>
              <div className="hdr2Modal__title">Tell us your details</div>
              <div className="hdr2Modal__sub">
                We’ll share a curated venue shortlist and a realistic proposal range.
              </div>
            </div>

            <button className="hdr2Modal__close" onClick={closePlanModal} aria-label="Close">
              ✕
            </button>
          </div>

          <form className="hdr2Form" onSubmit={handleSubmitPlan}>
            <div className="hdr2Form__grid">
              <div className="hdr2Field">
                <label>Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>

              <div className="hdr2Field">
                <label>Phone *</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="10-digit number"
                  inputMode="numeric"
                  autoComplete="tel"
                />
              </div>

              <div className="hdr2Field">
                <label>Email (optional)</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>

              <div className="hdr2Field">
                <label>Destination</label>
                <input
                  name="destination"
                  value={form.destination}
                  onChange={onChange}
                  placeholder="Goa, Udaipur, Bali..."
                />
              </div>

              <div className="hdr2Field">
                <label>Guest count</label>
                <input
                  name="guests"
                  value={form.guests}
                  onChange={onChange}
                  placeholder="e.g. 150"
                  inputMode="numeric"
                />
              </div>

              <div className="hdr2Field">
                <label>Event date</label>
                <input name="eventDate" value={form.eventDate} onChange={onChange} type="date" />
              </div>

              <div className="hdr2Field hdr2Field--full">
                <label>Budget range</label>
                <select name="budget" value={form.budget} onChange={onChange}>
                  <option value="">Select</option>
                  <option value="15L-25L">₹15L – ₹25L</option>
                  <option value="25L-40L">₹25L – ₹40L</option>
                  <option value="40L+">₹40L+</option>
                </select>
              </div>

              <div className="hdr2Field hdr2Field--full">
                <label>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell us venue type, functions count, decor style..."
                  rows={4}
                />
              </div>
            </div>

            <div className="hdr2Form__footer">
              <div className="hdr2Form__note">
                By submitting, you agree to be contacted via call/WhatsApp.
              </div>

              <button className="hdr2Submit" type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Request proposal"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {toast ? <div className="hdr2Toast">{toast}</div> : null}
    </>
  );
}