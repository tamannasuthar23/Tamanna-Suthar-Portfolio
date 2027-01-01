import React, { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolioData';

const NAV_ITEMS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);

      const sections = document.querySelectorAll('section[id]');
      let currentSection = '';
      sections.forEach((section) => {
        if (window.scrollY + 120 >= section.offsetTop) {
          currentSection = section.id;
        }
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleDocumentClick(event) {
      if (
        mobileOpen &&
        drawerRef.current &&
        toggleRef.current &&
        !drawerRef.current.contains(event.target) &&
        !toggleRef.current.contains(event.target)
      ) {
        setMobileOpen(false);
      }
    }

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [mobileOpen]);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="header">
      <div className="header-inner container">
        <a href="#hero" className="brand-logo">
          <span className="brand-initials">TS</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <nav className="desktop-nav" id="desktopNav" aria-label="Main Navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav-link${activeSection === item.href.slice(1) ? ' active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a
            href={profile.resume_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-nav"
          >
            Resume
          </a>

          <button
            ref={toggleRef}
            className={`mobile-toggle${mobileOpen ? ' active' : ''}`}
            id="mobileToggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="bar bar-1"></span>
            <span className="bar bar-2"></span>
            <span className="bar bar-3"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        ref={drawerRef}
        className={`mobile-nav-drawer${mobileOpen ? ' open' : ''}`}
        id="mobileNavDrawer"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-nav-inner">
          <ul className="mobile-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-nav-footer">
            <a
              href="#contact"
              className="btn-primary mobile-cta"
              onClick={() => setMobileOpen(false)}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
