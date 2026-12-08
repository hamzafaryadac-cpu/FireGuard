export interface NavItem {
  label: string;
  to: string;
}

export interface StatMetric {
  value: number;
  suffix: string;
  label: string;
  note?: string;
}

export interface SystemCategory {
  id: string;
  name: string;
  shortDesc: string;
  standard: string;
  href: string;
  iconKey:
    | 'bell'
    | 'droplets'
    | 'flame'
    | 'gauge'
    | 'activity'
    | 'disc'
    | 'shield';
}

export interface ConsultationStep {
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
  isPlaceholder: boolean;
}

export const LOGO_PATH =
  '/assets/aistudio/cropped-WhatsApp_Image_2026-04-16_at_11.06.16-removebg-preview-1-300x211_985e98e8.png';

export const SITE_CONFIG = {
  brandName: 'Fire Guard',
  tagline: 'Professional Fire Safety Service',
  phoneDisplay: import.meta.env.VITE_CONTACT_PHONE || '+1 (555) 014-8920 [Placeholder]',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '15550148920').replace(/\D/g, ''),
  email: 'consultations@fireguard-safety.example [Placeholder]',
  emergencyLine: '+1 (555) 014-8999 [Placeholder]',
  address: '420 Industrial Parkway, Suite 100, Metro Business District [Placeholder]',
  officeHours: [
    { days: 'Monday – Friday', hours: '08:00 – 18:00' },
    { days: 'Saturday', hours: '09:00 – 14:00' },
    { days: 'Emergency Dispatch', hours: '24/7 Contracted Support [Placeholder]' },
  ],
  coverageArea: 'Metropolitan & Industrial Corridor (60 km radius) [Placeholder]',
  responseTime: 'Under 4 hours on-site for contracted AMC clients [Placeholder]',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://fireguard.example.com',
};

export const NAV_LINKS: NavItem[] = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Contact', to: '/contact' },
];

export const HOME_STATS: StatMetric[] = [
  { value: 244, suffix: '+', label: 'Certified products stocked', note: 'Placeholder catalog count' },
  { value: 18, suffix: '', label: 'Years in fire engineering', note: 'Placeholder tenure' },
  { value: 1450, suffix: '+', label: 'Systems installed & serviced', note: 'Placeholder project count' },
];

export const SYSTEMS_COVERED: SystemCategory[] = [
  {
    id: 'fire-alarm',
    name: 'Fire Alarm',
    shortDesc: 'Addressable and conventional detection panels, smoke sensors, and voice evacuation.',
    standard: 'NFPA 72 / EN 54',
    href: '/products?category=Fire+Alarms',
    iconKey: 'bell',
  },
  {
    id: 'sprinkler',
    name: 'Sprinkler',
    shortDesc: 'Wet, dry, pre-action, and deluge networks engineered for hazard classification.',
    standard: 'NFPA 13 / UL Listed',
    href: '/products?category=Sprinklers',
    iconKey: 'droplets',
  },
  {
    id: 'extinguishers',
    name: 'Extinguishers',
    shortDesc: 'ABC dry chemical, CO2, foam, and Class K units with tagged pressure verification.',
    standard: 'NFPA 10 / UL Rated',
    href: '/products?category=Extinguishers',
    iconKey: 'flame',
  },
  {
    id: 'hydrants',
    name: 'Hydrants',
    shortDesc: 'External pillar hydrants, landing valves, breeching inlets, and ring mains.',
    standard: 'NFPA 24 / BS 750',
    href: '/products?category=Hydrants+%26+Hoses',
    iconKey: 'gauge',
  },
  {
    id: 'fire-pumps',
    name: 'Fire Pumps',
    shortDesc: 'Electric, diesel, and jockey pump skids with NFPA 20 controller assemblies.',
    standard: 'NFPA 20 / UL-FM',
    href: '/products?category=Fire+Pumps',
    iconKey: 'activity',
  },
  {
    id: 'hoses-reels',
    name: 'Hoses & Reels',
    shortDesc: 'Swinging 30 m hose reels, RRL lay-flat hoses, branch pipes, and cabinets.',
    standard: 'EN 671-1 / BS 6391',
    href: '/products?category=Hydrants+%26+Hoses',
    iconKey: 'disc',
  },
  {
    id: 'suppression',
    name: 'Suppression Systems',
    shortDesc: 'Clean agent FM-200, Novec 1230, and kitchen wet-chemical hood suppression.',
    standard: 'NFPA 2001 / UL 300',
    href: '/products?category=Suppression',
    iconKey: 'shield',
  },
];

export const CONSULTATION_STEPS: ConsultationStep[] = [
  {
    step: '01',
    title: 'Message us',
    description:
      'Share your building type, city, and equipment or servicing need through our WhatsApp consultation form.',
  },
  {
    step: '02',
    title: 'Site assessment',
    description:
      'A certified Fire Guard technician inspects your floor plan, existing risers, hazard zones, and municipal code gaps.',
  },
  {
    step: '03',
    title: 'Quote',
    description:
      'Receive an itemized bill of quantities covering certified hardware, installation labor, and testing schedules.',
  },
  {
    step: '04',
    title: 'Install or service',
    description:
      'Our field crew completes installation, commissioning, pressure testing, and compliance tagging with handover records.',
  },
];

export const WHY_FIRE_GUARD_POINTS = [
  {
    title: 'UL, FM & Civil Defense Alignment',
    detail: 'Hardware sourced to UL/FM and NFPA specifications, prepared for municipal sign-off. [Placeholder certification claim]',
  },
  {
    title: '4-Hour Contracted Response SLA',
    detail: 'Dedicated service vans stocked with valves, heads, and panel spares across the metro corridor. [Placeholder SLA]',
  },
  {
    title: 'Single-Source Hardware & Servicing',
    detail: 'One engineering team designs, supplies, installs, and maintains your entire life-safety asset register.',
  },
  {
    title: 'Audit-Ready Digital Inspection Logs',
    detail: 'Every hydrostatic test, flow check, and alarm loop verification is documented for insurance and fire marshals.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Fire Guard audited our 14,000 m2 logistics facility, replaced corroded branch lines over one weekend, and delivered clean hydrostatic test records for our insurer.',
    author: 'Tariq Al-Mansoor [Placeholder]',
    role: 'Facility Operations Director',
    company: 'Meridian Cold Storage [Placeholder]',
    outcome: 'Zero operational downtime across 320 sprinkler drops',
    isPlaceholder: true,
  },
  {
    id: 't2',
    quote:
      'Our legacy conventional alarm kept throwing false faults every rainstorm. Their technicians migrated 180 zones to an addressable loop with full zone mapping.',
    author: 'Elena Vance [Placeholder]',
    role: 'Chief Property Manager',
    company: 'Harborview Commercial Tower [Placeholder]',
    outcome: '100% nuisance-alarm elimination in 6 months',
    isPlaceholder: true,
  },
  {
    id: 't3',
    quote:
      'Ordering certified extinguishers and scheduling annual refilling through one team saved our clinic network three separate vendor contracts.',
    author: 'Dr. Kenji Takahashi [Placeholder]',
    role: 'Safety & Compliance Lead',
    company: 'Northside Medical Group [Placeholder]',
    outcome: 'All 12 clinics passed annual audit on first inspection',
    isPlaceholder: true,
  },
];
