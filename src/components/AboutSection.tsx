import { motion } from 'framer-motion';
import aboutBride from '../assets/images/about-bride.jpg';
import { BRAND } from '../data/brand';

export function AboutSection() {
  return (
    <section id="about" className="border-t border-champagne/35 bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1 lg:col-span-5"
          >
            <div className="relative">
              <div className="overflow-hidden border border-champagne/50 bg-champagne/15 p-2">
                <img
                  src={aboutBride}
                  alt="Illustrative close-up of bridal makeup artistry and final lip touch-up"
                  className="aspect-[4/5] w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-[11px] tracking-wide text-deep-brown/55">
                Illustrative editorial image — not a client photograph from Charmi Patel’s portfolio.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-1 lg:order-2 lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-antique-gold">
                About Charmi
              </span>
            </div>

            <h2 className="font-editorial text-3xl font-normal leading-tight text-deep-brown sm:text-4xl lg:text-5xl">
              Refined bridal artistry rooted in individuality.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-deep-brown/80">
              <p>
                Based in {BRAND.location}, {BRAND.businessName} approaches bridal beauty
                with a quiet, editorial sensibility—focusing on breathable, skin-like
                finishes that enhance your natural features rather than masking them.
              </p>
              <p>
                Every celebration carries its own rhythm, from sunlit morning rituals to
                candlelit evening receptions. Each look is thoughtfully tailored around your
                attire, heirloom jewellery, and personal comfort so you feel unmistakably
                yourself in every photograph and every memory.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-champagne/45 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-editorial text-xl text-deep-brown">Skin-First Philosophy</p>
                <p className="mt-1.5 text-xs leading-relaxed text-deep-brown/70">
                  Luminous, natural-looking complexion work designed for close-up clarity.
                </p>
              </div>
              <div>
                <p className="font-editorial text-xl text-deep-brown">Bespoke Harmony</p>
                <p className="mt-1.5 text-xs leading-relaxed text-deep-brown/70">
                  Tones balanced to complement your lehenga, saree, and jewellery.
                </p>
              </div>
              <div>
                <p className="font-editorial text-xl text-deep-brown">Calm Presence</p>
                <p className="mt-1.5 text-xs leading-relaxed text-deep-brown/70">
                  Unhurried, thoughtful preparation for your wedding morning.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
