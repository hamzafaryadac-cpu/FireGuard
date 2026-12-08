export interface FaqItem {
  question: string;
  answer: string;
}

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: 'Do you handle both supply-only equipment orders and full turnkey installation?',
    answer:
      'Yes. Facility teams and MEP contractors can enquire for certified hardware only, or engage our engineering crew for full design, supply, installation, and commissioning.',
  },
  {
    question: 'Can you take over maintenance on fire systems installed by another contractor?',
    answer:
      'Yes. We begin with a baseline audit of your existing panels, valves, pump curves, and extinguisher tags, resolve any immediate compliance defects, and onboard the site into our AMC schedule.',
  },
  {
    question: 'How quickly can a technician visit our site after a WhatsApp consultation request?',
    answer:
      'Standard site assessments are scheduled within 24 to 48 hours. Contracted AMC clients receive priority emergency dispatch within 4 hours [Placeholder SLA].',
  },
  {
    question: 'Do your inspection reports satisfy commercial insurance and municipal fire marshal audits?',
    answer:
      'Our test packets document pressure readings, device-by-device alarm verification, and deficiency notes formatted to NFPA 25 and NFPA 72 inspection expectations.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'What details help you prepare an accurate quote fastest?',
    answer:
      'Share your property type, approximate floor area or number of floors, city, and whether you need new installation, an upgrade, AMC servicing, or specific hardware quantities.',
  },
  {
    question: 'Is there an online checkout on this website?',
    answer:
      'No. Fire safety equipment requires matching the right hazard class, pressure rating, and mounting code to your building. Every enquiry connects directly with an engineer on WhatsApp so you receive compliant hardware.',
  },
  {
    question: 'Do you cover sites outside the main metro area?',
    answer:
      'We serve our core 60 km metro and industrial corridor daily and schedule regional industrial plant visits by arrangement [Placeholder coverage].',
  },
];
