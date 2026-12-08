export type ProjectSector = 'Commercial' | 'Residential' | 'Industrial';

export type ProjectIllustration =
  | 'project-warehouse'
  | 'project-tower'
  | 'project-residential'
  | 'project-plant'
  | 'project-hotel'
  | 'project-coldstorage';

export interface ProjectItem {
  id: string;
  title: string;
  sector: ProjectSector;
  location: string;
  scope: string;
  year: string;
  image: string;
  imageAlt: string;
  illustration: ProjectIllustration;
  isPlaceholder: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Logistics Distribution Hub — Zone A–D',
    sector: 'Industrial',
    location: 'North Logistics Park [Placeholder]',
    scope: 'ESFR sprinkler network, 1,000 GPM diesel pump skid, and 14 perimeter pillar hydrants.',
    year: '2025',
    image: '/images/projects/sprinkler-warehouse-01.jpg',
    imageAlt: 'High-bay warehouse ceiling fitted with ESFR fire sprinkler branch lines',
    illustration: 'project-warehouse',
    isPlaceholder: true,
  },
  {
    id: 'p2',
    title: 'Meridian Financial Atrium',
    sector: 'Commercial',
    location: 'Central Business District [Placeholder]',
    scope: '4-loop addressable fire alarm migration across 18 floors with stairwell pressurization links.',
    year: '2025',
    image: '/images/projects/commercial-alarm-atrium-01.jpg',
    imageAlt: 'Commercial office lobby with recessed fire sprinklers and smoke beam detectors',
    illustration: 'project-tower',
    isPlaceholder: true,
  },
  {
    id: 'p3',
    title: 'Oakridge Residential Court',
    sector: 'Residential',
    location: 'Westside District [Placeholder]',
    scope: 'Wet riser standpipes, 48 swinging hose reel cabinets, and basement car park deluge zone.',
    year: '2024',
    image: '/images/projects/residential-riser-court-01.jpg',
    imageAlt: 'Residential apartment corridor with flush fire hose reel cabinet and call point',
    illustration: 'project-residential',
    isPlaceholder: true,
  },
  {
    id: 'p4',
    title: 'Precision Packaging Plant',
    sector: 'Industrial',
    location: 'East Industrial Zone [Placeholder]',
    scope: 'CO2 local-application suppression for printing presses plus annual NFPA 25 maintenance.',
    year: '2025',
    image: '/images/projects/industrial-suppression-plant-01.jpg',
    imageAlt: 'Industrial manufacturing floor with manifolded fire suppression piping',
    illustration: 'project-plant',
    isPlaceholder: true,
  },
  {
    id: 'p5',
    title: 'Harborfront Boutique Hotel',
    sector: 'Commercial',
    location: 'Waterfront Quarter [Placeholder]',
    scope: 'Concealed pendent sprinklers, kitchen UL 300 hood suppression, and voice evacuation panels.',
    year: '2024',
    image: '/images/projects/commercial-hotel-kitchen-01.jpg',
    imageAlt: 'Commercial kitchen exhaust hood fitted with wet-chemical suppression nozzles',
    illustration: 'project-hotel',
    isPlaceholder: true,
  },
  {
    id: 'p6',
    title: 'Cedar Grove Senior Residences',
    sector: 'Residential',
    location: 'South Suburbs [Placeholder]',
    scope: 'Pre-action sprinkler system, corridor smoke containment, and quarterly testing contract.',
    year: '2024',
    image: '/images/projects/residential-corridor-02.jpg',
    imageAlt: 'Multi-unit residential corridor protected by concealed sprinklers and detectors',
    illustration: 'project-coldstorage',
    isPlaceholder: true,
  },
];
