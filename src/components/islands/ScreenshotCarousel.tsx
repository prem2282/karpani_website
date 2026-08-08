import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Slide = {
  src: string;
  alt: string;
};

type Props = {
  slides: Slide[];
};

export default function ScreenshotCarousel({ slides }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    onSelect();
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  return (
    <div className="relative" aria-roledescription="carousel" aria-label="App screenshots">
      <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)]" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              className="min-w-0 shrink-0 grow-0 basis-full px-1 sm:basis-1/2 lg:basis-1/3"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
            >
              <div className="overflow-hidden rounded-lg bg-karpanai-card-dark">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="mx-auto h-auto max-h-[32rem] w-full object-contain"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={scrollPrev}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          aria-label="Previous screenshot"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-sm text-[var(--text-muted)]" aria-live="polite">
          {selected + 1} / {slides.length}
        </span>
        <button
          type="button"
          onClick={scrollNext}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          aria-label="Next screenshot"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
