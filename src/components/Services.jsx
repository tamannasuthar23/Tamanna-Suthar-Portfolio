import React from 'react';
import { services } from '../data/portfolioData';

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container services-container">
        {/* Section Header */}
        <div className="section-kicker-wrapper reveal-fade-up">
          <span className="section-kicker">SERVICES</span>
          <span className="kicker-line"></span>
        </div>

        <div className="services-header-content reveal-fade-up">
          <h2 className="section-title">How I Can Help</h2>
          <p className="section-subtitle">
            I offer a comprehensive suite of software development services tailored to engineer
            scalable, resilient, and performant web solutions.
          </p>
        </div>

        {/* Services Grid (2 Columns, matching reference composition) */}
        <div className="services-grid">
          {services.map((service, index) => (
            <div
              className="service-card reveal-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
              key={service.id}
            >
              <div className="service-icon-box">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
              </div>
              <div className="service-text-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Workspace Ambience Banner (Matching bottom aesthetic in reference panel 3) */}
        <div className="services-footer-banner reveal-fade-up">
          <div className="services-banner-inner">
            <div className="banner-text">
              <span className="banner-tag">SEAMLESS COLLABORATION</span>
              <h4 className="banner-title">
                Need a custom software solution or engineering support?
              </h4>
            </div>
            <a href="#contact" className="btn-primary banner-btn">
              <span>Discuss Your Project</span>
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
          </div>
        </div>
      </div>
    </section>
  );
}
