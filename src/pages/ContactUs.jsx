// src/pages/ContactUs.jsx
import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    weddingDate: "",
    guests: "",
    destination: "",
    budget: "",
    eventType: "",
    message: "",
  });
  

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "success", msg: "" });

  const destinations = useMemo(
    () => ["Udaipur", "Jaipur", "Goa", "Bali", "Thailand", "Kerala", "Dubai", "Other"],
    []
  );

  const budgets = useMemo(
    () => ["₹5L – ₹10L", "₹10L – ₹20L", "₹20L – ₹40L", "₹40L – ₹75L", "₹75L+"],
    []
  );

  const onChange = (e) => {
    try {
      const { name, value } = e.target;
      setForm((p) => ({ ...p, [name]: value }));
    } catch (err) {
      console.error(err);
    }
  };

  const validate = () => {
    try {
      if (!form.name.trim()) return "Please enter your name.";
      if (!form.phone.trim()) return "Please enter your phone number.";
      if (!/^\d{10}$/.test(form.phone.trim()))
        return "Please enter a valid 10-digit phone number.";
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
        return "Please enter a valid email address.";
      return null;
    } catch (err) {
      console.error(err);
      return "Something went wrong. Please try again.";
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const errMsg = validate();
      if (errMsg) {
        setToast({ show: true, type: "error", msg: errMsg });
        setTimeout(() => setToast({ show: false, type: "success", msg: "" }), 2800);
        return;
      }

      setLoading(true);

      // ✅ Replace with your API call
      // await axios.post("/api/contact", form);

      await new Promise((r) => setTimeout(r, 850)); // demo delay
      setLoading(false);

      setToast({
        show: true,
        type: "success",
        msg: "Thank you! Our team will contact you shortly.",
      });

      setForm({
        name: "",
        phone: "",
        email: "",
        weddingDate: "",
        guests: "",
        destination: "",
        budget: "",
        eventType: "",
        message: "",
      });

      setTimeout(() => setToast({ show: false, type: "success", msg: "" }), 3000);
    } catch (err) {
      console.error(err);
      setLoading(false);
      setToast({
        show: true,
        type: "error",
        msg: "Submission failed. Please try again or contact us on WhatsApp.",
      });
      setTimeout(() => setToast({ show: false, type: "success", msg: "" }), 3000);
    }
  };

  return (
    <div style={S.page}>

      <Helmet>
        <title>Destination Wedding Company | Expert Wedding Planners </title>
      
        <meta
          name="description"
          content="Premium destination wedding company in Bangalore, providing venue sourcing, decor, hospitality, and luxury destination wedding planning services across India."
        />
                    
                         </Helmet>


      {/* ===== Luxury Maroon + Ivory Hero ===== */}
      <section style={S.hero}>
        <div style={S.heroInner}>
          <div style={S.heroLeft}>
            <div style={S.kicker}>
              <span style={S.kickerDot} />
             Premium Destination Wedding Planning by
            </div>

            <h1 style={S.h1}>
              Trusted Destination {" "}
              <span style={S.h1Accent}>Wedding Company</span>
            </h1>

              <h2 style={S.sub}>
             Contact Our Wedding Concierge
            </h2>

            <p style={S.sub}>
              Share your date, destination, and guest count. We’ll respond with a
              curated plan and premium estimate.
            </p>

            <div style={S.heroPills}>
              <a href="tel:+917605968434" style={S.pillPrimary}>
                <span style={S.pillIcon}>📞</span>
                Call
              </a>
              <a
                href="https://wa.me/917605968434"
                target="_blank"
                rel="noreferrer"
                style={S.pillGold}
              >
                <span style={S.pillIcon}>💬</span>
                WhatsApp
              </a>
              <a href="#form" style={S.pillGhost}>
                <span style={S.pillIcon}>✦</span>
                Get a Quote
              </a>
            </div>

            <div style={S.proofRow}>
              <div style={S.proofCard}>
                <div style={S.proofNum}>250+</div>
                <div style={S.proofTxt}>Weddings delivered</div>
              </div>
              <div style={S.proofCard}>
                <div style={S.proofNum}>30+</div>
                <div style={S.proofTxt}>Premium venues</div>
              </div>
              <div style={S.proofCard}>
                <div style={S.proofNum}>4.9★</div>
                <div style={S.proofTxt}>Client rating</div>
              </div>
            </div>
          </div>

          <div style={S.heroRight}>
            <div style={S.conciergeCard}>
              <div style={S.conciergeTop}>
                <div>
                  <div style={S.conciergeTitle}>We’re available</div>
                  <div style={S.conciergeSub}>Mon–Sat • 10:00 AM – 8:00 PM</div>
                </div>
                <div style={S.conciergeBadge}>LUXE</div>
              </div>

              <div style={S.conciergeGrid}>
                <div style={S.conciergeItem}>
                  <div style={S.conciergeLabel}>Phone</div>
                  <a style={S.conciergeValue} href="tel:+917605968434">
                    +91 76059 68434
                  </a>
                </div>
                <div style={S.conciergeItem}>
                  <div style={S.conciergeLabel}>Email</div>
                  <a style={S.conciergeValue} href="mailto:hello@yourweddings.com">
                    hello@yourweddings.com
                  </a>
                </div>
                <div style={S.conciergeItemWide}>
                  <div style={S.conciergeLabel}>Service</div>
                  <div style={S.conciergeValueText}>
                   Anywhere Your Love Takes You
                  </div>
                </div>
              </div>

              <div style={S.conciergeLine} />

              <div style={S.conciergeList}>
                <div style={S.conciergeRow}>
                  <span style={S.tick}>✓</span> Venue shortlisting & strategic negotiations
                </div>
                <div style={S.conciergeRow}>
                  <span style={S.tick}>✓</span> Premium decor design & luxury production
                </div>
                <div style={S.conciergeRow}>
                  <span style={S.tick}>✓</span> Complete hospitality & guest management
                </div>
                 <div style={S.conciergeRow}>
                  <span style={S.tick}>✓</span> End-to-end planning & on-ground execution
                </div>
              </div>

              <div style={S.conciergeActions}>
                <a
                  href="https://wa.me/917605968434"
                  target="_blank"
                  rel="noreferrer"
                  style={S.btnMaroon}
                >
                  WhatsApp Now
                </a>
                <a href="#form" style={S.btnOutline}>
                  Share Details
                </a>
              </div>
            </div>
          </div>
        </div>

        <div style={S.heroDivider} />
      </section>

      {/* ===== White Luxury Section ===== */}
      <section style={S.body}>
        <div style={S.bodyInner}>
          {/* Form */}
          <div id="form" style={S.formCard}>
            <div style={S.formTop}>
              <div>
                <div style={S.formTitle}>Send an Enquiry to Our Destination Wedding Company</div>
                <div style={S.formHint}>
                  Fill the form below and our expert team will call you back <br /> with a tailored premium plan designed around your celebration.
                </div>
              </div>

              <div style={S.seal}>
                <div style={S.sealRing} />
                <div style={S.sealText}>MW</div>
              </div>
            </div>

            <form onSubmit={onSubmit} style={S.form}>
              <div style={S.row2}>
                <div style={S.field}>
                  <label style={S.label}>Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Your name"
                    style={S.input}
                    autoComplete="name"
                  />
                </div>

                <div style={S.field}>
                  <label style={S.label}>Phone *</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="10-digit mobile"
                    style={S.input}
                    inputMode="numeric"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div style={S.row2}>
                <div style={S.field}>
                  <label style={S.label}>Email</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                    style={S.input}
                    autoComplete="email"
                  />
                </div>

                <div style={S.field}>
                  <label style={S.label}>Wedding Date</label>
                  <input
                    name="weddingDate"
                    value={form.weddingDate}
                    onChange={onChange}
                    type="date"
                    style={S.input}
                  />
                </div>
              </div>

              <div style={S.row3}>
                <div style={S.field}>
                  <label style={S.label}>Guests</label>
                  <input
                    name="guests"
                    value={form.guests}
                    onChange={onChange}
                    placeholder="Approx guest count"
                    style={S.input}
                    inputMode="numeric"
                  />
                </div>

                <div style={S.field}>
                  <label style={S.label}>Destination</label>
                  <select
                    name="destination"
                    value={form.destination}
                    onChange={onChange}
                    style={S.select}
                  >
                    <option value="">Select</option>
                    {destinations.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={S.field}>
                  <label style={S.label}>Budget</label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={onChange}
                    style={S.select}
                  >
                    <option value="">Select</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={S.row2}>
                <div style={S.field}>
                  <label style={S.label}>Event Type</label>
                  <select
                    name="eventType"
                    value={form.eventType}
                    onChange={onChange}
                    style={S.select}
                  >
                    <option value="">Select</option>
                    <option value="Destination Wedding">Destination Wedding</option>
                    <option value="Engagement">Engagement</option>
                    <option value="Reception">Reception</option>
                    <option value="Haldi & Mehendi">Haldi & Mehendi</option>
                    <option value="Corporate / Luxury Event">Corporate / Luxury Event</option>
                  </select>
                </div>

                <div style={S.field}>
                  <label style={S.label}>Preferred Callback Time</label>
                  <select
                    name="callback"
                    onChange={onChange}
                    style={S.select}
                    defaultValue=""
                  >
                    <option value="">Select</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </div>
              </div>

              <div style={S.field}>
                <label style={S.label}>Your Vision</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Theme, functions, venue preference, decor style…"
                  style={S.textarea}
                  rows={4}
                />
              </div>

              <div style={S.actions}>
                <button type="submit" style={S.submit} disabled={loading}>
                  {loading ? "Submitting..." : "Submit Enquiry"}
                </button>

                <a
                  href="https://wa.me/917605968434"
                  target="_blank"
                  rel="noreferrer"
                  style={S.ghostBtn}
                >
                  WhatsApp Instead
                </a>
              </div>

              <div style={S.privacy}>
                By submitting, you agree to be contacted via call/WhatsApp. We never
                share your data.
              </div>
            </form>
          </div>

          {/* Right panel */}
          <div style={S.side}>
            <div style={S.sideCard}>
              <div style={S.sideTitle}>Office & Studio</div>
              <div style={S.sideText}>
                1st Floor, Darshan Plazza, Dwaraka Nagar, Banashankari 6th Stage,
                Channasandra, Bengaluru, Karnataka 560061
              </div>

              <div style={S.mapWrap}>
                <iframe
                  title="map"
                  style={S.map}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Darshan%20Plazza%20Dwaraka%20Nagar%20Banashankari%206th%20Stage%20Channasandra%20Bengaluru&output=embed"
                />
              </div>

              <div style={S.sideBtns}>
                <a
                  href="https://www.google.com/maps?q=Darshan%20Plazza%20Dwaraka%20Nagar%20Banashankari%206th%20Stage%20Channasandra%20Bengaluru"
                  target="_blank"
                  rel="noreferrer"
                  style={S.sideBtnPrimary}
                >
                  Open in Maps
                </a>
                <a href="tel:+917605968434" style={S.sideBtnOutline}>
                  Call Studio
                </a>
              </div>
            </div>

            <div style={S.sideCard2}>
              <div style={S.sideTitle}>Why clients choose us</div>

              <div style={S.featureList}>
                <div style={S.featureRow}>
                  <span style={S.featureDot} />
                  Premium vendor network & curated concepts
                </div>
                <div style={S.featureRow}>
                  <span style={S.featureDot} />
                  Transparent budgets with luxury execution
                </div>
                <div style={S.featureRow}>
                  <span style={S.featureDot} />
                  On-ground team for smooth wedding days
                </div>
                <div style={S.featureRow}>
                  <span style={S.featureDot} />
                  Hospitality excellence for every guest
                </div>
              </div>

              <div style={S.sideStrip}>
                <div style={S.stripTitle}>Preferred contact</div>
                <div style={S.stripRow}>
                  <a href="tel:+917605968434" style={S.stripPill}>
                    📞 Call
                  </a>
                  <a
                    href="https://wa.me/917605968434"
                    target="_blank"
                    rel="noreferrer"
                    style={S.stripPillGold}
                  >
                    💬 WhatsApp
                  </a>
                  <a href="mailto:hello@yourweddings.com" style={S.stripPillGhost}>
                    ✉ Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toast */}
      {toast.show && (
        <div style={{ ...S.toast, ...(toast.type === "error" ? S.toastErr : S.toastOk) }}>
          <div style={S.toastDot} />
          <div style={S.toastMsg}>{toast.msg}</div>
        </div>
      )}
    </div>
  );
}

