import React, { useState } from 'react';
import { experiences } from '../data/portfolioData';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'internship', label: 'Internship' },
  { key: 'project', label: 'Projects' },
  { key: 'education', label: 'Education' },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <section id="projects" className="experience-projects-section">
      <div className="container exp-proj-container">
        <div className="section-kicker-wrapper reveal-fade-up">
          <span className="section-kicker">EXPERIENCE &amp; PROJECTS</span>
          <span className="kicker-line"></span>
        </div>

        <div className="exp-proj-layout">
          <div className="exp-column reveal-fade-up">
            <div className="exp-header">
              <h2 className="section-title">My Experience</h2>
              <p className="section-subtitle">
                Building practical software development skills through academic projects, internship
                experience, and independent learning. Focused on understanding application
                development, database management, backend functionality, and emerging technologies.
              </p>
            </div>

            <div className="timeline-filters">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  className={`filter-pill${activeFilter === f.key ? ' active' : ''}`}
                  data-filter={f.key}
                  onClick={() => setActiveFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="timeline-list">
              {experiences.map((exp) => (
                <div
                  className="timeline-item"
                  data-type={exp.exp_type}
                  key={exp.id}
                  style={{
                    display:
                      activeFilter === 'all' || activeFilter === exp.exp_type ? 'flex' : 'none',
                  }}
                >
                  <div className="timeline-node">
                    <span className="timeline-dot"></span>
                    <span className="timeline-line"></span>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-header-row">
                      <h3 className="timeline-role">{exp.title}</h3>
                      <span className="timeline-period">{exp.period}</span>
                    </div>
                    {(exp.organization || exp.location) && (
                      <h4 className="timeline-org">
                        {exp.organization}
                        {exp.location && (
                          <>
                            {' '}
                            &bull; <span className="timeline-loc">{exp.location}</span>
                          </>
                        )}
                      </h4>
                    )}
                    <p className="timeline-desc">{exp.description}</p>

                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="timeline-tags">
                        {exp.technologies.map((tag) => (
                          <span className="tech-tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {exp.exp_type === 'project' && (exp.github_url || exp.live_url) && (
                      <div className="project-actions" style={{ marginTop: '12px' }}>
                        {exp.github_url && (
                          <a
                            href={exp.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            View Project
                          </a>
                        )}
                        {exp.live_url && (
                          <a
                            href={exp.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            Live Project
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
