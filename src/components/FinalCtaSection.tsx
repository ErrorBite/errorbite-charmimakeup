import { ArrowRight } from 'lucide-react';

export function FinalCtaSection() {
  return (
    <section className="border-t border-champagne/40 bg-deep-brown py-20 text-ivory sm:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="mb-5 inline-flex items-center gap-3">
          <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
          <span className="text-[11px] uppercase tracking-[0.24em] text-champagne">
            Begin Your Consultation
          </span>
          <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
        </div>

        <h2 className="font-editorial text-4xl font-normal leading-tight text-ivory sm:text-5xl lg:text-6xl">
          Let Your Beauty Tell Your Story.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-champagne/85 sm:text-base">
          Use the digital enquiry builder to outline your occasion, preferred finish, and
          event details in moments.
        </p>

        <div className="mt-9">
          <a
            href="#enquiry"
            className="inline-flex items-center gap-2.5 border border-antique-gold bg-ivory px-8 py-4 text-xs uppercase tracking-[0.2em] text-deep-brown transition-colors hover:bg-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
          >
            Enquire About Your Bridal Look
            <ArrowRight className="h-4 w-4 text-antique-gold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
