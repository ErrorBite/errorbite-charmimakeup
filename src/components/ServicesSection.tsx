import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_ITEMS, type ServiceItem } from '../data/services';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-t border-champagne/35 bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-antique-gold">
                Offerings
              </span>
            </div>
            <h2 className="font-editorial text-3xl font-normal text-deep-brown sm:text-4xl lg:text-5xl">
              Curated Bridal Services
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-deep-brown/75">
            Illustrative service categories for wedding celebrations. Confirmed offerings,
            inclusions, and custom quotes are shared directly upon enquiry.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_ITEMS.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className="flex flex-col border border-champagne/50 bg-ivory"
            >
              <div className="overflow-hidden bg-champagne/15">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-antique-gold">
                    {service.tag}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl text-deep-brown">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-deep-brown/75">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-champagne/40 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-deep-brown transition-colors hover:text-antique-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
                  >
                    Enquire About {service.title}
                    <ArrowUpRight className="h-4 w-4 text-antique-gold" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
