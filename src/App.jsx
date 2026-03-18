// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "./components/Header";
import Footer from "./components/Footer";

// ✅ Home sections
import HeroVideoBanner from "./pages/HeroVideoBanner";
import WeddingCategoriesSection from "./pages/WeddingCategoriesSection";
import AboutUsSection from "./pages/AboutUsSection";
import VenuesSection from "./pages/VenuesSection";
import TimelessMemoriesSection from "./pages/TimelessMemoriesSection";
import DestinationTilesSection from "./pages/DestinationTilesSection";
import WeddingPackagesCompact from "./pages/WeddingPackagesCompact";
import HeroSection from "./pages/HeroSection";
import FaqSection from "./pages/FaqSection";
import InquirySection from "./pages/InquirySection";
import NextShowcaseSection from "./pages/NextShowcaseSection";
import CapturingMagicSection from "./pages/CapturingMagicSection";
import TestimonialsSection from "./pages/TestimonialsSection";
import WeddingNewsSection from "./pages/WeddingNewsSection";
import StartPlanningCTA from "./pages/StartPlanningCTA";

// ✅ Pages
import ContactUs from "./pages/ContactUs";
import About from "./pages/About";
import Venue from "./pages/Venue"; // ✅ NEW: Venue page route
import Gallery from "./pages/Gallery";
import Packages from "./pages/Packages";

function HomePage() {
  return (
    <>

     <Helmet>
        <title>Destination Wedding Planner for Your Dream Celebration</title>

        <meta
          name="description"
          content="We are your trusted Destination Wedding Planner, crafting luxury weddings with care, style, and seamless execution across India."
        />

    
      </Helmet>
     
      <HeroVideoBanner />

      <WeddingCategoriesSection />

      <AboutUsSection />

      <VenuesSection />

      {/* ✅ Gallery section can use id="gallery" (Timeless/Showcase) */}
      <TimelessMemoriesSection />

      <DestinationTilesSection />

      {/* ✅ Packages section should have id="services" (or change Header links) */}
      <WeddingPackagesCompact />

      <HeroSection />

      <FaqSection />

      {/* ✅ Plan section should have id="plan" */}
      <InquirySection />

      <NextShowcaseSection />

      <CapturingMagicSection />

      <TestimonialsSection />

      <WeddingNewsSection />

      <StartPlanningCTA />
    </>
  );
}

export default function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* ✅ About page route */}
        <Route
          path="/about"
          element={
            <div style={{ paddingTop: 86 }}>
              <About />
            </div>
          }
        />

        {/* ✅ Venue page route (NEW) */}
        <Route
          path="/venue"
          element={
            <div style={{ paddingTop: 86 }}>
              <Venue />
            </div>
          }
        />
<Route
  path="/gallery"
  element={
    <div style={{ paddingTop: 86 }}>
      <Gallery />
    </div>
  }
/>

<Route
  path="/packages"
  element={
    <div style={{ paddingTop: 86 }}>
      <Packages />
    </div>
  }
/>
        {/* ✅ Contact route */}
        <Route
          path="/contact"
          element={
            <div style={{ paddingTop: 86 }}>
              <ContactUs />
            </div>
          }
        />

        {/* ✅ 404 fallback */}
        <Route
          path="*"
          element={
            <div style={{ padding: "120px 16px", textAlign: "center" }}>
              <h2 style={{ marginBottom: 8 }}>Page not found</h2>
              <p style={{ opacity: 0.75 }}>
                The page you are looking for doesn’t exist.
              </p>
              <div style={{ marginTop: 14 }}>
                <a href="/" style={{ textDecoration: "underline" }}>
                  Go Home
                </a>
              </div>
            </div>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}