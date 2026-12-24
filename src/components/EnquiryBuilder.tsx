import { useState, useEffect } from 'react';
import { Check, Copy, Instagram, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { BRAND } from '../data/brand';
import {
  OCCASIONS,
  MAKEUP_STYLES,
  SERVICE_REQUIREMENTS,
} from '../data/enquiry';

export interface EnquiryPreset {
  occasion?: string;
  service?: string;
}

interface EnquiryBuilderProps {
  preset: EnquiryPreset | null;
}

const TOTAL_STEPS = 6;

const STEP_LABELS = [
  'Occasion',
  'Makeup Style',
  'Event Date',
  'Services',
  'Location',
  'Review Enquiry',
];

const QUICK_CITIES = ['Ahmedabad', 'Udaipur', 'Jaipur', 'Surat', 'Mumbai'];

function formatDisplayDate(rawDate: string, isFlexible: boolean): string {
  if (isFlexible || !rawDate) return 'To be decided';
  const parsed = new Date(`${rawDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return rawDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatServicesList(selected: string[]): string {
  if (selected.length === 0) return 'Makeup';
  if (selected.length === 1) return selected[0];
  if (selected.length === 2) return `${selected[0]} and ${selected[1]}`;
  return `${selected.slice(0, -1).join(', ')} and ${selected[selected.length - 1]}`;
}

export function EnquiryBuilder({ preset }: EnquiryBuilderProps) {
  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState<string>('Wedding');
  const [style, setStyle] = useState<string>('Soft Glam');
  const [eventDate, setEventDate] = useState<string>('');
  const [dateFlexible, setDateFlexible] = useState<boolean>(false);
  const [services, setServices] = useState<string[]>(['Makeup', 'Hairstyling']);
  const [city, setCity] = useState<string>('Ahmedabad');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preset) return;
    if (preset.occasion) setOccasion(preset.occasion);
    if (preset.service) {
      if (preset.service === 'Makeup and Hairstyling') {
        setServices(['Makeup', 'Hairstyling']);
      } else {
        setServices([preset.service]);
      }
    }
    setStep(1);
  }, [preset]);

  const toggleService = (item: string) => {
    setServices((prev) => {
      if (item === 'Complete bridal look') {
        return prev.includes('Complete bridal look') ? ['Makeup'] : ['Complete bridal look'];
      }
      const withoutComplete = prev.filter((s) => s !== 'Complete bridal look');
      if (withoutComplete.includes(item)) {
        const next = withoutComplete.filter((s) => s !== item);
        return next.length > 0 ? next : [item];
      }
      return [...withoutComplete, item];
    });
  };

  const formattedMessage = `Hi Charmi! I'm interested in your bridal makeup services.\n\nOccasion: ${occasion}\nPreferred look: ${style}\nEvent date: ${formatDisplayDate(eventDate, dateFlexible)}\nServices: ${formatServicesList(services)}\nLocation: ${city.trim() || 'To be confirmed'}\n\nCould you please share your availability and packages?`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback ignored; user can still select text in the preview box
    }
  };

  return (
    <section
      id="enquiry"
      className="border-t border-champagne/35 bg-champagne/15 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-antique-gold">
              Digital Consultation
            </span>
            <span className="h-px w-8 bg-antique-gold" aria-hidden="true" />
          </div>
          <h2 className="font-editorial text-3xl font-normal text-deep-brown sm:text-4xl lg:text-5xl">
            Bridal Enquiry Builder
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-deep-brown/75">
            Compose a personalised bridal enquiry in six simple steps. Nothing is stored
            or transmitted—copy your message when ready and share it directly.
          </p>
        </div>

        <div className="mt-12 border border-champagne/60 bg-ivory p-6 sm:p-10">
          {/* Step Indicator */}
          <div className="mb-8 border-b border-champagne/40 pb-6">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-deep-brown/65">
              <span>
                Step {step} of {TOTAL_STEPS}
              </span>
              <span className="text-antique-gold">{STEP_LABELS[step - 1]}</span>
            </div>
            <div className="mt-3 grid grid-cols-6 gap-2" aria-hidden="true">
              {STEP_LABELS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setStep(idx + 1)}
                  title={`Go to Step ${idx + 1}: ${label}`}
                  className={`h-1.5 w-full transition-colors ${
                    idx + 1 <= step ? 'bg-antique-gold' : 'bg-champagne/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Step 1: Occasion */}
          {step === 1 && (
            <div>
              <h3 className="font-editorial text-2xl text-deep-brown sm:text-3xl">
                1. What is the occasion?
              </h3>
              <p className="mt-2 text-sm text-deep-brown/70">
                Select the primary celebration you are enquiring for.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {OCCASIONS.map((item) => {
                  const selected = occasion === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setOccasion(item)}
                      className={`flex items-center justify-between border px-5 py-4 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold ${
                        selected
                          ? 'border-deep-brown bg-deep-brown text-ivory'
                          : 'border-champagne/60 bg-ivory text-deep-brown hover:border-antique-gold'
                      }`}
                    >
                      <span className="tracking-wide">{item}</span>
                      {selected && <Check className="h-4 w-4 text-champagne" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Makeup Style with Visual Reference Cards */}
          {step === 2 && (
            <div>
              <h3 className="font-editorial text-2xl text-deep-brown sm:text-3xl">
                2. Select your preferred makeup style
              </h3>
              <p className="mt-2 text-sm text-deep-brown/70">
                Choose an illustrative aesthetic that resonates with your vision.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {MAKEUP_STYLES.map((item) => {
                  const selected = style === item.label;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStyle(item.label)}
                      className={`group overflow-hidden border text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold ${
                        selected
                          ? 'border-deep-brown ring-1 ring-deep-brown'
                          : 'border-champagne/60 hover:border-antique-gold'
                      }`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-champagne/20">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        {selected && (
                          <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center bg-deep-brown text-ivory">
                            <Check className="h-4 w-4" />
                          </span>
                        )}
                      </div>
                      <div className="p-4">
                        <p className="font-editorial text-xl text-deep-brown">
                          {item.label}
                        </p>
                        <p className="mt-1 text-xs text-deep-brown/70">{item.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Preferred Event Date */}
          {step === 3 && (
            <div>
              <h3 className="font-editorial text-2xl text-deep-brown sm:text-3xl">
                3. When is your event?
              </h3>
              <p className="mt-2 text-sm text-deep-brown/70">
                Select your preferred date or mark it as flexible. This does not check or
                reserve calendar availability.
              </p>
              <div className="mt-6 max-w-md space-y-5">
                <div>
                  <label
                    htmlFor="enquiry-event-date"
                    className="block text-xs uppercase tracking-[0.18em] text-deep-brown/75"
                  >
                    Preferred Event Date
                  </label>
                  <input
                    id="enquiry-event-date"
                    type="date"
                    value={eventDate}
                    disabled={dateFlexible}
                    onChange={(e) => {
                      setEventDate(e.target.value);
                      setDateFlexible(false);
                    }}
                    className="mt-2 w-full border border-champagne/70 bg-ivory px-4 py-3 text-sm text-deep-brown focus:border-antique-gold focus:outline-none disabled:opacity-50"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-3 text-sm text-deep-brown/85">
                  <input
                    type="checkbox"
                    checked={dateFlexible}
                    onChange={(e) => setDateFlexible(e.target.checked)}
                    className="h-4 w-4 accent-deep-brown"
                  />
                  Date is still flexible / to be decided
                </label>
              </div>
            </div>
          )}

          {/* Step 4: Service Requirements */}
          {step === 4 && (
            <div>
              <h3 className="font-editorial text-2xl text-deep-brown sm:text-3xl">
                4. Which services are you looking for?
              </h3>
              <p className="mt-2 text-sm text-deep-brown/70">
                Select one or more requirements, or choose Complete bridal look.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SERVICE_REQUIREMENTS.map((item) => {
                  const selected = services.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleService(item)}
                      className={`flex items-center justify-between border px-5 py-4 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold ${
                        selected
                          ? 'border-deep-brown bg-deep-brown text-ivory'
                          : 'border-champagne/60 bg-ivory text-deep-brown hover:border-antique-gold'
                      }`}
                    >
                      <span>{item}</span>
                      {selected && <Check className="h-4 w-4 text-champagne" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Preferred Event City or Location */}
          {step === 5 && (
            <div>
              <h3 className="font-editorial text-2xl text-deep-brown sm:text-3xl">
                5. Where is your celebration taking place?
              </h3>
              <p className="mt-2 text-sm text-deep-brown/70">
                Enter your preferred city or venue location.
              </p>
              <div className="mt-6 max-w-lg">
                <label
                  htmlFor="enquiry-city"
                  className="block text-xs uppercase tracking-[0.18em] text-deep-brown/75"
                >
                  Event City or Location
                </label>
                <input
                  id="enquiry-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Ahmedabad, Udaipur, Mumbai"
                  className="mt-2 w-full border border-champagne/70 bg-ivory px-4 py-3 text-sm text-deep-brown placeholder:text-deep-brown/40 focus:border-antique-gold focus:outline-none"
                />
                <div className="mt-4 flex flex-wrap gap-2">
                  {QUICK_CITIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCity(c)}
                      className={`border px-3 py-1.5 text-xs tracking-wide transition-colors ${
                        city === c
                          ? 'border-deep-brown bg-deep-brown text-ivory'
                          : 'border-champagne/60 text-deep-brown/75 hover:border-antique-gold'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Review Generated Enquiry */}
          {step === 6 && (
            <div>
              <div className="flex items-center gap-2 text-antique-gold">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs uppercase tracking-[0.2em]">
                  Ready to Share
                </span>
              </div>
              <h3 className="mt-2 font-editorial text-2xl text-deep-brown sm:text-3xl">
                6. Review your bridal enquiry
              </h3>
              <p className="mt-2 text-sm text-deep-brown/70">
                Copy this message and send it via Instagram to check availability and
                packages directly. No personal data is saved by this website.
              </p>

              <div className="mt-6 border border-champagne/60 bg-champagne/10 p-5 sm:p-6">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-deep-brown">
                  {formattedMessage}
                </pre>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 bg-deep-brown px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-deep-brown/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-champagne" />
                      Enquiry Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-champagne" />
                      Copy Enquiry
                    </>
                  )}
                </button>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-antique-gold/80 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-deep-brown transition-colors hover:bg-champagne/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold"
                >
                  <Instagram className="h-4 w-4 text-antique-gold" />
                  Contact on Instagram
                </a>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-deep-brown/60">
                Note: Date availability is not checked automatically. Direct WhatsApp
                linking is omitted in this demo until an official business number is
                verified and authorised.
              </p>
            </div>
          )}

          {/* Step Navigation Footer */}
          <div className="mt-10 flex items-center justify-between border-t border-champagne/40 pt-6">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-deep-brown transition-colors hover:text-antique-gold disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </button>

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(TOTAL_STEPS, s + 1))}
                className="inline-flex items-center gap-2 bg-deep-brown px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-deep-brown/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold"
              >
                Continue
                <ChevronRight className="h-4 w-4 text-champagne" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs uppercase tracking-[0.18em] text-antique-gold hover:text-deep-brown"
              >
                Start Over
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
