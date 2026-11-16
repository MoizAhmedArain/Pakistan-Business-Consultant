import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero__content">
        <div className="hero__inner">
          <h2 className="hero__heading">
            We're More Than Just<br />Business Advisors
          </h2>
          <p className="hero__subtext">
            We're branching out beyond traditional practice areas such as strategy, organization, and operations
            to develop next-generation areas of expertise.
          </p>
          <div className="hero__actions">
            <a href="/contact-us" className="hero__btn hero__btn--primary">
              CONTACT US
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
