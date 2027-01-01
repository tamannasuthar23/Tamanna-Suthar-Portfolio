import React, { useState } from 'react';
import { profile } from '../data/portfolioData';

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    const nextErrors = {};
    if (name.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.length < 2) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (message.length < 10) {
      nextErrors.message = 'Please enter at least 10 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      if (!accessKey) {
        onShowToast(
          'Email service not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY to .env.',
          'error'
        );
        return;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          subject,
          message,
          from_name: name,
          replyto: email,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        onShowToast(result.message || 'Unable to send message. Please try again.', 'error');
        return;
      }

      onShowToast(`Thank you, ${name}! Your message has been sent.`, 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      onShowToast('Unable to send message right now. Please try again later.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        <div className="contact-card reveal-fade-up">
          <div className="contact-grid">
            {/* Left: Contact Details & Script Accent */}
            <div className="contact-info-col">
              <div className="contact-info-header">
                <span className="contact-kicker">GET IN TOUCH</span>
                <h2 className="contact-title">Let&apos;s Connect</h2>
                <p className="contact-subtitle">
                  I&apos;m open to internship opportunities, learning experiences, and meaningful
                  collaborations where I can improve my development skills and contribute to
                  practical projects.
                </p>
              </div>

              <div className="contact-links-list">
                {/* Email Link */}
                <a href={`mailto:${profile.email}`} className="contact-link-row">
                  <span className="contact-icon-circle">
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
                  <div className="contact-link-text">
                    <span className="contact-link-label">Email Me</span>
                    <span className="contact-link-val">{profile.email}</span>
                  </div>
                </a>

                {/* Location */}
                <div className="contact-link-row">
                  <span className="contact-icon-circle">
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
                  <div className="contact-link-text">
                    <span className="contact-link-label">Location</span>
                    <span className="contact-link-val">Available Worldwide / Remote</span>
                  </div>
                </div>

                {/* LinkedIn */}
                {profile.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-row"
                  >
                    <span className="contact-icon-circle">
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
                    <div className="contact-link-text">
                      <span className="contact-link-label">LinkedIn</span>
                      <span className="contact-link-val">Connect on LinkedIn</span>
                    </div>
                  </a>
                )}

                {/* GitHub */}
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-row"
                  >
                    <span className="contact-icon-circle">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                      </svg>
                    </span>
                    <div className="contact-link-text">
                      <span className="contact-link-label">GitHub</span>
                      <span className="contact-link-val">Follow on GitHub</span>
                    </div>
                  </a>
                )}
              </div>

              {/* Script Signature (matching bottom script in reference panel 6) */}
              <div className="contact-script-signature">
                <p className="script-thanks">Thank you for visiting my portfolio ♡</p>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="contact-form-col">
              <form className="contact-form" id="contactForm" onSubmit={handleSubmit} noValidate>
                <div className="form-messages" id="formMessages"></div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="id_name" className="form-label">
                      Full Name <span className="req">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="id_name"
                      className="form-input"
                      placeholder="Your Full Name"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                    <span className={`field-error${errors.name ? ' active' : ''}`} id="nameError">
                      {errors.name || ''}
                    </span>
                  </div>

                  <div className="form-group">
                    <label htmlFor="id_email" className="form-label">
                      Email Address <span className="req">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="id_email"
                      className="form-input"
                      placeholder="Your Email Address"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                    <span
                      className={`field-error${errors.email ? ' active' : ''}`}
                      id="emailError"
                    >
                      {errors.email || ''}
                    </span>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="id_subject" className="form-label">
                    Subject <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    id="id_subject"
                    className="form-input"
                    placeholder="Subject / Project Inquiry"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                  />
                  <span
                    className={`field-error${errors.subject ? ' active' : ''}`}
                    id="subjectError"
                  >
                    {errors.subject || ''}
                  </span>
                </div>

                <div className="form-group">
                  <label htmlFor="id_message" className="form-label">
                    Message <span className="req">*</span>
                  </label>
                  <textarea
                    name="message"
                    id="id_message"
                    className="form-textarea"
                    placeholder="Tell me about your project, goals, or inquiry..."
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                  <span
                    className={`field-error${errors.message ? ' active' : ''}`}
                    id="messageError"
                  >
                    {errors.message || ''}
                  </span>
                </div>

                <button
                  type="submit"
                  className={`btn-submit${isSubmitting ? ' loading' : ''}`}
                  id="submitBtn"
                  disabled={isSubmitting}
                >
                  <span className="btn-text">Send Message</span>
                  <span className="btn-spinner" aria-hidden="true"></span>
                  <svg
                    className="btn-send-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
