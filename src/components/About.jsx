import React from 'react';
import { profile } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        {/* Section Header */}
        <div className="section-kicker-wrapper reveal-fade-up">
          <span className="section-kicker">{profile.about_kicker}</span>
          <span className="kicker-line"></span>
        </div>

        <div className="about-grid">
          {/* Left: Text & Strengths */}
          <div className="about-content reveal-fade-up">
            <h2 className="about-heading">{profile.about_title}</h2>

            <p className="about-paragraph">{profile.about_bio_p1}</p>

            <p className="about-paragraph">{profile.about_bio_p2}</p>

            <p className="about-paragraph">
              My goal is to grow as a Full-Stack Software Developer, strengthen my technical
              capabilities, and contribute to impactful software projects through continuous
              learning and practical experience.
            </p>

            {/* Bullet Strengths List (Matching reference circular icons) */}
            <div className="about-strengths-list">
              {profile.strengths.map((strength) => (
                <div className="strength-item" key={strength}>
                  <span className="strength-bullet-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span className="strength-text">{strength}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Workspace Photo & Handwritten Note */}
          <div className="about-visual reveal-fade-left">
            <div className="about-image-card">
              <img
                src={profile.about_image}
                alt="Workspace Setup"
                className="about-img"
                loading="lazy"
              />
            </div>

            {/* Editorial Handwritten Callout */}
            <div className="about-script-card">
              <p className="about-script-text">&quot;{profile.about_script_quote}&quot;</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
