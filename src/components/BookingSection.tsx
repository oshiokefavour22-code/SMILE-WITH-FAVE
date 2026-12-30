import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  CALL_SERVICES,
  CONTACT_INFO,
  ServiceId,
  buildWhatsAppUrl,
  getServiceById,
} from '../data/services';

interface BookingSectionProps {
  selectedService: ServiceId;
  onServiceChange: (serviceId: ServiceId) => void;
}

type FormMode = 'booking' | 'inquiry';

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  details?: string;
}

interface PreparedSubmission {
  summaryLabel: string;
  message: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

export function BookingSection({
  selectedService,
  onServiceChange,
}: BookingSectionProps) {
  const [mode, setMode] = useState<FormMode>('booking');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredTiming, setPreferredTiming] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<PreparedSubmission | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeService = getServiceById(selectedService);

  useEffect(() => {
    if (selectedService !== 'general-inquiry') {
      setMode('booking');
      setPrepared(null);
    }
  }, [selectedService]);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (mode === 'booking') {
      if (!phone.trim()) {
        nextErrors.phone = 'Please enter your WhatsApp or phone number.';
      } else if (phoneDigits.length < 7) {
        nextErrors.phone = 'Please enter a valid phone number.';
      }
    } else if (phone.trim() && phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!details.trim()) {
      nextErrors.details =
        mode === 'booking'
          ? 'Please share a brief note about the call.'
          : 'Please write your message.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const serviceLabel =
      mode === 'booking'
        ? activeService?.title ?? 'Custom Call Request'
        : 'General Inquiry';

    const lines = [
      mode === 'booking'
        ? `Hello Smile With Fave, I would like to book a ${serviceLabel}.`
        : 'Hello Smile With Fave, I have a question about your services.',
      '',
      `Name: ${fullName.trim()}`,
    ];

    if (phone.trim()) {
      lines.push(`Phone / WhatsApp: ${phone.trim()}`);
    }
    if (email.trim()) {
      lines.push(`Email: ${email.trim()}`);
    }
    if (mode === 'booking' && preferredTiming.trim()) {
      lines.push(`Preferred Timing: ${preferredTiming.trim()}`);
    }

    lines.push('');
    lines.push(mode === 'booking' ? `Call Details: ${details.trim()}` : `Message: ${details.trim()}`);

    const formattedMessage = lines.join('\n');
    const whatsappUrl = buildWhatsAppUrl(formattedMessage);
    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      `${serviceLabel} — ${fullName.trim()}`
    )}&body=${encodeURIComponent(formattedMessage)}`;

    setPrepared({
      summaryLabel: serviceLabel,
      message: formattedMessage,
      whatsappUrl,
      mailtoUrl,
    });
  };

  const handleReset = () => {
    setPrepared(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredTiming('');
    setDetails('');
    setErrors({});
  };

  const handleModeSwitch = (nextMode: FormMode) => {
    setMode(nextMode);
    setErrors({});
    setPrepared(null);
    if (nextMode === 'inquiry') {
      onServiceChange('general-inquiry');
    } else if (selectedService === 'general-inquiry') {
      onServiceChange('business-call');
    }
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Hello Smile With Fave, I would like to speak with you on WhatsApp about booking a call.'
  );

  return (
    <section id="book" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact Details & Reassurance */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#525049]">Book or Reach Out</p>
            <h2 className="font-display mt-2 text-[clamp(2.1rem,4vw,3.2rem)] font-bold leading-[1.04] tracking-[-0.02em] text-[#141413]">
              Send your request straight to WhatsApp
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#525049]">
              Fill out the form with a few quick details. We format everything neatly so you
              can open our official WhatsApp chat and send it in one tap.
            </p>

            {/* Clean unboxed contact directory with copy buttons */}
            <dl className="mt-10 divide-y divide-[#141413]/10 border-y border-[#141413]/10">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#E62E08]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#525049]">Phone &amp; WhatsApp</dt>
                    <dd>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="tabular-nums text-base font-semibold text-[#141413] hover:underline hover:underline-offset-4"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, 'phone')}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#141413]/15 px-3 text-xs font-medium text-[#141413] transition-colors hover:bg-[#FAF8F2]"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#128C7E]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#E62E08]" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-[#525049]">Email</dt>
                    <dd>
                      <a
                        href={CONTACT_INFO.emailHref}
                        className="break-all text-base font-semibold text-[#141413] hover:underline hover:underline-offset-4"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#141413]/15 px-3 text-xs font-medium text-[#141413] transition-colors hover:bg-[#FAF8F2]"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#128C7E]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3">
                  <Instagram className="h-5 w-5 shrink-0 text-[#E62E08]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#525049]">Instagram</dt>
                    <dd>
                      <a
                        href={CONTACT_INFO.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold text-[#141413] hover:underline hover:underline-offset-4"
                      >
                        @{CONTACT_INFO.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </div>
                <a
                  href={CONTACT_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 shrink-0 items-center rounded-full border border-[#141413]/15 px-3.5 text-xs font-medium text-[#141413] transition-colors hover:bg-[#FAF8F2]"
                >
                  Follow
                </a>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 text-sm font-semibold text-[#128C7E] underline decoration-[#128C7E]/40 underline-offset-4 transition-colors hover:text-[#0E6F64] hover:decoration-[#0E6F64]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Skip the form and chat directly on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Interactive Form */}
          <div className="rounded-3xl bg-[#FAF8F2] p-6 sm:p-9 lg:col-span-7">
            {/* Mode Switch */}
            <div
              className="mb-7 inline-flex w-full rounded-full border border-[#141413]/10 bg-white p-1 sm:w-auto"
              role="tablist"
              aria-label="Contact form type"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'booking'}
                onClick={() => handleModeSwitch('booking')}
                className={`flex-1 whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-150 sm:flex-none ${
                  mode === 'booking'
                    ? 'bg-[#141413] text-white'
                    : 'text-[#525049] hover:text-[#141413]'
                }`}
              >
                Book a Service
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'inquiry'}
                onClick={() => handleModeSwitch('inquiry')}
                className={`flex-1 whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-150 sm:flex-none ${
                  mode === 'inquiry'
                    ? 'bg-[#141413] text-white'
                    : 'text-[#525049] hover:text-[#141413]'
                }`}
              >
                Quick Message
              </button>
            </div>

            {prepared ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div>
                  <p className="text-sm font-semibold text-[#128C7E]">
                    Ready to send on WhatsApp
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-[#141413] sm:text-3xl">
                    Your {prepared.summaryLabel} note is ready
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525049]">
                    Click the button below to open our WhatsApp chat with your details
                    pre-filled, then press send.
                  </p>
                </div>

                <pre className="whitespace-pre-wrap rounded-2xl border border-[#141413]/10 bg-white p-5 font-sans text-sm leading-relaxed text-[#141413]">
                  {prepared.message}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={prepared.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#128C7E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E6F64] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open &amp; Send on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(prepared.message, 'message')}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#141413]/20 bg-white px-5 py-3 text-sm font-semibold text-[#141413] transition-colors hover:bg-[#FFE14B]/30"
                  >
                    {copiedKey === 'message' ? (
                      <>
                        <Check className="h-4 w-4 text-[#128C7E]" aria-hidden="true" />
                        <span>Message Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#141413]/10 pt-5 text-sm">
                  <a
                    href={prepared.mailtoUrl}
                    className="font-medium text-[#525049] underline underline-offset-4 hover:text-[#141413]"
                  >
                    Prefer email? Send via Gmail / Mail
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#141413] hover:text-[#E62E08]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Edit or start another</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {mode === 'booking' && (
                  <div>
                    <label
                      htmlFor="service-select"
                      className="mb-1.5 block text-sm font-semibold text-[#141413]"
                    >
                      Service Needed
                    </label>
                    <select
                      id="service-select"
                      value={selectedService === 'general-inquiry' ? 'business-call' : selectedService}
                      onChange={(e) => onServiceChange(e.target.value as ServiceId)}
                      className="h-12 w-full rounded-xl border border-[#141413]/15 bg-white px-4 text-sm font-medium text-[#141413] transition-colors focus:border-[#141413] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE14B]"
                    >
                      {CALL_SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.number}. {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="full-name"
                      className="mb-1.5 block text-sm font-semibold text-[#141413]"
                    >
                      Full Name <span className="text-[#E62E08]">*</span>
                    </label>
                    <input
                      id="full-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Your name"
                      className={`h-12 w-full rounded-xl border bg-white px-4 text-sm text-[#141413] placeholder:text-[#525049]/60 focus:border-[#141413] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE14B] ${
                        errors.fullName ? 'border-[#E62E08]' : 'border-[#141413]/15'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-[#C92504]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone-input"
                      className="mb-1.5 block text-sm font-semibold text-[#141413]"
                    >
                      WhatsApp / Phone{' '}
                      {mode === 'booking' ? (
                        <span className="text-[#E62E08]">*</span>
                      ) : (
                        <span className="font-normal text-[#525049]">(optional)</span>
                      )}
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+234 900 000 0000"
                      className={`tabular-nums h-12 w-full rounded-xl border bg-white px-4 text-sm text-[#141413] placeholder:text-[#525049]/60 focus:border-[#141413] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE14B] ${
                        errors.phone ? 'border-[#E62E08]' : 'border-[#141413]/15'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-[#C92504]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className={`grid gap-5 ${mode === 'booking' ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
                  <div>
                    <label
                      htmlFor="email-input"
                      className="mb-1.5 block text-sm font-semibold text-[#141413]"
                    >
                      Email <span className="font-normal text-[#525049]">(optional)</span>
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      className={`h-12 w-full rounded-xl border bg-white px-4 text-sm text-[#141413] placeholder:text-[#525049]/60 focus:border-[#141413] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE14B] ${
                        errors.email ? 'border-[#E62E08]' : 'border-[#141413]/15'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-[#C92504]">{errors.email}</p>
                    )}
                  </div>

                  {mode === 'booking' && (
                    <div>
                      <label
                        htmlFor="timing-input"
                        className="mb-1.5 block text-sm font-semibold text-[#141413]"
                      >
                        Preferred Date / Time{' '}
                        <span className="font-normal text-[#525049]">(optional)</span>
                      </label>
                      <input
                        id="timing-input"
                        type="text"
                        value={preferredTiming}
                        onChange={(e) => setPreferredTiming(e.target.value)}
                        placeholder="e.g. Tomorrow afternoon"
                        className="h-12 w-full rounded-xl border border-[#141413]/15 bg-white px-4 text-sm text-[#141413] placeholder:text-[#525049]/60 focus:border-[#141413] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE14B]"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="details-input"
                    className="mb-1.5 block text-sm font-semibold text-[#141413]"
                  >
                    {mode === 'booking' ? 'Call Details' : 'Your Message'}{' '}
                    <span className="text-[#E62E08]">*</span>
                  </label>
                  <textarea
                    id="details-input"
                    required
                    rows={4}
                    value={details}
                    onChange={(e) => {
                      setDetails(e.target.value);
                      if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                    }}
                    placeholder={
                      mode === 'booking'
                        ? activeService?.detailPrompt ?? 'Tell us about the call you would like us to make.'
                        : 'Ask about pricing, bulk business calls, scheduling, or anything else.'
                    }
                    className={`w-full resize-y rounded-xl border bg-white p-4 text-sm leading-relaxed text-[#141413] placeholder:text-[#525049]/60 focus:border-[#141413] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE14B] ${
                      errors.details ? 'border-[#E62E08]' : 'border-[#141413]/15'
                    }`}
                  />
                  {errors.details && (
                    <p className="mt-1.5 text-xs font-medium text-[#C92504]">{errors.details}</p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#128C7E] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0E6F64] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {mode === 'booking'
                        ? 'Continue to WhatsApp Booking'
                        : 'Send Message on WhatsApp'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
