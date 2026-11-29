import Container from '../ui/Container';
import { ASSETS } from '../../data/assets';
import { Link } from 'react-router-dom';

export default function WhyChooseSection() {
  return (
    <section className="bg-nav-surface/50 py-14 sm:py-20">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-14">

          {/* ── LEFT: Text (reference layout has text on the left) ── */}
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold leading-tight text-black sm:text-3xl lg:text-4xl">
              Why Choose Pakistan Business Consultants?
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-text-muted sm:text-base">
              We aim to provide professional guidance, practical solutions and responsive support for
              tax and corporate compliance. Our services are designed to help individuals and
              businesses understand their requirements and manage their documentation efficiently.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
              Whether you need income tax assistance, sales tax compliance, company registration or
              corporate consultancy, our team can help you identify the relevant service for your
              business.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
              <strong className="font-semibold text-black">Need professional assistance?</strong>{' '}
              Contact{' '}
              <Link
                to="/contact-us/"
                className="font-medium text-black underline underline-offset-2 hover:text-brand-blue"
              >
                Pakistan Business Consultants
              </Link>{' '}
              to discuss your tax, registration or corporate compliance requirements.
            </p>
          </div>

          {/* ── RIGHT: Team photo with 3D box-shadow style ── */}
          <div className="md:w-[46%] lg:w-[44%]">
            <div
              className="overflow-hidden rounded-sm"
              style={{
                boxShadow:
                  '8px 8px 0 0 rgba(11,26,86,0.12), 16px 16px 0 0 rgba(11,26,86,0.06)',
              }}
            >
              <img
                src={ASSETS.whyChoose.team.src}
                alt={ASSETS.whyChoose.team.alt}
                className="h-auto w-full object-cover"
                style={{ aspectRatio: '3/2' }}
              />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
