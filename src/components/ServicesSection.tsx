import { useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  CALL_SERVICES,
  ServiceCategory,
  ServiceId,
  buildWhatsAppUrl,
} from '../data/services';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'business', label: 'Business' },
  { id: 'personal', label: 'Personal & Care' },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [category, setCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    category === 'all'
      ? CALL_SERVICES
      : CALL_SERVICES.filter((service) => service.category === category);

  return (
    <section
      id="services"
      className="bg-[#E62E08] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header mirroring the clarity of Banner 2 */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-white/85">
              Our Services · Four Dedicated Call Lines
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-white">
              Choose the call you need
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90">
              Every call is handled personally with warmth, clarity, and respect. Pick a
              service to pre-fill the booking form or message us directly on WhatsApp.
            </p>
          </div>

          {/* Clean functional segmented filter buttons */}
          <div
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-full bg-[#C92504] p-1 md:self-auto"
            role="tablist"
            aria-label="Filter services"
          >
            {FILTER_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    active
                      ? 'bg-[#FAF8F2] text-[#141413]'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service cards styled directly after the vermilion-and-cream poster */}
        <div
          className={`mt-12 grid gap-6 ${
            visibleServices.length === 1
              ? 'max-w-2xl grid-cols-1'
              : 'md:grid-cols-2'
          }`}
        >
          {visibleServices.map((service) => {
            const serviceWhatsAppUrl = buildWhatsAppUrl(
              `Hello Smile With Fave, I would like to book a ${service.title}.`
            );

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-3xl bg-[#FAF8F2] p-7 text-[#141413] sm:p-9"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-bold tracking-tight text-[#C92504] sm:text-2xl">
                      <span className="tabular-nums mr-2 text-[#141413]/45">
                        {service.number}.
                      </span>
                      {service.title}
                    </h3>
                    <span className="shrink-0 whitespace-nowrap text-xs font-medium text-[#525049]">
                      {service.category === 'business' ? 'Business' : 'Personal'}
                    </span>
                  </div>

                  <p className="mt-3 text-base leading-relaxed text-[#525049]">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-3.5" aria-label={`${service.title} details`}>
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#F5A623] text-[#D97706]"
                          aria-hidden="true"
                        >
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                        <span className="text-sm font-semibold leading-snug text-[#B82205] sm:text-[15px]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#141413]/10 pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#141413] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C92504] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                  >
                    <span>Book This Call</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={serviceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-sm font-semibold text-[#128C7E] transition-colors duration-150 hover:bg-[#128C7E]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp Directly</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
