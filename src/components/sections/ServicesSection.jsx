import Container from '../ui/Container';
import ServiceCard from '../ui/ServiceCard';
import { SERVICES } from '../../data/services';

/**
 * ServicesSection — 2×3 grid of service cards (Phase 4, Cycle 1)
 *
 * Layout: 3 columns on lg, 2 on md, 1 on mobile.
 * Matches reference WPBakery Rows 3–4.
 */
export default function ServicesSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-white" aria-label="Our Services">
      <Container>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
              to={service.to}
              openInNewTab={service.openInNewTab}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
