import { useLocation, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { SERVICE_PAGES } from '../data/servicePages';
import { ArrowRight } from 'lucide-react';

const ROUTE_ALIASES = {
  '/income-tax/': '/income-tax-services-in-karachi-pakistan/',
  '/sale-tax-supplies/': '/sales-tax-on-supplies-services-in-karachi/',
  '/sales-tax-service/': '/sales-tax-services-srb-in-karachi/',
  '/customs/': '/customs-and-psw-services-in-karachi/',
};

// Helper components
function Hero({ title, subtitle, image }) {
  const bgImage = image
    ? `url(${image}), url('/images/temporary/hero-2-tax-consultants.jpg')`
    : `url('/images/temporary/hero-2-tax-consultants.jpg')`;

  return (
    <section
      className="relative bg-cover bg-center bg-[var(--color-navy-900)]"
      style={{ backgroundImage: bgImage }}
    >
      <div className="bg-[var(--color-navy-900)]/75 absolute inset-0" />
      <Container>
        <div className="relative py-24 md:py-32 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold font-[var(--font-primary)]"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              className="mt-4 text-lg md:text-xl max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </Container>
    </section>
  );
}

function ServiceList({ services }) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {services.map((s, i) => (
        <motion.div
          key={i}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          whileHover={{ y: -2, boxShadow: '0 8px 20px rgba(0,0,0,0.07)' }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <h3 className="font-bold text-[var(--color-navy-900)] mb-2 font-[var(--font-primary)]">{s.title}</h3>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}

function RelatedLinks({ links }) {
  if (!links || links.length === 0) return null;
  return (
    <div className="mt-12">
      <h4 className="font-semibold text-[var(--color-navy-900)] mb-4">Related Services</h4>
      <ul className="space-y-2">
        {links.map((l, i) => (
          <li key={i}>
            <Link
              to={l.to}
              className="inline-flex items-center text-[var(--color-brand-blue)] hover:underline"
            >
              {l.label}
              <ArrowRight size={14} className="ml-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ServicePage() {
  const { pathname } = useLocation();
  const normalizedPath = ROUTE_ALIASES[pathname] || pathname;
  const page = SERVICE_PAGES[normalizedPath];

  if (!page) {
    // unknown route – fallback to NotFound or placeholder
    return <Navigate to="*" replace />;
  }

  const {
    title,
    subtitle,
    heroImage,
    intro,
    services,
    relatedLinks,
    ctaText,
    breadcrumbs,
  } = page;

  return (
    <div>
      {/* Breadcrumbs */}
      <Container className="py-4">
        <Breadcrumbs crumbs={breadcrumbs || [{ label: 'Home', to: '/' }, { label: title }]} />
      </Container>

      {/* Hero */}
      {heroImage && <Hero title={title} subtitle={subtitle} image={heroImage} />}

      {/* Intro */}
      <section className="py-12 bg-white">
        <Container>
          <motion.p
            className="text-[var(--color-navy-900)] text-lg leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {intro}
          </motion.p>
        </Container>
      </section>

      {/* Services list */}
      <section className="py-12 bg-[#F4F6F9]">
        <Container>
          <h3 className="text-2xl font-bold text-[var(--color-navy-900)] mb-6 font-[var(--font-primary)] text-center">
            What We Offer
          </h3>
          <ServiceList services={services} />
          {ctaText && (
            <div className="mt-8 text-center">
              <Link
                to="/contact-us/"
                className="inline-block bg-[var(--color-brand-blue)] text-white px-6 py-3 rounded-full hover:bg-[var(--color-brand-blue)]/90 transition"
              >
                {ctaText}
              </Link>
            </div>
          )}
        </Container>
      </section>

      {/* Related Links */}
      <section className="py-8 bg-white">
        <Container>
          <RelatedLinks links={relatedLinks} />
        </Container>
      </section>
    </div>
  );
}
