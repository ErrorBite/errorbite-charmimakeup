import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBride from '../assets/images/hero-bride.jpg';
import { BRAND } from '../data/brand';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ivory pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 lg:pr-4"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-antique-gold">
                {BRAND.location} · Concept Demo
              </span>
            </div>

            <h1 className="font-editorial text-4xl font-normal leading-[1.08] tracking-tight text-deep-brown sm:text-5xl lg:text-6xl">
              Your Day. Your Beauty.
              <span className="mt-1 block italic text-deep-brown/90">
                Your Timeless Moment.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-deep-brown/80 sm:text-lg">
              Discover bridal beauty that celebrates your individuality and complements
              every moment of your special day.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#lookbook"
                className="inline-flex items-center justify-center gap-2.5 bg-deep-brown px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-deep-brown/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
              >
                Explore Bridal Looks
                <ArrowRight className="h-4 w-4 text-champagne" aria-hidden="true" />
              </a>

              <a
                href="#enquiry"
                className="inline-flex items-center justify-center border border-antique-gold/70 bg-transparent px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-deep-brown transition-colors hover:border-deep-brown hover:bg-champagne/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
              >
                Enquire for Your Wedding
              </a>
            </div>

            <p className="mt-8 text-[11px] tracking-wide text-deep-brown/60">
              Unofficial digital concept created by{' '}
              <a
                href={BRAND.agencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-antique-gold/60 underline-offset-4 hover:text-deep-brown"
              >
                ErrorBite
              </a>
              . Illustrative editorial photography shown.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                className="absolute -inset-3 -z-10 border border-champagne/60 sm:-inset-4"
                aria-hidden="true"
              />
              <div className="overflow-hidden bg-champagne/20">
                <img
                  src={heroBride}
                  alt="Illustrative Indian bridal portrait in warm golden-hour lighting with natural skin texture and traditional veil"
                  className="aspect-[4/5] w-full object-cover object-center sm:aspect-[5/6] lg:aspect-[4/5]"
                  loading="eager"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-deep-brown/60">
                <span>Editorial Concept Study</span>
                <span>Natural Skin · Timeless Poise</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
