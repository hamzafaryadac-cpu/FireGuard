import { TechnicalPlateVariant } from '@/src/components/SiteImage';

export type TrainingTrack = 'Equipment & Systems' | 'Emergency & Evacuation';

export interface TrainingModule {
  id: string;
  code: string;
  title: string;
  track: TrainingTrack;
  duration: string;
  audience: string;
  summary: string;
  topics: string[];
  practicalDrill: string;
}

export interface RoleTrack {
  role: string;
  focus: string;
  recommendedModules: string[];
  cadence: string;
}

export interface TrainingFaq {
  question: string;
  answer: string;
}

export const TRAINING_HERO = {
  kicker: 'Life-Safety Training Programs',
  title: 'Train Every Team Member on Fire Systems & Response',
  description:
    'Certified hardware only protects a building when on-site personnel know how to read an alarm panel, operate an extinguisher, isolate a valve, and lead an evacuation.',
  image: '/images/training/fire-safety-practical-drill-01.jpg',
  imageAlt: 'Fire Guard instructor guiding facility staff on portable fire extinguisher operation and alarm panel controls',
  variant: 'service-alarm' as TechnicalPlateVariant,
};

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'm1',
    code: '01',
    title: 'Portable Extinguisher Live Operation',
    track: 'Equipment & Systems',
    duration: '90 min',
    audience: 'All staff, security & floor teams',
    summary:
      'Hands-on instruction matching ABC powder, CO2, foam, and Class K extinguishers to real fuel hazards alongside safe distance and wind approach.',
    topics: [
      'PASS technique (Pull, Aim, Squeeze, Sweep) under controlled supervision',
      'Why CO2 protects switchgear while ABC powder damages electronics',
      'Reading cylinder pressure gauges, tamper pins, and expiry tags',
    ],
    practicalDrill: 'Controlled live-discharge or clean-agent simulator pass per attendee',
  },
  {
    id: 'm2',
    code: '02',
    title: 'Fire Alarm Control Panel (FACP) Operation',
    track: 'Equipment & Systems',
    duration: '2 hours',
    audience: 'Security desks, BMS operators & facility supervisors',
    summary:
      'Step-by-step operator training on interpreting fire vs. trouble/supervisory alerts, silencing sounders safely, and never resetting a panel before physical verification.',
    topics: [
      'Fire Alarm vs. Supervisory vs. Fault LED & LCD interpretation',
      'Safe use of Acknowledge, Silence Sounders, Evacuate, and Reset keys',
      'Zone-to-floor-map lookup and temporary zone isolation logging',
    ],
    practicalDrill: 'Live addressable panel fault & alarm triage tabletop simulation',
  },
  {
    id: 'm3',
    code: '03',
    title: 'Sprinkler Riser, Pump Room & Hose Reel Drills',
    track: 'Equipment & Systems',
    duration: '2.5 hours',
    audience: 'Facility engineers & building maintenance crews',
    summary:
      'Technical walk-through of your site’s actual pump room, OS&Y isolation valves, jockey pump cut-in gauges, and 30 m swinging hose reel deployment.',
    topics: [
      'Locating main OS&Y control valves and post-incident shutoff authorization',
      'Weekly visual gauge checks for electric, diesel, and jockey pumps',
      'Two-person unspooling and jet/spray nozzle control on 30 m hose reels',
    ],
    practicalDrill: 'On-site mechanical room walk-through and wet hose reel deployment',
  },
  {
    id: 'm4',
    code: '04',
    title: 'Fire Warden & Floor Evacuation Leadership',
    track: 'Emergency & Evacuation',
    duration: '2 hours',
    audience: 'Appointed floor wardens & HR/safety leads',
    summary:
      'Structured evacuation command training covering rapid floor sweeps, stairwell smoke checks, mobility-assisted egress, and fire brigade handover briefings.',
    topics: [
      'Pre-evacuation room sweep and closed-door fire containment rules',
      'Assembly point headcount verification and missing-person escalation',
      'Assisting mobility-impaired occupants using refuge areas and evac chairs',
    ],
    practicalDrill: 'Timed unannounced or scheduled building evacuation drill debrief',
  },
  {
    id: 'm5',
    code: '05',
    title: 'Kitchen Hood & Industrial Suppression Safety',
    track: 'Equipment & Systems',
    duration: '90 min',
    audience: 'Commercial kitchen chefs, plant operators & EHS staff',
    summary:
      'Targeted hazard training on UL 300 wet-chemical hood manual pull stations, Class K oil fires, and clean-agent / CO2 pre-discharge evacuation alarms.',
    topics: [
      'Manual pull-station activation and automatic gas/power shutoff verification',
      'Never applying water or CO2 to deep-fat fryer oil fires',
      'Clean-agent / CO2 30-second pre-discharge lockout and room-clearance rules',
    ],
    practicalDrill: 'Kitchen & plant room manual release location and shutoff walk-through',
  },
  {
    id: 'm6',
    code: '06',
    title: 'Daily Fire Watch & Inspection Readiness',
    track: 'Emergency & Evacuation',
    duration: '90 min',
    audience: 'Maintenance supervisors, warehouse leads & shift managers',
    summary:
      'Practical daily walk-around standards to keep fire doors, egress corridors, sprinkler clearances, and hot-work zones compliant between annual audits.',
    topics: [
      'Maintaining 450 mm sprinkler deflector clearance in warehouse racking',
      'Hot-work permit fire-watch duties (welding, grinding, roofing)',
      'Weekly logbook documentation for insurers and municipal inspectors',
    ],
    practicalDrill: 'Site compliance walk-around scoring 15 high-frequency audit checks',
  },
];

