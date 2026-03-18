import React from "react";
import { createPortal } from "react-dom";
import "./HeroVideoBanner.css";

export default function WeddingPopupForm({ showPopup, setShowPopup }) {

  if (!showPopup) return null;

  return createPortal(

    <div className="weddingPopup">

      <div
        className="weddingPopup__overlay"
        onClick={() => setShowPopup(false)}
      />

      <div className="weddingPopup__card">

        <button
          className="weddingPopup__close"
          onClick={() => setShowPopup(false)}
        >
          ✕
        </button>

        <h2 className="weddingPopup__title">
          Plan Your Wedding
        </h2>

        <form className="weddingPopup__form">

          <input type="text" placeholder="Name" required />

          <input type="tel" placeholder="Phone" required />

          <input type="email" placeholder="Email" required />

          <input type="text" placeholder="Destination" />

          <div className="popupRow">
            <input type="number" placeholder="Guest Count (e.g. 150)" />
            <input type="date" />
          </div>

          <select>
            <option value="">Budget Range</option>
            <option>₹5L – ₹10L</option>
            <option>₹10L – ₹25L</option>
            <option>₹25L – ₹50L</option>
            <option>₹50L+</option>
          </select>

          <button type="submit" className="popupSubmit">
            Submit Enquiry
          </button>

        </form>

      </div>

    </div>,

    document.body
  );
}