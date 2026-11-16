import React from 'react';
import './LogoSection.css';

const LogoSection = () => {
  return (
    <div className="logo-section">
      <div className="logo-section__inner">
        <div className="logo-section__logo-wrap">
          <a href="/" className="logo-section__logo-link">
            <img
              src="https://pbck.pk/wp-content/uploads/2020/08/main_logo-png_415x400.png"
              alt="Pakistan Business Consultants Logo"
              className="logo-section__img"
            />
          </a>
        </div>
        <div className="logo-section__text-wrap">
          <a href="/" className="logo-section__company-link">
            <h1 className="logo-section__company-name">PAKISTAN BUSINESS CONSULTANTS</h1>
            <p className="logo-section__tagline">COST &amp; MANAGEMENT ACCOUNTANTS FIRM &amp; LEGAL ADVISOR</p>
          </a>
        </div>
      </div>
    </div>
  );
};

export default LogoSection;
