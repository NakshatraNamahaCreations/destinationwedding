// Footer.jsx
import React, { useEffect, useState } from "react";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoArrowUpOutline } from "react-icons/io5";
import { FiPhoneCall, FiMail } from "react-icons/fi";
import { HiOutlineLocationMarker } from "react-icons/hi";

// ✅ your logo
import dsLogo from "../assets/deslogo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      try {
        setShowTop(window.scrollY > 260);
      } catch (e) {}
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  };

  // ✅ WhatsApp
  const whatsappNumber = "918884090499";
  const whatsappMessage =
    "Hi! I’d like to plan a destination wedding. Please share details.";
  const whatsappLink = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <footer className="ft4" id="footer">
      <div className="ft4__wrap">
        {/* Top bar */}
        <div className="ft4__top">
          <a className="ft4__brand" href="/" aria-label="Go to homepage">
            <img className="ft4__logo" src={dsLogo} alt="Destination Wedding" />
          </a>

          <div className="ft4__topRight">
            <p className="ft4__tagline">
              We are a team of destination wedding experts at our wedding company. who are passionate about you and your story. We know that every couple is different and that no two weddings are ever alike. We take the time to understand you and create a customized event with our personalized wedding services that feels like you.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="ft4__grid">
          {/* Quick Links */}
          <div className="ft4__col">
            <div className="ft4__head">Quick Links</div>
            <div className="ft4__links">
              <a className="ft4__link" href="/">
                Home
              </a>
              <a className="ft4__link" href="/about">
                About Us
              </a>
              <a className="ft4__link" href="/venues">
                Venue
              </a>
              <a className="ft4__link" href="/gallery">
                Gallery
              </a>
              <a className="ft4__link" href="/packages">
                Package
              </a>
              <a className="ft4__link" href="/contact">
                Contact Us
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="ft4__col">
            <div className="ft4__head">Contact</div>

            <a className="ft4__line" href="tel:+917654444444">
              <span className="ft4__ico" aria-hidden="true">
                <FiPhoneCall />
              </span>
              <span className="ft4__text">+91 7654444444</span>
            </a>

            <a
              className="ft4__line"
              href="mailto:support@thedestinationweddingcompany.com"
            >
              <span className="ft4__ico" aria-hidden="true">
                <FiMail />
              </span>
              <span className="ft4__text">
                support@thedestinationweddingcompany.com
              </span>
            </a>

            <div className="ft4__addr">
              <span className="ft4__ico" aria-hidden="true">
                <HiOutlineLocationMarker />
              </span>
              <span className="ft4__addrText">Bengaluru, Karnataka 560102</span>
            </div>

            <div className="ft4__mini">Mon–Sat · Replies within 24 hours</div>
          </div>

          {/* Social */}
          <div className="ft4__col">
            <div className="ft4__head">Follow</div>

            <div className="ft4__social">
              <a
                className="ft4__socBtn"
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                className="ft4__socBtn"
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                className="ft4__socBtn"
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
              <a
                className="ft4__socBtn"
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                <FaXTwitter />
              </a>
            </div>

            <div className="ft4__note">
              Follow us for real wedding stories, venue highlights and decor
              inspiration.
            </div>

            <div className="ft4__pillRow">
              <span className="ft4__pill">Luxury Planning</span>
              <span className="ft4__pill">Verified Vendors</span>
              <span className="ft4__pill">On-ground Team</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="ft4__bottom">
          <span>
            © {new Date().getFullYear()} Destination Wedding. All rights
            reserved.
          </span>

          <div className="ft4__bottomLinks">
            <Link to="/privacy">Privacy Policy</Link>
            <span className="ft4__sep">•</span>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>

      {/* Floating buttons */}
      <div className="ft4__floatStack">
        <a
          className="ft4__floatBtn ft4__floatBtn--wa"
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <FaWhatsapp />
        </a>

        {showTop && (
          <button
            className="ft4__floatBtn ft4__floatBtn--top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            type="button"
          >
            <IoArrowUpOutline />
          </button>
        )}
      </div>
    </footer>
  );
};

export default Footer;