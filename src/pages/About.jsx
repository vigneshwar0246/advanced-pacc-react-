
import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="section-eyebrow">OUR STORY / 7MINS</span>

          <h1>
            MORE THAN
            <br />
            <span>JUST TIME.</span>
          </h1>

          <p>
            We believe that every second carries a story.
            7MINS brings together timeless design,
            refined craftsmanship, and modern elegance
            to create watches that make every moment matter.
          </p>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85"
            alt="Elegant premium wristwatch"
          />
        </div>
      </section>

      <section className="about-mission">
        <span className="section-eyebrow">OUR PHILOSOPHY</span>

        <h2>
          Time is precious.
          <br />
          <span>Your style should be timeless.</span>
        </h2>

        <p>
          At 7MINS, we create more than accessories.
          We create pieces that complement your individuality.
          From minimal everyday designs to bold statement
          watches, our collection celebrates confidence,
          simplicity, and elegance.
        </p>
      </section>

      <section className="about-values">
        <div className="about-value">
          <span>01</span>
          <h3>TIMELESS DESIGN</h3>
          <p>
            Clean silhouettes and refined aesthetics
            that remain stylish through every season.
          </p>
        </div>

        <div className="about-value">
          <span>02</span>
          <h3>ATTENTION TO DETAIL</h3>
          <p>
            Every element is thoughtfully selected
            to create a sophisticated experience.
          </p>
        </div>

        <div className="about-value">
          <span>03</span>
          <h3>MODERN ELEGANCE</h3>
          <p>
            A perfect balance between contemporary
            style and classic inspiration.
          </p>
        </div>
      </section>

      <section className="about-cta">
        <span className="section-eyebrow">DISCOVER 7MINS</span>

        <h2>
          Make every
          <br />
          <span>second count.</span>
        </h2>

        <Link to="/home" className="hero-button">
          EXPLORE OUR COLLECTION
        </Link>
      </section>
    </main>
  );
}

export default About;
