import { motion } from 'framer-motion';
import { BRIDAL_EXPERIENCE_STEPS } from '../data/experience';

export function ExperienceSection() {
  return (
    <section className="border-t border-champagne/35 bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-antique-gold">
              The Journey
            </span>
          </div>
          <h2 className="font-editorial text-3xl font-normal text-deep-brown sm:text-4xl lg:text-5xl">
            The Bridal Experience
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-deep-brown/75">
            A calm, four-part consultation and getting-ready experience designed around
            clarity, comfort, and timeless elegance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {BRIDAL_EXPERIENCE_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="border-t border-antique-gold/50 pt-6"
            >
              <span className="font-editorial text-3xl italic text-antique-gold">
                {item.step}
              </span>
              <h3 className="mt-3 font-editorial text-2xl text-deep-brown">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-deep-brown/75">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
