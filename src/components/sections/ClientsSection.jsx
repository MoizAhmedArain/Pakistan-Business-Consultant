import { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '../ui/Container';
import { CLIENTS } from '../../data/clients';

/**
 * ClientsSection — OUR CLIENT logo carousel (Phase 4, Cycle 2)
 *
 * - 5 visible logos on desktop, 3 on tablet, 2 on mobile
 * - Autoplay 5000ms, loop, pause on hover
 * - Circular dark-navy frame around each logo
 * - Visible prev/next arrow controls (fixes hidden reference arrows)
 */

function ClientLogo({ client }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex flex-col items-center px-2 md:px-3">
      <div className="relative mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-navy-900 bg-white sm:h-36 sm:w-36 md:h-40 md:w-40">
        {!imgError ? (
          <img
            src={client.logo}
            alt={client.name}
            className="h-full w-full object-contain p-2"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          /* Initials fallback */
          <span className="text-2xl font-bold text-navy-900 select-none">
            {client.initials}
          </span>
        )}
      </div>
    </div>
  );
}

export default function ClientsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
    },
    [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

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
    <section className="bg-white py-12 md:py-16 lg:py-20" aria-label="Our Clients">
      <Container>
        {/* Section heading */}
        <h2
          className="mb-6 text-3xl font-extrabold uppercase tracking-tight text-text-primary md:text-4xl"
          style={{ fontSize: '36px', fontWeight: 800 }}
        >
          OUR CLIENT
        </h2>

        {/* Intro text */}
        <p className="mb-10 max-w-4xl text-sm leading-relaxed text-text-muted md:text-base">
          At <strong>Pakistan Business Consultants</strong>, we specialize in providing professional{' '}
          <a href="/tax-consultant-services/" className="font-semibold text-link-blue hover:underline">
            Business Income Tax Sales Tax Consultants
          </a>{' '}
          tailored for large-scale industries in Karachi. Whether you operate in manufacturing,
          logistics, trading, textiles, energy, or FMCG, our expert team delivers reliable solutions
          in Business Income Tax and{' '}
          <a href="/sale-tax-supplies/" className="font-semibold text-link-blue hover:underline">
            Sales Tax compliance
          </a>
          .
        </p>

        {/* Carousel */}
        <div className="relative">
          {/* Prev arrow */}
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-900 text-white shadow-md transition hover:bg-navy-800 disabled:opacity-30 md:-left-5 md:h-11 md:w-11"
            aria-label="Previous clients"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next arrow */}
          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-900 text-white shadow-md transition hover:bg-navy-800 disabled:opacity-30 md:-right-5 md:h-11 md:w-11"
            aria-label="Next clients"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Embla viewport */}
          <div className="mx-8 overflow-hidden md:mx-10" ref={emblaRef}>
            <div className="flex">
              {CLIENTS.map((client) => (
                <div
                  key={client.id}
                  className="min-w-0 shrink-0 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
                >
                  <ClientLogo client={client} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
