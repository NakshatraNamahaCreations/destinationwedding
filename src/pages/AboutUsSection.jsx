import React from "react";
import "./AboutUsSection.css";
import { NavLink } from "react-router-dom";
import leftCouple from "../assets/wed1.png";
import rightMandap from "../assets/wed2.png";
import cardImg1 from "../assets/wed1.png";
import cardImg2 from "../assets/ct1.jpg";

export default function AboutUsSection() {
  return (
    <section className="aus" id="about">
      <div className="aus__wrap">
        <span className="aus__petal aus__petal--1" />
        <span className="aus__petal aus__petal--2" />
        <span className="aus__petal aus__petal--3" />
        <span className="aus__petal aus__petal--4" />
        <span className="aus__petal aus__petal--5" />

        <div className="ausTop">
          <div className="ausCircle ausCircle--left">
            <img
              className="ausCircle__img ausCircle__img--left"
              src={leftCouple}
              alt="Destination Wedding Couple"
            />
          </div>

          <div className="ausTop__content">
            <h2 className="ausTop__title">
              About Destination <br /> Weddings
            </h2>

            <p className="ausTop__sub">
             We are your trusted Destination Wedding Planner, helping couples turn their dream destination wedding into a beautiful, joyful reality anywhere in India. From the first idea to the final farewell, we design luxury weddings that feel personal, well planned, and affordable while staying comfortably within budget. Our promise is simple to make your destination wedding smooth, stress free, and truly unforgettable.
            </p>

           <NavLink to="/contact" className="ausBtn" style={{textDecoration:"none"}}>
  Get Started
</NavLink>
          </div>

          <div className="ausCircle ausCircle--right">
            <img
              className="ausCircle__img ausCircle__img--right"
              src={rightMandap}
              alt="Destination Wedding Setup"
            />

            <div className="ausPlayBadge" aria-hidden="true">
              <div className="ausPlayBadge__ring" />
              <div className="ausPlayBadge__btn">▶</div>
              <div className="ausPlayBadge__txt">WATCH</div>
            </div>
          </div>
        </div>

        <div className="ausBottom">
          <div className="ausStats">
            <div className="ausStat">
              <div className="ausStat__num">20k+</div>
              <div className="ausStat__lbl">Happy Couples</div>
            </div>

            <div className="ausStat">
              <div className="ausStat__num">500+</div>
              <div className="ausStat__lbl">Curated Venues</div>
            </div>
          </div>

          <div className="ausCards">
            <div className="ausCard">
              <div className="ausCard__imgWrap">
                <img
                  className="ausCard__img ausCard__img--card1"
                  src={cardImg1}
                  alt="Who We Are"
                />
              </div>

              <div className="ausCard__text">
                <h3 className="ausCard__title2">Who We Are</h3>
                <p className="ausCard__desc">
                  We are a passionate group of Destination Wedding Planners who care deeply about your love story. We believe that your wedding should be as unique as you are! That’s why we spend quality time understanding your needs and requirements and then handle everything for you, from finding your dream venue to managing every detail of your celebration on ground.
                </p>
                <span className="ausCard__link">Explore venues</span>
              </div>
            </div>

            <div className="ausCard">
              <div className="ausCard__imgWrap">
                <img
                  className="ausCard__img ausCard__img--card2"
                  src={cardImg2}
                  alt="Why We Started"
                />
              </div>

              <div className="ausCard__text">
                <h3 className="ausCard__title2">Why We Started</h3>
                <p className="ausCard__desc">
                 Planning a Destination Wedding is a daunting task! This is where we came in as a passionate Destination Wedding Planner to simplify your experience and provide transparency in our operations and deliver beautiful weddings in Bangalore, Kerala, Goa, and Mysore without compromising on quality.
                </p>
                <span className="ausCard__link">Browse ideas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
