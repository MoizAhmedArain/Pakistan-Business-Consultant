import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';

/**
 * Build a label map from navigation items so we can resolve route labels.
 */
function buildLabelMap(items, map = {}) {
  for (const item of items) {
    if (item.to) map[item.to] = item.label;
    if (item.children) buildLabelMap(item.children, map);
  }
  return map;
}

const LABEL_MAP = buildLabelMap(NAV_ITEMS);

/**
 * Breadcrumbs — shows "Home > Parent > Current Page" for any route.
 * Accepts an optional `crumbs` prop to override automatic detection.
 * Falls back to parsing the pathname into segments.
 */
export default function Breadcrumbs({ crumbs, dark = false }) {
  const { pathname } = useLocation();

  const resolved = crumbs || (() => {
    const label = LABEL_MAP[pathname] || formatSlug(pathname);
    return [{ label: 'Home', to: '/' }, { label }];
  })();

  const textColor = dark ? 'text-blue-200' : 'text-[var(--color-text-muted)]';
  const separatorColor = dark ? 'text-blue-300' : 'text-[var(--color-text-muted)]';
  const activeColor = dark ? 'text-white' : 'text-[var(--color-brand-blue)]';
  const hoverColor = 'hover:text-[var(--color-brand-blue)]';

  return (
    <nav aria-label="Breadcrumb" className="py-3 px-0">
      <ol className={`flex flex-wrap items-center gap-1 text-sm ${textColor}`}>
        {resolved.map((crumb, i) => {
          const isLast = i === resolved.length - 1;
          return (
            <li key={i} className="flex items-center gap-1">
              {i > 0 && (
                <ChevronRight size={14} className={`${separatorColor} shrink-0`} />
              )}
              {isLast ? (
                <span className={`${activeColor} font-medium`}>
                  {crumb.label}
                </span>
              ) : (
                <Link
                  to={crumb.to}
                  className={`${hoverColor} transition-colors flex items-center gap-1`}
                >
                  {i === 0 && <Home size={13} className="shrink-0" />}
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function formatSlug(pathname) {
  const slug = pathname.replace(/^\/|\/$/g, '').split('/').pop() || '';
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
