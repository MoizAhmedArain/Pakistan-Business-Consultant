import { Link } from 'react-router-dom';
import Container from '../components/ui/Container';

export default function NotFoundPage() {
  return (
    <section className="py-20">
      <Container className="text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-blue">404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy-900">Page Not Found</h1>
        <p className="mt-3 text-sm text-text-muted">
          The requested page could not be found. Return to the Pakistan Business Consultants home page.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-hover"
        >
          Go to Home
        </Link>
      </Container>
    </section>
  );
}
