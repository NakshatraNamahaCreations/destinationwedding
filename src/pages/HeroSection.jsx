import React, { useEffect, useRef, useState } from "react";
import "./HeroSection.css";
import heroVideo from "../../public/dsvideo.mp4";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sec = sectionRef.current;
    const vid = videoRef.current;
    if (!sec || !vid) return;

    // ✅ Ensure it doesn't play before reaching section
    try {
      vid.pause();
      vid.currentTime = 0;
    } catch (e) {}

    let wasIntersecting = false;

    const safePlayFromStart = async () => {
      try {
        if (!vid) return;
        vid.currentTime = 0; // ✅ always start from beginning
        const p = vid.play();
        if (p && typeof p.then === "function") await p;
      } catch (e) {
        // Autoplay may be blocked if not muted (keep muted!)
      }
    };

    const safePause = () => {
      try {
        if (!vid) return;
        vid.pause();
      } catch (e) {}
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        try {
          const now = !!entry.isIntersecting;

          // ✅ Play only when entering (not continuously resetting while still visible)
          if (now && !wasIntersecting) {
            wasIntersecting = true;
            safePlayFromStart();
          }

          // ✅ Pause when leaving
          if (!now && wasIntersecting) {
            wasIntersecting = false;
            safePause();
          }
        } catch (e) {}
      },
      { threshold: 0.35 }, // ✅ play when 35% visible (change to 0.2 if you want earlier)
    );

    io.observe(sec);

    // ✅ Pause when tab is hidden
    const onVis = () => {
      try {
        if (document.hidden) safePause();
      } catch (e) {}
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      try {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
      } catch (e) {}
    };
  }, []);

  return (
    <section className="heroOnly" ref={sectionRef} aria-label="Hero video section">
      <div className="heroOnly__bg" aria-hidden="true">
        <video
          ref={videoRef}
          className={`heroOnly__video ${ready ? "is-ready" : ""}`}
          src={heroVideo}
          loop
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => {
            try {
              setReady(true);
            } catch (e) {}
          }}
        />
        <div className="heroOnly__grain" />
      </div>
    </section>
  );
}
