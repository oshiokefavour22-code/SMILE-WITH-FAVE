import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/services';

export function Footer() {
  const closingWhatsAppUrl = buildWhatsAppUrl(
    'Hello Smile With Fave, I am ready to book a call.'
  );

  return (
    <footer id="contact" className="bg-white">
      {/* Closing sunburst yellow callout strip mirroring Banner 1 */}
      <div className="bg-[#FFE14B] py-14 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-sm font-medium text-[#141413]/80">We are one call away</p>
            <h2 className="font-display mt-1 text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-[#141413]">
              Ready to book your call?
            </h2>
          </div>

          <a
            href={closingWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#141413] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E62E08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Quiet Editorial Footer */}
      <div className="border-t border-[#141413]/10 bg-white py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="space-y-2">
              <a
                href="#top"
                className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
                aria-label="Back to top"
              >
                <span className="block h-12 w-16 overflow-hidden">
                  <img
                    src={CONTACT_INFO.logoPath}
                    alt="Smile With Fave — Personal and Business Call Centre"
                    referrerPolicy="no-referrer"
                    className="logo-crop h-full w-full scale-[1.3] object-cover object-center"
                  />
                </span>
              </a>
              <p className="text-sm text-[#525049]">
                Business, Celebration, Self Love &amp; Apology Calls.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#141413]">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#E62E08]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#E62E08]"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>@{CONTACT_INFO.instagramHandle}</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-[#E62E08]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#141413]/10 pt-6 text-xs text-[#525049] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.</p>
            <nav className="flex flex-wrap items-center gap-5" aria-label="Footer navigation">
              <a href="#services" className="hover:text-[#141413]">
                Services
              </a>
              <a href="#how-it-works" className="hover:text-[#141413]">
                How It Works
              </a>
              <a href="#book" className="hover:text-[#141413]">
                Book a Call
              </a>
              <a
                href={closingWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#128C7E] hover:text-[#0E6F64]"
              >
                WhatsApp
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
