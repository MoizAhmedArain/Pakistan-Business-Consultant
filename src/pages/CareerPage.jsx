import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import Breadcrumbs from '../components/ui/Breadcrumbs';

const CAREER_CRUMBS = [
  { label: 'Home', to: '/' },
  { label: 'Career' },
];

export default function CareerPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[var(--color-navy-900)] py-14 text-white">
        <Container>
          <Breadcrumbs crumbs={CAREER_CRUMBS} dark />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-3 text-3xl md:text-4xl font-bold font-[var(--font-primary)]"
          >
            Career Opportunities
          </motion.h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-sm md:text-base leading-relaxed">
            Join the PBC team and grow your career in taxation, corporate law, and consulting.
          </p>
        </Container>
      </section>

      {/* Content */}
      <section className="py-16 bg-[#F4F6F9]">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <p className="text-[var(--color-navy-900)] text-lg leading-relaxed">
              At Pakistan Business Consultants, we are always looking for talented professionals who are passionate about delivering high‑quality advisory services.
            </p>
            <p className="text-[var(--color-navy-900)] text-lg leading-relaxed">
              Currently we do not have any open positions. Please check back later or send your resume to <a href="mailto:hr@pbck.pk" className="text-[var(--color-brand-blue)] hover:underline">hr@pbck.pk</a>.
            </p>
            <p className="text-[var(--color-navy-900)] text-lg leading-relaxed">
              For inquiries, feel free to contact us via the <Link to="/contact-us/" className="text-[var(--color-brand-blue)] hover:underline">Contact page</Link>.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