/* =================================================
   Inline Styles (White + Maroon Luxury)
================================================= */
const S = {
  page: {
    fontFamily:
      'Poppins, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
    background: "#ffffff",
    color: "#2b2224",
  },

  /* ===== HERO ===== */
  hero: {
    paddingTop: "120px",
    paddingBottom: "32px",
    background:
      "linear-gradient(135deg, #3a0b14 0%, #5a1120 40%, #2b0710 100%)",
    position: "relative",
    overflow: "hidden",
  },
  heroInner: {
    width: "min(1180px, 92%)",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.2fr 0.9fr",
    gap: "26px",
    alignItems: "stretch",
  },
  heroLeft: { padding: "6px 0" },

  kicker: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 14px",
    borderRadius: "999px",
    fontWeight: 700,
    fontSize: "12px",
    letterSpacing: "0.6px",
    color: "rgba(255,255,255,0.86)",
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.16)",
    backdropFilter: "blur(10px)",
    marginBottom: "14px",
  },
  kickerDot: {
    width: "8px",
    height: "8px",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #e8c37a, #ffffff)",
    boxShadow: "0 12px 35px rgba(232,195,122,0.35)",
  },

  h1: {
    margin: 0,
    fontSize: "44px",
    lineHeight: 1.06,
    letterSpacing: "-0.6px",
    color: "rgba(255,255,255,0.96)",
    fontWeight: 800,
  },
  h1Accent: {
    background: "linear-gradient(90deg, #f3dfb1, #ffffff)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  },
  sub: {
    marginTop: "12px",
    marginBottom: "18px",
    maxWidth: "580px",
    fontSize: "15.5px",
    lineHeight: 1.65,
    color: "rgba(255,255,255,0.78)",
    fontWeight: 500,
  },

  heroPills: { display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "18px" },
  pillIcon: { fontSize: "14px" },
  pillPrimary: {
    textDecoration: "none",
    color: "rgba(255,255,255,0.92)",
    fontWeight: 800,
    fontSize: "13px",
    padding: "10px 12px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.18)",
    backdropFilter: "blur(10px)",
  },
  pillGold: {
    textDecoration: "none",
    color: "#2b0710",
    fontWeight: 900,
    fontSize: "13px",
    padding: "10px 12px",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #f3dfb1, #e8c37a)",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 18px 70px rgba(232,195,122,0.18)",
  },
  pillGhost: {
    textDecoration: "none",
    color: "rgba(255,255,255,0.88)",
    fontWeight: 800,
    fontSize: "13px",
    padding: "10px 12px",
    borderRadius: "999px",
    background: "rgba(0,0,0,0.18)",
    border: "1px solid rgba(255,255,255,0.14)",
  },

  proofRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "12px",
    marginTop: "16px",
    maxWidth: "560px",
  },
  proofCard: {
    padding: "12px 12px",
    borderRadius: "18px",
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.16)",
    backdropFilter: "blur(12px)",
  },
  proofNum: { color: "rgba(255,255,255,0.96)", fontWeight: 900, fontSize: "18px" },
  proofTxt: { marginTop: "4px", color: "rgba(255,255,255,0.78)", fontSize: "12.5px", fontWeight: 600 },

  conciergeCard: {
    width: "100%",
    borderRadius: "26px",
    padding: "16px",
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.16)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 28px 110px rgba(0,0,0,0.30)",
  },
  conciergeTop: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "12px",
  },
  conciergeTitle: { color: "rgba(255,255,255,0.96)", fontWeight: 900, fontSize: "16px" },
  conciergeSub: { marginTop: "3px", color: "rgba(255,255,255,0.72)", fontWeight: 600, fontSize: "12.8px" },
  conciergeBadge: {
    padding: "8px 10px",
    borderRadius: "14px",
    fontWeight: 900,
    letterSpacing: "1px",
    color: "#2b0710",
    background: "linear-gradient(90deg, #f3dfb1, #e8c37a)",
    border: "1px solid rgba(255,255,255,0.35)",
  },

  conciergeGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" },
  conciergeItem: {
    padding: "12px 12px",
    borderRadius: "18px",
    background: "rgba(0,0,0,0.16)",
    border: "1px solid rgba(255,255,255,0.14)",
  },
  conciergeItemWide: {
    gridColumn: "1 / -1",
    padding: "12px 12px",
    borderRadius: "18px",
    background: "rgba(0,0,0,0.16)",
    border: "1px solid rgba(255,255,255,0.14)",
  },
  conciergeLabel: { color: "rgba(255,255,255,0.66)", fontWeight: 700, fontSize: "12px" },
  conciergeValue: { display: "block", marginTop: "4px", color: "rgba(255,255,255,0.95)", fontWeight: 900, fontSize: "13px", textDecoration: "none" },
  conciergeValueText: { marginTop: "4px", color: "rgba(255,255,255,0.86)", fontWeight: 700, fontSize: "13px", lineHeight: 1.35 },

  conciergeLine: { height: "1px", background: "rgba(255,255,255,0.16)", margin: "14px 0" },
  conciergeList: { display: "grid", gap: "10px" },
  conciergeRow: { display: "flex", alignItems: "center", gap: "10px", color: "rgba(255,255,255,0.82)", fontWeight: 700, fontSize: "13px" },
  tick: {
    width: "22px",
    height: "22px",
    borderRadius: "8px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.16)",
    color: "rgba(255,255,255,0.92)",
    fontWeight: 900,
    fontSize: "12px",
  },

  conciergeActions: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "14px" },
  btnMaroon: {
    textAlign: "center",
    textDecoration: "none",
    padding: "12px 12px",
    borderRadius: "16px",
    fontWeight: 950,
    color: "#ffffff",
    background: "linear-gradient(90deg, #6b0f1d, #3a0b14)",
    border: "1px solid rgba(255,255,255,0.22)",
  },
  btnOutline: {
    textAlign: "center",
    textDecoration: "none",
    padding: "12px 12px",
    borderRadius: "16px",
    fontWeight: 950,
    color: "rgba(255,255,255,0.92)",
    background: "rgba(0,0,0,0.16)",
    border: "1px solid rgba(255,255,255,0.16)",
  },

  heroDivider: {
    width: "min(1180px, 92%)",
    margin: "26px auto 0",
    height: "1px",
    background:
      "linear-gradient(90deg, rgba(255,255,255,0.00), rgba(243,223,177,0.45), rgba(255,255,255,0.00))",
    opacity: 0.9,
  },

  /* ===== BODY ===== */
  body: { padding: "46px 0 70px", background: "#ffffff" },
  bodyInner: {
    width: "min(1180px, 92%)",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.05fr 0.95fr",
    gap: "22px",
    alignItems: "start",
  },

  formCard: {
    borderRadius: "26px",
    padding: "22px",
    background: "#ffffff",
    border: "1px solid rgba(58,11,20,0.10)",
    boxShadow: "0 22px 70px rgba(20, 10, 12, 0.10)",
  },
  formTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    marginBottom: "14px",
  },
  formTitle: { color: "#2b0710", fontWeight: 900, fontSize: "18px" },
  formHint: { marginTop: "4px", color: "rgba(43,7,16,0.65)", fontWeight: 600, fontSize: "13px", lineHeight: 1.45 },

  seal: {
    width: "58px",
    height: "58px",
    borderRadius: "999px",
    position: "relative",
    display: "grid",
    placeItems: "center",
    background: "#fff",
    border: "1px solid rgba(58,11,20,0.12)",
    boxShadow: "0 18px 50px rgba(58,11,20,0.12)",
    overflow: "hidden",
  },
  sealRing: {
    position: "absolute",
    inset: "-18px",
    borderRadius: "999px",
    background:
      "conic-gradient(from 90deg, rgba(232,195,122,0.00), rgba(232,195,122,0.55), rgba(107,15,29,0.45), rgba(232,195,122,0.00))",
    opacity: 0.9,
  },
  sealText: { position: "relative", zIndex: 1, color: "#6b0f1d", fontWeight: 900, letterSpacing: "1px" },

  form: { marginTop: "10px" },

  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" },
  row3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "12px" },
  field: { display: "grid", gap: "8px" },
  label: { color: "rgba(43,7,16,0.80)", fontWeight: 700, fontSize: "12.5px" },

  input: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: "14px",
    border: "1px solid rgba(58,11,20,0.16)",
    outline: "none",
    background: "#fff",
    color: "#2b0710",
    fontWeight: 600,
    fontSize: "13.5px",
    boxShadow: "0 10px 26px rgba(0,0,0,0.04)",
  },
  select: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: "14px",
    border: "1px solid rgba(58,11,20,0.16)",
    outline: "none",
    background: "#fff",
    color: "#2b0710",
    fontWeight: 700,
    fontSize: "13.5px",
    boxShadow: "0 10px 26px rgba(0,0,0,0.04)",
  },
  textarea: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: "14px",
    border: "1px solid rgba(58,11,20,0.16)",
    outline: "none",
    background: "#fff",
    color: "#2b0710",
    fontWeight: 600,
    fontSize: "13.5px",
    resize: "vertical",
    boxShadow: "0 10px 26px rgba(0,0,0,0.04)",
  },

  actions: { display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", marginTop: "10px" },
  submit: {
    border: "none",
    cursor: "pointer",
    padding: "13px 16px",
    borderRadius: "14px",
    fontWeight: 950,
    fontSize: "14px",
    color: "#ffffff",
    background: "linear-gradient(90deg, #6b0f1d, #3a0b14)",
    boxShadow: "0 18px 55px rgba(58,11,20,0.18)",
  },
  ghostBtn: {
    textDecoration: "none",
    padding: "12px 14px",
    borderRadius: "14px",
    fontWeight: 900,
    fontSize: "13px",
    color: "#6b0f1d",
    background: "#ffffff",
    border: "1px solid rgba(58,11,20,0.18)",
  },

  privacy: { marginTop: "10px", color: "rgba(43,7,16,0.60)", fontWeight: 600, fontSize: "12.5px", lineHeight: 1.45 },

  /* Side */
  side: { display: "grid", gap: "14px" },
  sideCard: {
    borderRadius: "26px",
    padding: "18px",
    background: "#ffffff",
    border: "1px solid rgba(58,11,20,0.10)",
    boxShadow: "0 18px 60px rgba(0,0,0,0.06)",
  },
  sideCard2: {
    borderRadius: "26px",
    padding: "18px",
    background: "#ffffff",
    border: "1px solid rgba(58,11,20,0.10)",
    boxShadow: "0 18px 60px rgba(0,0,0,0.06)",
  },
  sideTitle: { color: "#2b0710", fontWeight: 950, fontSize: "16px", marginBottom: "8px" },
  sideText: { color: "rgba(43,7,16,0.68)", fontWeight: 600, fontSize: "13.5px", lineHeight: 1.6 },

  mapWrap: { marginTop: "12px", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(58,11,20,0.12)" },
  map: { width: "100%", height: "220px", border: "0px" },

  sideBtns: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "12px" },
  sideBtnPrimary: {
    textAlign: "center",
    textDecoration: "none",
    padding: "12px 12px",
    borderRadius: "14px",
    fontWeight: 950,
    color: "#ffffff",
    background: "linear-gradient(90deg, #6b0f1d, #3a0b14)",
    border: "1px solid rgba(58,11,20,0.18)",
  },
  sideBtnOutline: {
    textAlign: "center",
    textDecoration: "none",
    padding: "12px 12px",
    borderRadius: "14px",
    fontWeight: 950,
    color: "#6b0f1d",
    background: "#ffffff",
    border: "1px solid rgba(58,11,20,0.18)",
  },

  featureList: { display: "grid", gap: "10px", marginTop: "10px" },
  featureRow: {
    display: "flex",
    gap: "10px",
    alignItems: "flex-start",
    padding: "12px 12px",
    borderRadius: "16px",
    background: "rgba(58,11,20,0.03)",
    border: "1px solid rgba(58,11,20,0.08)",
    color: "rgba(43,7,16,0.78)",
    fontWeight: 700,
    fontSize: "13px",
    lineHeight: 1.4,
  },
  featureDot: {
    width: "10px",
    height: "10px",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #e8c37a, #6b0f1d)",
    marginTop: "4px",
    flexShrink: 0,
  },

  sideStrip: {
    marginTop: "14px",
    borderRadius: "18px",
    padding: "14px",
    background:
      "linear-gradient(90deg, rgba(232,195,122,0.18), rgba(107,15,29,0.08))",
    border: "1px solid rgba(58,11,20,0.10)",
  },
  stripTitle: { color: "#2b07110", fontWeight: 950, fontSize: "13px", marginBottom: "10px" },
  stripRow: { display: "flex", flexWrap: "wrap", gap: "10px" },
  stripPill: {
    textDecoration: "none",
    color: "#ffffff",
    fontWeight: 900,
    fontSize: "13px",
    padding: "10px 12px",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #6b0f1d, #3a0b14)",
  },
  stripPillGold: {
    textDecoration: "none",
    color: "#2b0710",
    fontWeight: 950,
    fontSize: "13px",
    padding: "10px 12px",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #f3dfb1, #e8c37a)",
    border: "1px solid rgba(255,255,255,0.50)",
  },
  stripPillGhost: {
    textDecoration: "none",
    color: "#6b0f1d",
    fontWeight: 900,
    fontSize: "13px",
    padding: "10px 12px",
    borderRadius: "999px",
    background: "#ffffff",
    border: "1px solid rgba(58,11,20,0.16)",
  },

  /* Toast */
  toast: {
    position: "fixed",
    left: "50%",
    bottom: "22px",
    transform: "translateX(-50%)",
    zIndex: 9999,
    padding: "12px 14px",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "min(520px, calc(100% - 28px))",
    boxShadow: "0 30px 120px rgba(0,0,0,0.20)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(58,11,20,0.12)",
  },
  toastOk: { background: "rgba(255,255,255,0.92)" },
  toastErr: { background: "rgba(255,245,245,0.95)" },
  toastDot: {
    width: "10px",
    height: "10px",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #e8c37a, #6b0f1d)",
  },
  toastMsg: { color: "#2b0710", fontWeight: 800, fontSize: "13px" },
};