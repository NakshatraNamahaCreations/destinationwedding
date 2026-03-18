import React, { useState } from "react";
import "./AboutSection.css";

const AboutSection = () => {
  const [openVideo, setOpenVideo] = useState(false);

  return (
    <section className="abt">
      <div className="abt__container">
        <div className="abt__layout">
          {/* LEFT CONTENT BOX (overlapping card like screenshot) */}
          <div className="abt__card">
            <div className="abt__tiny">Welcome To Our Wedco</div>

            <h2 className="abt__title">
              We Are Sharing Everything With <br />
              You Forever
            </h2>

            <p className="abt__p">
              We are creative for flawless execution. WedCo takes pride in being the most
              preferred event management companies all over the world since, 1995!
            </p>

            <p className="abt__p">
              We’ve delivered fabulous wedding event experiences over the last two decades
              and are now poised to chart out a whole new growth story. We have hosted the
              most great reputed company ever!. We make our best to make your event
              memorable and unforgettable.
            </p>

            <div className="abt__actions">
              <a className="abt__btn abt__btn--outline" href="/about">
                Read More <span className="abt__arrow">→</span>
              </a>

              <button
                type="button"
                className="abt__watch"
                onClick={() => setOpenVideo(true)}
              >
                <span className="abt__play">▶</span>
                <span className="abt__watchText">Watch Video!</span>
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="abt__imageWrap">
            <img
              className="abt__image"
              src="https://images.pexels.com/photos/2959192/pexels-photo-2959192.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Wedding couple"
            />
          </div>
        </div>
      </div>

      {/* VIDEO MODAL */}
      {openVideo && (
        <div className="abt__modal" onClick={() => setOpenVideo(false)}>
          <div className="abt__modalBox" onClick={(e) => e.stopPropagation()}>
            <button className="abt__close" onClick={() => setOpenVideo(false)} type="button">
              ✕
            </button>

            {/* Replace the src with your youtube video */}
            <iframe
              className="abt__iframe"
              src="https://www.youtube.com/embed/ScMzIvxBSi4"
              title="Wedding video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutSection;
