import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import {
  LOOKBOOK_CATEGORIES,
  LOOKBOOK_ITEMS,
  type LookbookCategory,
  type LookbookItem,
} from '../data/lookbook';

export function LookbookSection() {
  const [activeCategory, setActiveCategory] = useState<LookbookCategory>('All Looks');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredLooks =
    activeCategory === 'All Looks'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem: LookbookItem | null =
    lightboxIndex !== null ? filteredLooks[lightboxIndex] ?? null : null;

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredLooks.length === 0) return null;
      return (prev - 1 + filteredLooks.length) % filteredLooks.length;
    });
  }, [filteredLooks.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredLooks.length === 0) return null;
      return (prev + 1) % filteredLooks.length;
    });
  }, [filteredLooks.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handlePrev, handleNext]);

  return (
    <section id="lookbook" className="border-t border-champagne/35 bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-antique-gold">
                Editorial Portfolio
              </span>
            </div>
            <h2 className="font-editorial text-3xl font-normal text-deep-brown sm:text-4xl lg:text-5xl">
              The Bridal Lookbook
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-deep-brown/75">
            Illustrative bridal beauty studies curated by aesthetic. Select any look to
            inspect the finish, jewellery pairing, and styling notes.
          </p>
        </div>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter bridal looks by category"
          className="mt-10 flex flex-wrap gap-2.5 border-b border-champagne/40 pb-6"
        >
          {LOOKBOOK_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold ${
                  isActive
                    ? 'bg-deep-brown text-ivory'
                    : 'border border-champagne/60 bg-transparent text-deep-brown/80 hover:border-antique-gold hover:text-deep-brown'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLooks.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45 }}
              className="group"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} (${item.category}) in lightbox`}
                className="relative block w-full overflow-hidden border border-champagne/45 bg-champagne/15 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-ivory/90 text-deep-brown opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="mt-3.5 flex items-baseline justify-between gap-3">
                <h3 className="font-editorial text-xl text-deep-brown">{item.title}</h3>
                <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-antique-gold">
                  {item.category}
                </span>
              </div>
              <p className="mt-1 text-xs text-deep-brown/70">{item.finishNote}</p>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center text-[11px] tracking-wide text-deep-brown/55">
          Note: All 14 lookbook photographs are illustrative concept imagery and do not represent Charmi Patel’s actual client work.
        </p>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} lookbook preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-deep-brown/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden border border-champagne/30 bg-ivory md:grid-cols-12"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lookbook preview"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-ivory/95 text-deep-brown transition-colors hover:bg-champagne/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="bg-deep-brown/5 md:col-span-7">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="max-h-[55vh] w-full object-cover md:max-h-[82vh] md:h-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-antique-gold">
                    {activeItem.category}
                  </span>
                  <h3 className="mt-2 font-editorial text-3xl text-deep-brown">
                    {activeItem.title}
                  </h3>
                  <div className="my-5 h-px w-12 bg-champagne" />
                  <dl className="space-y-4 text-sm">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-deep-brown/55">
                        Makeup Finish
                      </dt>
                      <dd className="mt-1 text-deep-brown/85">{activeItem.finishNote}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-deep-brown/55">
                        Styling Pairing
                      </dt>
                      <dd className="mt-1 text-deep-brown/85">{activeItem.stylingNote}</dd>
                    </div>
                  </dl>
                  <p className="mt-6 text-[11px] leading-relaxed text-deep-brown/55">
                    Illustrative editorial reference for this unofficial concept demo.
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-champagne/45 pt-4">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous look"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-deep-brown hover:text-antique-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  <span className="text-xs text-deep-brown/60">
                    {(lightboxIndex ?? 0) + 1} / {filteredLooks.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next look"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-deep-brown hover:text-antique-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
