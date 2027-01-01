import React, { useEffect, useState } from 'react';
import { certificates } from '../data/portfolioData';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && selectedCert) {
        setSelectedCert(null);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section id="certificates" className="certificates-section">
      <div className="container certificates-container">
        <div className="section-kicker-wrapper reveal-fade-up">
          <span className="section-kicker">CERTIFICATES</span>
          <span className="kicker-line"></span>
        </div>

        <div className="certificates-header reveal-fade-up">
          <h2 className="section-title">Certifications &amp; Learning</h2>
          <p className="section-subtitle">
            Verified internships, technical courses, and hands-on bootcamps that reflect my
            continuous growth in full-stack web development and AI engineering.
          </p>
        </div>

        <div className="certificates-grid">
          {certificates.map((cert, index) => (
            <article
              className="certificate-card reveal-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
              key={cert.id}
            >
              <button
                type="button"
                className="certificate-preview-btn"
                title="Click to view full certificate"
                aria-label={`View ${cert.title} certificate`}
                onClick={() => setSelectedCert(cert)}
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} - ${cert.issuer}`}
                  className="certificate-thumb"
                  loading="lazy"
                />
                <span className="certificate-zoom-badge" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <polyline points="9 21 3 21 3 15"></polyline>
                    <line x1="21" y1="3" x2="14" y2="10"></line>
                    <line x1="3" y1="21" x2="10" y2="14"></line>
                  </svg>
                </span>
              </button>

              <div className="certificate-body">
                <div className="certificate-meta">
                  {cert.credential_type && (
                    <span className="certificate-badge">{cert.credential_type}</span>
                  )}
                  {cert.issue_date && (
                    <span className="certificate-date">{cert.issue_date}</span>
                  )}
                </div>
                <h3 className="certificate-title">{cert.title}</h3>
                <p className="certificate-issuer">{cert.issuer}</p>
                <p className="certificate-desc">{cert.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div
        className={`certificate-modal${selectedCert ? ' open' : ''}`}
        id="certificateModal"
        aria-hidden={!selectedCert}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificateModalTitle"
      >
        <div
          className="certificate-modal-backdrop"
          onClick={() => setSelectedCert(null)}
        ></div>
        <div className="certificate-modal-dialog">
          <button
            type="button"
            className="certificate-modal-close"
            id="certificateModalClose"
            aria-label="Close certificate preview"
            onClick={() => setSelectedCert(null)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <img
            src={selectedCert ? selectedCert.image : ''}
            alt={selectedCert ? `${selectedCert.title} - ${selectedCert.issuer}` : ''}
            id="certificateModalImg"
            className="certificate-modal-img"
          />
          <div className="certificate-modal-caption">
            <h3 id="certificateModalTitle" className="certificate-modal-title">
              {selectedCert ? selectedCert.title : ''}
            </h3>
            <p id="certificateModalIssuer" className="certificate-modal-issuer">
              {selectedCert ? selectedCert.issuer : ''}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
