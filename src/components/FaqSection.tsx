import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/experience';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section className="border-t border-champagne/35 bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-antique-gold">
              Questions & Clarity
            </span>
            <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
          </div>
          <h2 className="font-editorial text-3xl font-normal text-deep-brown sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12 divide-y divide-champagne/50 border-y border-champagne/50">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold"
                >
                  <span className="font-editorial text-xl text-deep-brown sm:text-2xl">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-antique-gold" aria-hidden="true">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-6 pr-8 text-sm leading-relaxed text-deep-brown/80"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
