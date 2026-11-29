import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/heroSlides';

function SlideContent({ slide, isActive }) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-end transition-opacity duration-700 ${
        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Dark gradient scrim — right-heavy on desktop, full overlay on mobile */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/75 via-black/40 to-transparent sm:from-black/80 sm:via-black/50 sm:to-black/10" />

      {/* Content box */}
      <div className="relative z-10 w-full px-14 py-10 text-right sm:px-16 sm:py-14 md:max-w-[62%] lg:max-w-[55%]">
        {/* Eyebrow */}
        {slide.eyebrow && (
          <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white/80 sm:text-sm">
            {slide.eyebrow}
          </p>
        )}

        {/* Headline */}
        <h2 className="font-display text-[clamp(1.5rem,5vw,3.25rem)] font-bold leading-[1.15] text-white drop-shadow-sm">
          {slide.headline.split('\n').map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h2>

        {/* Industry 2-col grid (Slide 3) */}
        {slide.industries && (
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-left text-[11px] font-medium text-white/90 sm:text-sm">
            {slide.industries.map((item) => (
              <span key={item} className="flex items-start gap-1.5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
                {item}
              </span>
            ))}
          </div>
        )}

        {/* Subtitle */}
        {slide.subtitle && (
          <p className="mt-3 max-w-prose text-right text-[clamp(0.72rem,1.4vw,0.9rem)] leading-relaxed text-white/85 sm:mt-4 ml-auto line-clamp-4 sm:line-clamp-none">
            {slide.subtitle}
          </p>
        )}

        {/* CTA button */}
        <Link
          to={slide.cta.to}
          className="mt-5 inline-block rounded-full border-2 border-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-navy-900 sm:mt-6 sm:px-8 sm:py-3 sm:text-sm"
        >
          {slide.cta.label}
        </Link>
      </div>
    </div>
  );
}

export default function HeroSlider() {
  const autoplay = useRef(
    Autoplay({ delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true })
  );
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 30, dragFree: false },
    [autoplay.current]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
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

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'ArrowLeft') scrollPrev();
      if (e.key === 'ArrowRight') scrollNext();
    },
    [scrollPrev, scrollNext]
  );

  return (
    <section
      className="relative h-[320px] w-full overflow-hidden sm:h-[420px] md:h-[520px] lg:h-[622px]"
      aria-label="PBCK Hero Slider"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      {/* Embla viewport */}
      <div ref={emblaRef} className="h-full w-full overflow-hidden">
        <div className="flex h-full">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className="relative h-full min-w-full"
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${idx + 1} of ${HERO_SLIDES.length}: ${slide.headline.replace(/\n/g, ' ')}`}
            >
              {/* Background image */}
              <img
                src={slide.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
              <SlideContent slide={slide} isActive={selectedIndex === idx} />
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next arrows — positioned at vertical center, safe from text */}
      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-4 sm:h-11 sm:w-11 cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Next slide"
        className="absolute right-2 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-4 sm:h-11 sm:w-11 cursor-pointer"
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      {/* Dot pagination */}
      <div
        className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 sm:bottom-5 sm:gap-2"
        role="tablist"
        aria-label="Slide navigation"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={idx === selectedIndex}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => emblaApi?.scrollTo(idx)}
            className={`h-2 rounded-full border border-white/60 transition-all duration-300 cursor-pointer ${
              idx === selectedIndex
                ? 'w-6 bg-white'
                : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
