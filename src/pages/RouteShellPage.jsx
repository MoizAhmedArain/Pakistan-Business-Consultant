import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Container from '../components/ui/Container';

export default function RouteShellPage({ title }) {
  const location = useLocation();

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mb-6 text-[13px] text-text-muted">
          <Link to="/" className="text-brand-blue-hover hover:text-brand-blue-dark">
            Home
          </Link>{' '}
          <span className="mx-1.5">/</span>
          <span>{title}</span>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
          <span className="inline-block rounded bg-nav-surface px-2.5 py-1 text-xs font-semibold text-navy-900">
            Route Active: {location.pathname}
          </span>
          <h1 className="mt-3 text-2xl font-extrabold text-black sm:text-3xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted">
            This secondary route is wired in the Phase 2 navigation shell. Full page content and
            service templates will be implemented in Phase 6 after the home page sections are
            completed and verified.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded bg-brand-blue px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </Container>
    </section>
  );
}
