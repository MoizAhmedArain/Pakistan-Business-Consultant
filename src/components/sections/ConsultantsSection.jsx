import { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '../ui/Container';
import { CONSULTANTS } from '../../data/consultants';

/**
 * ConsultantsSection — MEET OUR CONSULTANTS carousel (Phase 4, Cycle 3)
 *
 * - 2 visible profiles on desktop, 1 on mobile
 * - No autoplay (matches reference behavior)
 * - Visible prev/next controls (fixes hidden reference arrows)
 * - 100×100 circular avatar + blue accent rule + justified bio
 */

function ConsultantCard({ consultant }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="px-3 py-4">
      <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left">
        {/* Avatar */}
        <div className="mb-4 shrink-0 sm:mb-0 sm:mr-5">
          <div
            className={`h-[100px] w-[100px] overflow-hidden rounded-full ${
              consultant.usePbcLogo ? 'border border-gray-200 bg-white p-2' : 'bg-gray-100'
            }`}
          >
            {!imgError ? (
              <img
                src={consultant.avatar}
                alt={consultant.name}
                className={`h-full w-full ${
                  consultant.usePbcLogo ? 'object-contain' : 'object-cover'
                }`}
                loading="lazy"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-navy-900 text-xl font-bold text-white">
                {consultant.name
                  .replace(/\(.*?\)/g, '')
                  .split(' ')
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('')}
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1">
          {/* Name */}
          <h4 className="text-sm font-semibold text-text-primary" style={{ fontSize: '13px', fontWeight: 600 }}>
            {consultant.name}
          </h4>

          {/* Role */}
          <p className="mb-2 text-xs text-text-muted">{consultant.role}</p>

          {/* Blue accent rule */}
          <div className="mb-3 h-[2px] w-10 bg-brand-blue sm:mx-0" />

          {/* Bio */}
          <p
            className="text-text-muted"
            style={{
              fontSize: '13px',
              lineHeight: '20px',
              textAlign: 'justify',
            }}
          >
            {consultant.bio}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ConsultantsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    containScroll: 'trimSnaps',
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="bg-white py-12 md:py-16 lg:py-20" aria-label="Meet Our Consultants">
      <Container>
        {/* Section heading */}
        <h2
          className="mb-6 text-3xl font-extrabold uppercase tracking-tight text-text-primary md:text-4xl"
          style={{ fontSize: '36px', fontWeight: 800 }}
        >
          MEET OUR CONSULTANTS
        </h2>

        {/* Intro text */}
        <div className="mb-10 max-w-4xl space-y-3 text-sm leading-relaxed text-text-muted md:text-base">
          <p>
            At <strong>Pakistan Business Consultants</strong>, our strength lies in our team of
            highly qualified and experienced business income tax and{' '}
            <strong>sales tax consultants</strong> and corporate compliance experts. Each of our
            consultants brings a deep understanding of business income tax, sales tax,{' '}
            <a
              href="/company-registration-in-secp/"
              className="font-semibold text-text-primary underline hover:text-brand-blue"
            >
              SECP registration
            </a>
            , and regulatory affairs, ensuring that our clients receive personalized, practical, and
            results-driven advice.
          </p>
          <p>
            Our business income tax and <strong>sales tax consultants</strong> are dedicated to
            helping businesses—from startups to large industries in Karachi—navigate complex tax
            laws, file accurate returns, respond to FBR/
            <a
              href="/pra-sales-tax-registration/"
              className="text-text-primary underline hover:text-brand-blue"
            >
              SRB
            </a>{' '}
            notices, and maintain full legal compliance.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Prev arrow */}
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-900 text-white shadow-md transition hover:bg-navy-800 disabled:opacity-30 md:-left-5 md:h-11 md:w-11"
            aria-label="Previous consultants"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next arrow */}
          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-900 text-white shadow-md transition hover:bg-navy-800 disabled:opacity-30 md:-right-5 md:h-11 md:w-11"
            aria-label="Next consultants"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Embla viewport */}
          <div className="mx-8 overflow-hidden md:mx-10" ref={emblaRef}>
            <div className="flex">
              {CONSULTANTS.map((consultant) => (
                <div
                  key={consultant.id}
                  className="min-w-0 shrink-0 basis-full md:basis-1/2"
                >
                  <ConsultantCard consultant={consultant} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
