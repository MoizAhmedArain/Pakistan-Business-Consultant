import React, { useState, useRef, useEffect, useCallback } from 'react';
import DropdownMenu from './DropdownMenu';
import { navItems } from '../data/navData';
import './Navbar.css';

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const [activeNav, setActiveNav] = useState('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navRef = useRef(null);
  const hoverTimeout = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseEnter = (id) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setOpenDropdown(id);
  };

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 100);
  };

  const handleNavItemClick = (item) => {
    setActiveNav(item.id);
    if (!item.hasDropdown) {
      setMobileMenuOpen(false);
    }
  };

  const handleMobileDropdownToggle = (id) => {
    setOpenMobileDropdown(openMobileDropdown === id ? null : id);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.open(`https://pbck.pk/?s=${encodeURIComponent(searchQuery)}`, '_blank');
    }
  };

  return (
    <nav className="navbar" ref={navRef} aria-label="Main Navigation">
      <div className="navbar__inner">
        {/* Desktop Navigation */}
        <ul className="navbar__list">
          {navItems.map((item) => (
            <li
              key={item.id}
              className={`navbar__item ${item.hasDropdown ? 'navbar__item--has-dropdown' : ''} ${activeNav === item.id ? 'navbar__item--active' : ''}`}
              onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.id)}
              onMouseLeave={() => item.hasDropdown && handleMouseLeave()}
            >
              <a
                href={item.path}
                className="navbar__link"
                onClick={(e) => {
                  if (item.hasDropdown) {
                    e.preventDefault();
                    setOpenDropdown(openDropdown === item.id ? null : item.id);
                  }
                  handleNavItemClick(item);
                }}
                aria-haspopup={item.hasDropdown ? 'true' : undefined}
                aria-expanded={item.hasDropdown ? openDropdown === item.id : undefined}
              >
                {item.label}
                {item.hasDropdown && <span className="navbar__arrow">▾</span>}
              </a>
              {item.hasDropdown && item.dropdown && (
                <DropdownMenu
                  items={item.dropdown}
                  isOpen={openDropdown === item.id}
                  isMobile={false}
                />
              )}
            </li>
          ))}
        </ul>

        {/* Search Icon */}
        <div className="navbar__search">
          <button
            className="navbar__search-btn"
            aria-label="Search"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
          {searchOpen && (
            <form className="navbar__search-form" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search..."
                className="navbar__search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="submit" className="navbar__search-submit">Go</button>
            </form>
          )}
        </div>

        {/* Hamburger Menu Button */}
        <button
          className={`navbar__hamburger ${mobileMenuOpen ? 'navbar__hamburger--open' : ''}`}
          aria-label="Toggle mobile menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="navbar__mobile-menu">
          <ul className="navbar__mobile-list">
            {navItems.map((item) => (
              <li key={item.id} className="navbar__mobile-item">
                <div className="navbar__mobile-row">
                  <a
                    href={item.path}
                    className={`navbar__mobile-link ${activeNav === item.id ? 'navbar__mobile-link--active' : ''}`}
                    onClick={(e) => {
                      if (item.hasDropdown) {
                        e.preventDefault();
                        handleMobileDropdownToggle(item.id);
                      } else {
                        setMobileMenuOpen(false);
                      }
                      handleNavItemClick(item);
                    }}
                  >
                    {item.label}
                  </a>
                  {item.hasDropdown && (
                    <button
                      className="navbar__mobile-toggle"
                      onClick={() => handleMobileDropdownToggle(item.id)}
                      aria-label={`Toggle ${item.label} dropdown`}
                    >
                      {openMobileDropdown === item.id ? '▲' : '▼'}
                    </button>
                  )}
                </div>
                {item.hasDropdown && item.dropdown && (
                  <DropdownMenu
                    items={item.dropdown}
                    isOpen={openMobileDropdown === item.id}
                    isMobile={true}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
