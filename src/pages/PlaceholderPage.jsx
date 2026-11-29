import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import Container from '../components/ui/Container';

export default function PlaceholderPage() {
  const { slug = 'service' } = useParams();
  const formattedTitle = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl rounded-xl border border-cyan-rail/50 bg-white p-8 shadow-card">
          <div className="flex items-center gap-3 text-brand-blue">
            <Info className="h-6 w-6 shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Documented Temporary Placeholder
            </span>
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-navy-900 sm:text-3xl">
            {formattedTitle}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">
            In the reference site (<code>https://pbck.pk/</code>), this navigation item points to{' '}
            <code>#</code> with no live destination page. This temporary placeholder keeps navigation
            functional without inventing unverified service copy.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded bg-brand-blue px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-hover"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              to="/contact-us/"
              className="inline-flex items-center rounded border border-gray-300 px-4 py-2.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-gray-50"
            >
              Contact PBCK
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
