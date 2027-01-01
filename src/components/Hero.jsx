import React from 'react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-grid">
          {/* Left: Hero Text Content */}
          <div className="hero-content reveal-fade-up">
            <div className="hero-kicker-wrapper">
              <span className="hero-kicker">{profile.kicker}</span>
              <span className="kicker-line"></span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <br />
              <span className="hero-name">{profile.name}</span>
              <br />
              <span className="hero-subtitle-italic">{profile.title}</span>
            </h1>

            <p className="hero-bio">{profile.hero_bio}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                <span>Explore My Work</span>
                <svg
                  className="btn-arrow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="#contact" className="btn-secondary">
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right: Hero Portrait / Image */}
          <div className="hero-visual reveal-fade-left">
            <div className="hero-image-frame">
              <div className="hero-image-backdrop"></div>
              <img
                src={profile.profile_image}
                alt={profile.name}
                className="hero-portrait-img"
                loading="eager"
              />
              <div className="hero-floating-badge">
                <span className="badge-dot"></span>
                <span className="badge-text">Open to Internship Opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Info Bar (Matching Reference Panel 1) */}
        <div className="hero-info-bar-container reveal-fade-up">
          <div className="hero-info-bar">
            {/* Email Item */}
            <a href={`mailto:${profile.email}`} className="info-item">
              <span className="info-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </span>
              <span className="info-text">{profile.email}</span>
            </a>

            <div className="info-divider"></div>

            {/* Location Item */}
            <div className="info-item">
              <span className="info-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </span>
              <span className="info-text">{profile.location}</span>
            </div>

            <div className="info-divider"></div>

            {/* LinkedIn / GitHub Item */}
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="info-item"
            >
              <span className="info-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </span>
              <span className="info-text">www.linkedin.com/in/tamanna-suthar-6917a9423</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
