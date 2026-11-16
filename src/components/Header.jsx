import React from 'react';
import LogoSection from './LogoSection';
import Navbar from './Navbar';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header__social-bar">
        <nav className="header__socials" aria-label="Social media and contact links">
          <a className="header__social-link header__social-link--facebook" href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook">
            <img src="/facebook.svg" alt="" />
          </a>
          <a className="header__social-link header__social-link--instagram" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram">
            <img src="/instagram.svg" alt="" />
          </a>
          <a className="header__social-link header__social-link--linkedin" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <img src="/linkedin.svg" alt="" />
          </a>
          <a className="header__social-link header__social-link--twitter" href="https://x.com/" target="_blank" rel="noreferrer" aria-label="Twitter" title="Twitter">
            <img src="/x.svg" alt="" />
          </a>
          <a className="header__social-link header__social-link--email" href="/contact-us" aria-label="Email us" title="Email us">
            <img src="/gmail.svg" alt="" />
          </a>
          <a className="header__social-link header__social-link--youtube" href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube" title="YouTube">
            <img src="/youtube.svg" alt="" />
          </a>
        </nav>
      </div>
      {/* Logo + Company Name + Tagline */}
      <LogoSection />
      {/* Navigation Bar */}
      <Navbar />
    </header>
  );
};

export default Header;
