import React, { useState, useRef, useEffect } from 'react';
import './DropdownMenu.css';

const DropdownMenu = ({ items, isOpen, isMobile }) => {
  const [openSubmenu, setOpenSubmenu] = useState(null);

  if (!isOpen) return null;

  const handleSubmenuEnter = (index) => {
    if (!isMobile) setOpenSubmenu(index);
  };

  const handleSubmenuLeave = () => {
    if (!isMobile) setOpenSubmenu(null);
  };

  const handleSubmenuToggle = (index) => {
    if (isMobile) {
      setOpenSubmenu(openSubmenu === index ? null : index);
    }
  };

  return (
    <ul className={`dropdown-menu ${isMobile ? 'dropdown-menu--mobile' : ''}`}>
      {items.map((item, index) => (
        <li
          key={index}
          className={`dropdown-item ${item.submenu ? 'has-submenu' : ''}`}
          onMouseEnter={() => handleSubmenuEnter(index)}
          onMouseLeave={handleSubmenuLeave}
        >
          <a
            href={item.path}
            className="dropdown-link"
            onClick={(e) => {
              if (item.submenu) {
                e.preventDefault();
                handleSubmenuToggle(index);
              }
            }}
          >
            {item.label}
            {item.submenu && (
              <span className="submenu-arrow">
                {isMobile
                  ? (openSubmenu === index ? '▲' : '▼')
                  : '›'}
              </span>
            )}
          </a>
          {item.submenu && (
            <ul className={`submenu ${openSubmenu === index ? 'submenu--open' : ''}`}>
              {item.submenu.map((sub, subIndex) => (
                <li key={subIndex} className="submenu-item">
                  <a href={sub.path} className="submenu-link">{sub.label}</a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
};

export default DropdownMenu;
