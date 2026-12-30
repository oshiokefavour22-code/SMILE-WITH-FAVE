export const CONTACT_INFO = {
  brandName: 'Smile With Fave',
  phoneDisplay: '+234-913-079-1945',
  phoneHref: 'tel:+2349130791945',
  whatsappNumber: '2349130791945',
  instagramHandle: 'smile_with_fave',
  instagramHref: 'https://instagram.com/smile_with_fave',
  email: 'smilewithfave@gmail.com',
  emailHref: 'mailto:smilewithfave@gmail.com',
  logoPath: '/assets/aistudio/SAVE_20260105_204530_29f9a370.jpg',
} as const;

export type ServiceId =
  | 'business-call'
  | 'celebration-call'
  | 'self-love-call'
  | 'apology-call'
  | 'general-inquiry';

export type ServiceCategory = 'all' | 'business' | 'personal';

export interface CallService {
  id: Exclude<ServiceId, 'general-inquiry'>;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  summary: string;
  highlights: string[];
  detailPrompt: string;
  featured?: boolean;
}

export const CALL_SERVICES: CallService[] = [
  {
    id: 'business-call',
    number: '01',
    title: 'Business Call',
    category: 'business',
    summary:
      'Represent your brand over the phone with calm, well-prepared outreach that turns inquiries into real conversations and sales.',
    highlights: [
      'Engage clients with comprehensive and detailed information to boost sales',
      'Access to customer response sheet',
    ],
    detailPrompt:
      'Share your business name, call objective, target audience, and approximate number of calls.',
    featured: true,
  },
  {
    id: 'celebration-call',
    number: '02',
    title: 'Celebration Call',
    category: 'personal',
    summary:
      'Mark birthdays, anniversaries, graduations, and milestones with a warm call they will remember long after the day ends.',
    highlights: [
      'Deliver a heartfelt message to your family, friends and loved ones',
      'Join on the call with our recorded calls',
    ],
    detailPrompt:
      'Tell us the occasion, recipient name, preferred date/time, and the message you want shared.',
  },
  {
    id: 'self-love-call',
    number: '03',
    title: 'Self Love Call',
    category: 'personal',
    summary:
      'A dedicated, grounding conversation designed to help you pause, exhale, regain clarity, and map out gentler next steps.',
    highlights: [
      'Stress reduction',
      'Mental reset',
      'Emotional support',
      'Plans for personal growth',
    ],
    detailPrompt:
      'Let us know what kind of support or check-in feels most helpful right now, plus your preferred time.',
  },
  {
    id: 'apology-call',
    number: '04',
    title: 'Apology Call',
    category: 'personal',
    summary:
      'When words feel hard to deliver directly, we help open a sincere, respectful conversation aimed at healing and resolution.',
    highlights: [
      'We help you mend broken relationships',
      'Provide clear path to a solution',
      'Provide emotional repair',
    ],
    detailPrompt:
      'Briefly share context about the relationship, what you want to apologize for, and the tone you prefer.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Choose your call',
    description:
      'Select Business, Celebration, Self Love, or Apology Call and fill out a short booking note.',
  },
  {
    number: '02',
    title: 'Continue on WhatsApp',
    description:
      'Your request is formatted cleanly for WhatsApp so we can confirm scheduling, tone, and pricing right away.',
  },
  {
    number: '03',
    title: 'We place the call',
    description:
      'Our team handles every conversation with care and follows up with your response sheet or call recording where included.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getServiceById(id: ServiceId): CallService | undefined {
  return CALL_SERVICES.find((service) => service.id === id);
}
