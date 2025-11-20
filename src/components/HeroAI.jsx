import React from "react";
import "../assets/HeroAI.css";

export default function HeroSection() {
  return (
    <section className="hero-container">
      <div className="hero-content">
        <h1>Reimagine your career in the AI era</h1>
        <p className="subtitle">
          Future-proof your skills with Personal Plan. Get access to a variety
          of fresh content from real-world experts.
        </p>

        <ul className="features-list">
          <li>🔍 Learn AI and more</li>
          <li>🎯 Prep for a certification</li>
          <li>🤖 Practice with AI coaching</li>
          <li>🚀 Advance your career</li>
        </ul>

        <button className="hero-button">Learn more</button>

        <p className="price-note">Starting at £204.00/month</p>
      </div>
    </section>
  );
}
