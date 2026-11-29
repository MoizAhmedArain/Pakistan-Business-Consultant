import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/navigation';

function DropdownPanel({ items, onNavigate, level = 1 }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <ul
      className={`min-w-[250px] bg-white py-2 shadow-xl border border-gray-100 ${
        level === 1
          ? 'border-t-2 border-t-brand-blue'
          : 'border-l-2 border-l-brand-blue'
      }`}
    >
      {items.map((child, idx) => {
        const hasNested = Boolean(child.children && child.children.length > 0);
        return (
          <li
            key={child.label}
            className="relative"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Link
              to={child.to}
              onClick={onNavigate}
              className="flex items-center justify-between gap-3 px-4 py-2 text-[13px] font-normal text-gray-800 transition-colors hover:bg-nav-surface hover:text-nav-active"
            >
              <span>{child.label}</span>
              {hasNested && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gray-400" />}
            </Link>

            {hasNested && hoveredIndex === idx && (
              <div className="absolute left-full top-0 z-50 pl-0.5">
                <DropdownPanel items={child.children} onNavigate={onNavigate} level={level + 1} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function NavBar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const wrapperRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpenMenu(null);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setSearchOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setSearchOpen(false);
        setOpenMenu(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div ref={wrapperRef} className="relative hidden min-[992px]:block border-y border-gray-200/80 bg-nav-surface">
      <div className="mx-auto flex w-full max-w-[1170px] items-center justify-between px-4">
        <nav aria-label="Primary Navigation" className="flex-1">
          <ul className="flex items-center divide-x divide-gray-200/90">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isActive = location.pathname === item.to;
              const isOpen = openMenu === item.label;

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenMenu(item.label)}
                  onMouseLeave={() => hasChildren && setOpenMenu(null)}
                >
                  <Link
                    to={item.to}
                    onFocus={() => hasChildren && setOpenMenu(item.label)}
                    className={`flex items-center gap-1 whitespace-nowrap px-2.5 py-5 text-[12.5px] font-medium transition-colors duration-150 xl:px-4 xl:text-[13px] ${
                      isActive || isOpen
                        ? 'text-nav-active'
                        : 'text-black hover:text-nav-active'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-nav-active' : 'text-gray-500'
                        }`}
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {hasChildren && isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full z-40"
                      >
                        <DropdownPanel
                          items={item.children}
                          onNavigate={() => setOpenMenu(null)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setSearchOpen((prev) => !prev)}
          aria-label={searchOpen ? 'Close search bar' : 'Open search bar'}
          aria-expanded={searchOpen}
          className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-gray-700 transition-colors hover:bg-white hover:text-nav-active cursor-pointer"
        >
          {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
        </button>
      </div>

      {/* Inline Floating Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-40 w-full border-b border-gray-200 bg-white shadow-lg"
          >
            <div className="mx-auto flex max-w-[1170px] justify-end px-4 py-3">
              <form onSubmit={handleSearchSubmit} className="flex w-full max-w-md items-center gap-2">
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services, tax guides, or consultants..."
                  aria-label="Search site"
                  className="w-full rounded border border-gray-300 px-3.5 py-2 text-sm text-black placeholder:text-gray-400 focus:border-brand-blue focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-hover cursor-pointer"
                >
                  Search
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
