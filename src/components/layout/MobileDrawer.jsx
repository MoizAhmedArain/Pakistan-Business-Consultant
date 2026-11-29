import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/navigation';

function MobileNavItem({ item, onClose, depth = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = Boolean(item.children && item.children.length > 0);

  return (
    <li className="border-b border-gray-100 last:border-b-0">
      <div className="flex items-center justify-between gap-2">
        <Link
          to={item.to}
          onClick={onClose}
          style={{ paddingLeft: `${depth * 14 + 4}px` }}
          className={`flex-1 py-3 text-sm transition-colors ${
            expanded ? 'font-bold text-black' : 'font-medium text-gray-800 hover:text-brand-blue'
          }`}
        >
          {item.label}
        </Link>

        {hasChildren && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label} submenu`}
            aria-expanded={expanded}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded text-gray-600 hover:bg-gray-100 cursor-pointer"
          >
            {expanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {hasChildren && expanded && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden bg-gray-50/70 pb-1"
          >
            {item.children.map((child) => (
              <MobileNavItem key={child.label} item={child} onClose={onClose} depth={depth + 1} />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function MobileDrawer({ open, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    onClose();
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 min-[992px]:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50"
          />

          {/* Slide-out Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-[340px] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <span className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Menu
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-md text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-3" aria-label="Mobile Menu Links">
              <ul>
                {NAV_ITEMS.map((item) => (
                  <MobileNavItem key={item.label} item={item} onClose={onClose} />
                ))}
              </ul>
            </nav>

            <div className="border-t border-gray-200 bg-gray-50 p-5">
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    aria-label="Search site"
                    className="w-full rounded-full border border-gray-300 bg-white py-2 pl-4 pr-9 text-sm text-black placeholder:text-gray-400 focus:border-brand-blue focus:outline-none"
                  />
                  <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                </div>
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-hover cursor-pointer"
                >
                  Go
                </button>
              </form>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
