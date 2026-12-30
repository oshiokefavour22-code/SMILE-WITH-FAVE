import { ArrowDownRight, Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/services';

export function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hello Smile With Fave, I would like to book a call service.'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFE14B] pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Subtle organic banner swirls mirroring the brand poster */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 220"
        className="pointer-events-none absolute -right-12 -top-8 w-72 text-white/80 sm:w-96"
        fill="none"
      >
        <path
          d="M12 4C48 76 142 36 184 96C216 142 292 128 354 198"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 320 200"
        className="pointer-events-none absolute -bottom-10 -left-16 w-64 text-white/75 sm:w-80"
        fill="none"
      >
        <path
          d="M4 12C68 38 62 122 146 138C214 150 232 184 316 196"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>

      {/* Soft cream corner blob echoed from banner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 hidden h-80 w-80 rounded-full bg-[#FAF8F2]/90 lg:block"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: High-contrast editorial display headline */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#141413]/80">
              <span>Smile With Fave</span>
              <span aria-hidden="true">·</span>
              <span>Personal &amp; Business Call Centre</span>
            </div>

            <div className="relative mt-5">
              <h1 className="font-display text-[clamp(3.6rem,9.2vw,6.8rem)] font-bold leading-[0.88] tracking-[-0.03em] text-[#141413]">
                Book
                <br />
                Now.
                <span className="sr-only"> — Smile With Fave Call Centre Services</span>
              </h1>

              {/* Amber starburst badge directly referencing the banner */}
              <div
                className="pointer-events-none absolute right-2 top-1 hidden h-28 w-28 rotate-[10deg] items-center justify-center sm:flex lg:right-8 lg:top-2 lg:h-32 lg:w-32"
                aria-hidden="true"
              >
                <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full text-[#F5A623]">
                  <path
                    fill="currentColor"
                    d="M80 6c9 0 15 11 23 13 9 2 19-4 27 2s6 17 11 24c5 8 16 11 18 20s-7 17-8 26c-1 9 6 19 2 27s-15 8-22 14c-7 6-9 17-18 20s-16-6-25-6-17 9-26 6-11-14-18-20-18-6-22-14 3-18 2-27-10-17-8-26 13-12 18-20 3-18 11-24 18 0 27-2S71 6 80 6z"
                  />
                </svg>
                <span className="relative px-4 text-center text-[11px] font-bold leading-tight tracking-wide text-[#141413]">
                  WE ARE ONE
                  <br />
                  CALL AWAY
                </span>
              </div>
            </div>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#141413]/85 sm:text-lg">
              Straightforward, human phone calls for your business outreach, heartfelt
              celebrations, self-love check-ins, and difficult apologies. Book in under a minute
              and finalize straight on WhatsApp.
            </p>

            {/* Primary CTA + Secondary link */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#141413] px-7 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#E62E08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Message Us on WhatsApp</span>
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center gap-1.5 whitespace-nowrap px-3 py-3 text-sm font-semibold text-[#141413] underline decoration-[#141413]/40 underline-offset-4 transition-colors duration-150 hover:decoration-[#141413]"
              >
                <span>View all 4 services</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Coral accent callout sticker echoed from the yellow banner */}
            <div className="mt-9 flex items-center gap-4">
              <a
                href="#book"
                className="inline-flex -rotate-3 items-center justify-center rounded-[2rem] bg-[#FF4E50] px-5 py-3 text-xs font-bold leading-tight tracking-wide text-[#141413] transition-transform duration-150 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                CONTACT
                <br />
                US TODAY
              </a>
              <svg
                aria-hidden="true"
                viewBox="0 0 110 48"
                className="hidden h-10 w-24 text-[#141413] sm:block"
                fill="none"
              >
                <path
                  d="M4 18C28 6 48 16 42 32C37 44 24 38 30 24C36 10 74 14 102 22"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M92 14L104 22L91 29"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-sm font-medium text-[#141413]/80">
                Or fill the quick booking form below
              </span>
            </div>
          </div>

          {/* Right Column: Minimalist cream phone mockup directly matching Banner 1 */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="flex aspect-[9/19] w-full max-w-[220px] rotate-[2deg] flex-col justify-between rounded-[2.1rem] border-[3px] border-[#141413] bg-[#FAF8F2] p-3.5 shadow-[0_24px_60px_rgba(20,20,19,0.16)] transition-transform duration-200 hover:rotate-0 sm:block sm:aspect-auto sm:max-w-[330px] sm:rounded-[2.6rem] sm:border-[4px] sm:p-5">
              {/* Top speaker notch */}
              <div className="mx-auto mb-2 flex h-5 w-24 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#141413] sm:mb-6 sm:h-6 sm:w-32 sm:gap-2">
                <span className="h-1 w-8 rounded-full bg-white/35 sm:w-10" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/45 sm:h-2 sm:w-2" />
              </div>

              <div className="flex flex-1 flex-col justify-center divide-y divide-[#141413]/10 sm:block">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="group flex flex-col items-center gap-1.5 py-4 text-center transition-colors hover:bg-[#FFE14B]/20 sm:gap-2 sm:py-5"
                >
                  <Phone className="h-5 w-5 text-[#141413] transition-transform duration-150 group-hover:scale-105 sm:h-7 sm:w-7" />
                  <span className="tabular-nums text-[13px] font-semibold tracking-tight text-[#141413] sm:text-base">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </a>

                <a
                  href={CONTACT_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-1.5 py-4 text-center transition-colors hover:bg-[#FFE14B]/20 sm:gap-2 sm:py-5"
                >
                  <Instagram className="h-5 w-5 text-[#141413] transition-transform duration-150 group-hover:scale-105 sm:h-7 sm:w-7" />
                  <span className="text-[13px] font-medium text-[#141413] sm:text-base">
                    {CONTACT_INFO.instagramHandle}
                  </span>
                </a>

                <a
                  href={CONTACT_INFO.emailHref}
                  className="group flex flex-col items-center gap-1.5 py-4 text-center transition-colors hover:bg-[#FFE14B]/20 sm:gap-2 sm:py-5"
                >
                  <Mail className="h-5 w-5 text-[#141413] transition-transform duration-150 group-hover:scale-105 sm:h-7 sm:w-7" />
                  <span className="text-[11px] font-medium text-[#141413] sm:text-base">
                    {CONTACT_INFO.email}
                  </span>
                </a>
              </div>

              <div className="mt-2 shrink-0 pt-1 sm:mt-4 sm:pt-2">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#128C7E] px-3 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0E6F64] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] sm:min-h-[46px] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
