import { Link, useSearchParams } from 'react-router-dom';
import Container from '../components/ui/Container';
import { NAV_ITEMS } from '../data/navigation';

function flattenNavItems(items) {
  const flat = [];
  for (const item of items) {
    flat.push({ label: item.label, to: item.to, isPlaceholder: item.isPlaceholder });
    if (item.children) {
      flat.push(...flattenNavItems(item.children));
    }
  }
  return flat;
}

export default function SearchPage() {
  const [params] = useSearchParams();
  const query = (params.get('q') || '').trim();
  const allRoutes = flattenNavItems(NAV_ITEMS);
  const matches = query
    ? allRoutes.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))
    : allRoutes;

  return (
    <section className="py-16">
      <Container>
        <h1 className="text-2xl font-extrabold text-black sm:text-3xl">
          Search Results {query ? `for "${query}"` : ''}
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          Showing {matches.length} matching navigation destination{matches.length === 1 ? '' : 's'}.
        </p>

        {matches.length > 0 ? (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((item) => (
              <li key={`${item.label}-${item.to}`}>
                <Link
                  to={item.to}
                  className="block rounded-lg border border-gray-200 bg-white p-4 text-sm font-semibold text-navy-900 transition-colors hover:border-brand-blue hover:text-brand-blue"
                >
                  {item.label}
                  {item.isPlaceholder && (
                    <span className="ml-2 text-[11px] font-normal text-text-muted">
                      (Placeholder)
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 rounded-lg border border-gray-200 bg-nav-surface p-6 text-sm text-text-muted">
            No matching services or pages found. Try searching for &ldquo;Tax&rdquo;, &ldquo;SECP&rdquo;,
            or &ldquo;Customs&rdquo;.
          </div>
        )}
      </Container>
    </section>
  );
}
