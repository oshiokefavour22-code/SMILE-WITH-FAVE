import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/services';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Book a Call', href: '#book' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Smile With Fave, I would like to inquire about your call centre services.'
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#141413]/10 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
          aria-label="Smile With Fave home"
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

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#525049] transition-colors duration-150 hover:text-[#141413] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#141413] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E62E08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141413]/15 text-[#141413] transition-colors hover:bg-[#FAF8F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#141413]/10 bg-white px-5 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#141413] transition-colors hover:bg-[#FAF8F2]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#128C7E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E6F64]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
