import React from "react";
import "../assets/skillsSection.css";

export default function SkillsSection() {
  const tabs = [
    "Artificial Intelligence (AI)",
    "Python",
    "Microsoft Excel",
    "AI Agents & Agentic AI",
    "Digital Marketing",
    "Amazon AWS",
  ];

  const courses = [
    {
      title: "The AI Engineer Course 2025: Complete AI Engineer Bootcamp",
      instructor: "365 Careers",
      rating: "4.6",
      reviews: "10,801",
      price: "£349.99",
      badge: "Bestseller",
    },
    {
      title: "Intro to AI Agents and Agentic AI",
      instructor: "365 Careers",
      rating: "4.4",
      reviews: "895",
      price: "£349.99",
      badge: "Bestseller",
    },
    {
      title: "Artificial Intelligence (AI) Foundations for Developers",
      instructor: "Rahul Rajat Singh",
      rating: "5.0",
      reviews: "21",
      price: "£349.99",
      badge: "Highest Rated",
    },
    {
      title: "The Complete Guide To AI Powered Salesforce Development",
      instructor: "Matt Gerry",
      rating: "4.8",
      reviews: "74",
      price: "£349.99",
      badge: "Hot & New",
    },
  ];

  return (
    <section className="skills-section">
      <h2 className="skills-title">Skills to transform your career and life</h2>
      <p className="skills-subtitle">
        From critical skills to technical topics, Udemy supports your professional development.
      </p>

      {/* Tabs */}
      <div className="skills-tabs">
        {tabs.map((tab, i) => (
          <button key={i} className={`tab ${i === 0 ? "active" : ""}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="skills-courses">
        {courses.map((c, index) => (
          <div className="course-card" key={index}>
            <div className="placeholder-img">Placeholder</div>

            <h3 className="course-title">{c.title}</h3>
            <p className="course-instructor">{c.instructor}</p>

            <div className="rating-row">
              <span className="rating-value">{c.rating}</span>
              <span className="rating-count">{c.reviews} ratings</span>
            </div>

            <span className="course-price">{c.price}</span>

            <span className="course-badge">{c.badge}</span>
          </div>
        ))}

        {/* Right Arrow */}
        <button className="right-arrow">›</button>
      </div>

      <button className="show-all">
        Show all Artificial Intelligence (AI) courses →
      </button>
    </section>
  );
}
