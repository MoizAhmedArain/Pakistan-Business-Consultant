import Container from '../ui/Container';
import Accordion from '../ui/Accordion';
import { FAQS } from '../../data/faqs';
import { ASSETS } from '../../data/assets';

/**
 * FaqSection — Frequently Asked Question (Phase 5, Section 7)
 *
 * - 2-column layout: 8 independent Accordions left, 1:1 square image with 3D drop shadow right
 * - Mobile: stacks vertically with full-width accordions above square illustration
 */
export default function FaqSection() {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-20" aria-label="Frequently Asked Questions">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Column — 8 Accordions */}
          <div className="lg:col-span-6">
            <h2
              className="mb-6 font-extrabold tracking-tight text-text-primary"
              style={{ fontSize: '28px', fontWeight: 800, lineHeight: 1.25 }}
            >
              Frequently Asked Question
            </h2>

            <div className="border-t border-gray-200">
              {FAQS.map((item) => (
                <Accordion
                  key={item.id}
                  id={item.id}
                  question={item.question}
                  answer={item.answer}
                />
              ))}
            </div>
          </div>

          {/* Right Column — Square Image with 3D-style shadow */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[540px]">
              <img
                src={ASSETS.faq.illustration.src}
                alt={ASSETS.faq.illustration.alt}
                loading="lazy"
                onError={(e) => {
                  const fallback = ASSETS.faq.illustration.fallbackSrc;
                  if (fallback && !e.currentTarget.src.endsWith(fallback)) {
                    e.currentTarget.src = fallback;
                  }
                }}
                className="aspect-square w-full rounded object-cover shadow-[0_18px_36px_-12px_rgba(0,0,0,0.28)]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