export const ROLE_TRACKS: RoleTrack[] = [
  {
    role: 'Facility & Maintenance Engineers',
    focus: 'Pump rooms, riser isolation valves, alarm panel diagnostics, and weekly NFPA 25 logbooks.',
    recommendedModules: ['Module 02 (FACP)', 'Module 03 (Risers & Pumps)', 'Module 06 (Readiness)'],
    cadence: 'Annual + new-hire onboarding',
  },
  {
    role: 'Fire Wardens & Office Marshals',
    focus: 'Floor sweep command, extinguisher selection, assembly roll-call, and assisted evacuation.',
    recommendedModules: ['Module 01 (Extinguishers)', 'Module 04 (Evacuation)'],
    cadence: 'Semi-annual drill & refresher',
  },
  {
    role: 'Security & Reception Desks',
    focus: 'First-responder alarm panel triage, lift recall confirmation, and brigade access escort.',
    recommendedModules: ['Module 02 (FACP)', 'Module 04 (Evacuation)', 'Module 01 (Extinguishers)'],
    cadence: 'Quarterly tabletop + annual drill',
  },
  {
    role: 'Warehouse, Plant & Kitchen Crews',
    focus: 'Flammable liquid/oil hazards, hood pull stations, hose reels, and racking clearance.',
    recommendedModules: ['Module 01 (Extinguishers)', 'Module 05 (Suppression)', 'Module 06 (Readiness)'],
    cadence: 'Annual site-specific session',
  },
];

export const TRAINING_DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Site & System Review',
    detail:
      'Before training day, our instructor inspects your actual alarm panel model, pump room, extinguisher classes, and floor exits so examples match your building.',
  },
  {
    step: '02',
    title: 'Classroom & Tabletop Briefing',
    detail:
      'Clear 45–60 minute visual session covering fire behavior, equipment limits, panel controls, and role responsibilities without dense legal jargon.',
  },
  {
    step: '03',
    title: 'Hands-On Practical Drills',
    detail:
      'Attendees handle real extinguishers, locate your facility’s valves and pull stations, practice panel silence/triage steps, and complete a timed evacuation.',
  },
  {
    step: '04',
    title: 'Attendance & Competency Records',
    detail:
      'Receive a signed participant roster, drill timing report, and completion certificates [Placeholder certificate format] for HR and insurance files.',
  },
];

export const TRAINING_FAQS: TrainingFaq[] = [
  {
    question: 'Do you conduct training at our building using our own fire systems?',
    answer:
      'Yes. We tailor every session around your building’s exact fire alarm control panel, riser valves, hose reels, and assembly points so staff train on the equipment they will actually use.',
  },
  {
    question: 'How many people can attend one session?',
    answer:
      'For hands-on practical drills, we recommend 10 to 25 participants per batch so every person operates an extinguisher and completes panel/valve walk-throughs directly.',
  },
  {
    question: 'Can we bundle Fire Warden & Evacuation Drills with our AMC visit?',
    answer:
      'Yes. Many commercial offices, clinics, and warehouses schedule semi-annual evacuation drills and extinguisher training alongside their quarterly maintenance inspection.',
  },
  {
    question: 'Do participants receive training certificates for insurance or safety audits?',
    answer:
      'Yes. Every completed session includes a dated attendance roster, drill observation summary, and individual completion certificates [Placeholder — align format with local authority requirements].',
  },
];
