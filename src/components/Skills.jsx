import React from 'react';
import { engineeringPractices, skillCategories } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="toolkit-section">
      <div className="container toolkit-container">
        {/* Botanical Vector Accent (matching the olive branch in reference panel 5) */}
        <div className="botanical-accent" aria-hidden="true">
          <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M180,290 Q120,200 140,80 Q145,40 160,10"
              stroke="#c4b5a5"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
            <path d="M140,80 Q100,60 90,90 Q120,100 140,80 Z" fill="#9e8571" opacity="0.35" />
            <path d="M145,110 Q190,100 195,130 Q160,135 145,110 Z" fill="#9e8571" opacity="0.3" />
            <path d="M135,150 Q90,135 85,165 Q115,170 135,150 Z" fill="#9e8571" opacity="0.4" />
            <path d="M142,185 Q195,180 190,210 Q155,210 142,185 Z" fill="#9e8571" opacity="0.35" />
            <path d="M138,225 Q95,215 90,245 Q125,248 138,225 Z" fill="#9e8571" opacity="0.4" />
            <path d="M155,255 Q195,250 190,280 Q160,280 155,255 Z" fill="#9e8571" opacity="0.3" />
          </svg>
        </div>

        {/* Section Header */}
        <div className="section-kicker-wrapper reveal-fade-up">
          <span className="section-kicker">TOOLS &amp; SKILLS</span>
          <span className="kicker-line"></span>
        </div>

        <div className="toolkit-header reveal-fade-up">
          <h2 className="section-title">My Toolkit</h2>
          <p className="section-subtitle">
            Here are the technologies and tools I am learning and using while building practical
            web development projects.
          </p>
        </div>

        {/* Category Grids */}
        <div className="toolkit-categories">
          {skillCategories.map((cat) => (
            <div className="toolkit-category-group reveal-fade-up" key={cat.id}>
              <h3 className="category-title">{cat.name}</h3>
              <div className="skills-grid">
                {cat.skills.map((skill) => (
                  <div className="skill-card" key={skill.id}>
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct">{skill.proficiency}%</span>
                    </div>
                    <div className="skill-progress-track">
                      <div
                        className="skill-progress-fill"
                        style={{ width: `${skill.proficiency}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills & Engineering Practices Pills (Matching bottom of reference panel 5) */}
        <div className="practices-wrapper reveal-fade-up">
          <h4 className="practices-title">ENGINEERING PRACTICES &amp; WORKFLOWS</h4>
          <div className="practices-pills">
            {engineeringPractices.map((practice) => (
              <span className="practice-pill" key={practice}>
                {practice}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
