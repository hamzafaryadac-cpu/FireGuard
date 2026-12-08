export type ProjectSector = 'Commercial' | 'Residential' | 'Industrial';

export type ProjectIllustration =
  | 'project-warehouse'
  | 'project-tower'
  | 'project-residential'
  | 'project-plant'
  | 'project-hotel'
  | 'project-coldstorage';

export interface ProjectTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  isPlaceholder: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  sector: ProjectSector;
  location: string;
  client: string;
  facilitySize: string;
  duration: string;
  scope: string;
  year: string;
  standards: string[];
  systemsInstalled: string[];
  challenge: string;
  solution: string;
  deliverables: string[];
  outcomeMetric: string;
  testimonial: ProjectTestimonial;
  image: string;
  imageAlt: string;
  illustration: ProjectIllustration;
  isPlaceholder: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    slug: 'logistics-distribution-hub-zone-ad',
    title: 'Logistics Distribution Hub — Zone A–D',
    sector: 'Industrial',
    location: 'North Logistics Park [Placeholder]',
    client: 'Meridian Cold Storage & Freight [Placeholder]',
    facilitySize: '14,000 m² high-bay racking',
    duration: '11 weeks (zero operational halt)',
    scope: 'ESFR sprinkler network, 1,000 GPM diesel pump skid, and 14 perimeter pillar hydrants.',
    year: '2025',
    standards: ['NFPA 13', 'NFPA 20', 'NFPA 24'],
    systemsInstalled: [
      'ESFR K-25.2 ceiling sprinklers',
      '1,000 GPM diesel + electric pump skid',
      '14 double-outlet perimeter pillar hydrants',
    ],
    challenge:
      'High-piled pallet racking up to 11.5 meters exceeded the hydraulic capacity of the building’s original ordinary-hazard sprinkler grid and lacked external hydrant ring pressure.',
    solution:
      'Fire Guard engineered a dedicated ESFR branch grid fed by a packaged 1,000 GPM NFPA 20 pump room and looped a DN150 ductile-iron perimeter hydrant main during scheduled weekend bay windows.',
    deliverables: [
      'Hydraulic calculations for ESFR roof-only protection',
      '200 PSI 2-hour hydrostatic pressure test logs',
      'Pitot flow verification across all 14 yard hydrants',
      '12-month preventive maintenance handover schedule',
    ],
    outcomeMetric: 'Zero operational downtime across 320 sprinkler drops',
    testimonial: {
      quote:
        'Fire Guard audited our 14,000 m2 logistics facility, upgraded the main branch lines over scheduled weekend windows, and delivered clean hydrostatic test records for our insurer.',
      author: 'Tariq Al-Mansoor [Placeholder]',
      role: 'Facility Operations Director',
      company: 'Meridian Cold Storage [Placeholder]',
      isPlaceholder: true,
    },
    image: '/images/projects/sprinkler-warehouse-01.jpg',
    imageAlt: 'High-bay warehouse ceiling fitted with ESFR fire sprinkler branch lines',
    illustration: 'project-warehouse',
    isPlaceholder: true,
  },
  {
    id: 'p2',
    slug: 'meridian-financial-atrium',
    title: 'Meridian Financial Atrium',
    sector: 'Commercial',
    location: 'Central Business District [Placeholder]',
    client: 'Harborview Property Holdings [Placeholder]',
    facilitySize: '18-story office tower (22,500 m²)',
    duration: '8 weeks (after-hours cutover)',
    scope: '4-loop addressable fire alarm migration across 18 floors with stairwell pressurization links.',
    year: '2025',
    standards: ['NFPA 72', 'EN 54-2 / 54-4'],
    systemsInstalled: [
      '4-loop addressable fire alarm control panel',
      '640 optical smoke & heat detectors with isolator bases',
      'Elevator recall & HVAC smoke-damper relay matrix',
    ],
    challenge:
      'An aging conventional zone panel suffered frequent ground faults and could not pinpoint individual detector locations during occupied business hours.',
    solution:
      'Our detection crew mapped every existing floor riser, migrated zones floor-by-floor to a redundant Class-A addressable network after 19:00, and verified full lift and stairwell interlocks.',
    deliverables: [
      'Point-by-point device address schedule & zone graphics',
      '72-hour standby battery load test certification',
      'Cause-and-effect witness report with building security',
    ],
    outcomeMetric: '100% nuisance-alarm elimination in 6 months',
    testimonial: {
      quote:
        'Our legacy conventional alarm kept throwing false faults every rainstorm. Their technicians migrated 180 zones to an addressable loop with full zone mapping and zero tenant disruption.',
      author: 'Elena Vance [Placeholder]',
      role: 'Chief Property Manager',
      company: 'Harborview Commercial Tower [Placeholder]',
      isPlaceholder: true,
    },
    image: '/images/projects/commercial-alarm-atrium-01.jpg',
    imageAlt: 'Commercial office lobby with recessed fire sprinklers and smoke beam detectors',
    illustration: 'project-tower',
    isPlaceholder: true,
  },
  {
    id: 'p3',
    slug: 'oakridge-residential-court',
    title: 'Oakridge Residential Court',
    sector: 'Residential',
    location: 'Westside District [Placeholder]',
    client: 'Oakridge Owners Association [Placeholder]',
    facilitySize: '3 residential blocks · 140 apartments',
    duration: '6 weeks',
    scope: 'Wet riser standpipes, 48 swinging hose reel cabinets, and basement car park deluge zone.',
    year: '2024',
    standards: ['NFPA 14', 'EN 671-1', 'NFPA 13R'],
    systemsInstalled: [
      '48 swinging 30 m fire hose reel cabinets',
      'Dual wet-riser landing valve shafts',
      'Basement parking upright sprinkler & CO ventilation interlock',
    ],
    challenge:
      'Corroded landing valves and seized hose reel brackets across three residential blocks failed annual municipal fire inspection.',
    solution:
      'Replaced all 48 hose reel assemblies with EN 671-1 swinging drums, rebuilt landing valve seals, and pressure-tested the basement parking sprinkler grid.',
    deliverables: [
      'Flow-tested wet riser certification per block',
      'Tagged ABC extinguishers at every stairwell landing',
      'Resident safety & extinguisher orientation sheet',
    ],
    outcomeMetric: 'Passed municipal life-safety renewal on first re-inspection',
    testimonial: {
      quote:
        'Replacing 48 hose reel cabinets and testing three riser shafts while families lived on site required real discipline. Every corridor was left spotless each evening.',
      author: 'Nadia Patel [Placeholder]',
      role: 'Association Board Secretary',
      company: 'Oakridge Residential Court [Placeholder]',
      isPlaceholder: true,
    },
    image: '/images/projects/residential-riser-court-01.jpg',
    imageAlt: 'Residential apartment corridor with flush fire hose reel cabinet and call point',
    illustration: 'project-residential',
    isPlaceholder: true,
  },
  {
    id: 'p4',
    slug: 'precision-packaging-plant',
    title: 'Precision Packaging Plant',
    sector: 'Industrial',
    location: 'East Industrial Zone [Placeholder]',
    client: 'Vanguard Print & Packaging [Placeholder]',
    facilitySize: '8,200 m² manufacturing floor',
    duration: '5 weeks',
    scope: 'CO2 local-application suppression for printing presses plus annual NFPA 25 maintenance.',
    year: '2025',
    standards: ['NFPA 12', 'NFPA 25', 'NFPA 10'],
    systemsInstalled: [
      'Manifolded CO2 local-application press suppression',
      'UV/IR flame detectors above solvent ink stations',
      '36 mobile & wall-mounted CO2 and ABC extinguishers',
    ],
    challenge:
      'High-speed solvent ink presses presented rapid flash-fire hazards where water sprinklers alone risked equipment damage and runoff contamination.',
    solution:
      'Installed cross-zoned UV/IR optical flame detection coupled to localized CO2 discharge nozzles with pre-discharge audio/visual lockouts and enclosed exhaust dampers.',
    deliverables: [
      'Enclosure integrity & nozzle orientation verification',
      'Solenoid actuator & manual pull-station commissioning',
      'Quarterly AMC servicing across press & pump rooms',
    ],
    outcomeMetric: '10-second automated press isolation & suppression response',
    testimonial: {
      quote:
        'Their engineers understood solvent-press flash hazards immediately. Insurance underwriting approved our new press line within one week of receiving Fire Guard’s commissioning packet.',
      author: 'David Kowalski [Placeholder]',
      role: 'Plant EHS Manager',
      company: 'Vanguard Print & Packaging [Placeholder]',
      isPlaceholder: true,
    },
    image: '/images/projects/industrial-suppression-plant-01.jpg',
    imageAlt: 'Industrial manufacturing floor with manifolded fire suppression piping',
    illustration: 'project-plant',
    isPlaceholder: true,
  },
  {
    id: 'p5',
    slug: 'harborfront-boutique-hotel',
    title: 'Harborfront Boutique Hotel',
    sector: 'Commercial',
    location: 'Waterfront Quarter [Placeholder]',
    client: 'Harborfront Hospitality Group [Placeholder]',
    facilitySize: '95 guest suites & 2 commercial kitchens',
    duration: '7 weeks',
    scope: 'Concealed pendent sprinklers, kitchen UL 300 hood suppression, and voice evacuation panels.',
    year: '2024',
    standards: ['UL 300', 'NFPA 13', 'NFPA 72'],
    systemsInstalled: [
      'Concealed white-cover pendent sprinklers in guest suites',
      'UL 300 wet-chemical fryer & grill hood suppression',
      '2-channel voice evacuation & stairwell paging system',
    ],
    challenge:
      'Kitchen exhaust renovation and boutique suite ceiling clearances required low-profile concealed heads and automatic gas/electric shutoff interlocks.',
    solution:
      'Coordinated concealed sprinkler drop heights with interior ceilings and commissioned wet-chemical hood nozzles wired directly to main kitchen gas solenoid valves.',
    deliverables: [
      'UL 300 hood nozzle blow-off cap & gas shutoff test report',
      'Decibel level audibility sweep across all 95 guest suites',
      'Class K portable extinguishers mounted at kitchen exits',
    ],
    outcomeMetric: 'Full pre-opening hospitality fire marshal sign-off',
    testimonial: {
      quote:
        'Coordinating concealed ceiling sprinklers with our kitchen hood contractor saved weeks off our pre-opening schedule. Every inspection tag was documented from day one.',
      author: 'Claire Moreau [Placeholder]',
      role: 'General Manager',
      company: 'Harborfront Boutique Hotel [Placeholder]',
      isPlaceholder: true,
    },
    image: '/images/projects/commercial-hotel-kitchen-01.jpg',
    imageAlt: 'Commercial kitchen exhaust hood fitted with wet-chemical suppression nozzles',
    illustration: 'project-hotel',
    isPlaceholder: true,
  },
  {
    id: 'p6',
    slug: 'cedar-grove-senior-residences',
    title: 'Cedar Grove Senior Residences',
    sector: 'Residential',
    location: 'South Suburbs [Placeholder]',
    client: 'Northside Care & Residences [Placeholder]',
    facilitySize: '4-wing assisted living campus',
    duration: '4 weeks',
    scope: 'Pre-action sprinkler system, corridor smoke containment, and quarterly testing contract.',
    year: '2024',
    standards: ['NFPA 13', 'NFPA 25', 'NFPA 101'],
    systemsInstalled: [
      'Double-interlock pre-action valve assembly',
      'Corridor magnetic door-holder release relays',
      '12-site standardized extinguisher & alarm AMC',
    ],
    challenge:
      'Sensitive medical equipment wings required leak-proof pre-action fire protection alongside automatic smoke-barrier door release during alarm events.',
    solution:
      'Commissioned air-supervised pre-action risers with low-air supervisory alerts and tested all magnetic smoke-door hold-open circuits across four residential wings.',
    deliverables: [
      'Pre-action valve trip-time & supervisory pressure logs',
      'Smoke-door release & corridor pressurization verification',
      'Quarterly scheduled inspection calendar across all wings',
    ],
    outcomeMetric: 'All wings passed annual healthcare & life-safety audit',
    testimonial: {
      quote:
        'Ordering certified extinguishers and scheduling quarterly pre-action testing through one team saved our clinic and residence network three separate vendor contracts.',
      author: 'Dr. Kenji Takahashi [Placeholder]',
      role: 'Safety & Compliance Lead',
      company: 'Northside Medical & Care Group [Placeholder]',
      isPlaceholder: true,
    },
    image: '/images/projects/residential-corridor-02.jpg',
    imageAlt: 'Multi-unit residential corridor protected by concealed sprinklers and detectors',
    illustration: 'project-coldstorage',
    isPlaceholder: true,
  },
];
