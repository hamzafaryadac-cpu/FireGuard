export type IllustrationType =
  | 'hero-installation'
  | 'service-install'
  | 'service-upgrade'
  | 'service-maintenance'
  | 'service-inspection'
  | 'service-alarm';

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Installation' | 'Maintenance' | 'Compliance';
  summary: string;
  deliverables: string[];
  standards: string[];
  cadence: string;
  idealFor: string;
  image: string;
  imageAlt: string;
  illustrationType: IllustrationType;
  overviewParagraphs: string[];
  checklist: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'new-fire-system-installation',
    title: 'New Fire System Installation',
    shortTitle: 'New System Installation',
    category: 'Installation',
    summary:
      'End-to-end engineering, pipework fabrication, pump room rigging, and commissioning for new commercial, residential, and industrial builds.',
    deliverables: [
      'Hydraulic calculation & CAD shop drawings',
      'UL/FM listed sprinklers, hydrants, and pump skids',
      'Hydrostatic pressure testing & authority handover',
    ],
    standards: ['NFPA 13', 'NFPA 14', 'NFPA 20'],
    cadence: 'Turnkey project schedule',
    idealFor: 'New warehouses, commercial towers, factories, and residential developments',
    image: '/images/services/new-fire-system-installation-01.jpg',
    imageAlt: 'Technicians installing overhead galvanized fire sprinkler mains in a commercial warehouse',
    illustrationType: 'service-install',
    overviewParagraphs: [
      'Every new facility begins with hazard classification and hydraulic modeling. Our engineers size risers, cross-mains, and fire pump curves so pressure and flow remain stable at the most remote sprinkler head.',
      'We coordinate directly with MEP contractors to route pipework cleanly around HVAC ducts and cable trays, avoiding costly site rework before municipal fire marshal inspection.',
    ],
    checklist: [
      'Hazard classification & hydraulic calculations',
      'Pump room foundation, suction header, and jockey pump alignment',
      'Branch-line hydrostatic test at 200 PSI for 2 hours',
      'As-built drawings and valve chart tagging at handover',
    ],
  },
  {
    slug: 'existing-system-upgrade',
    title: 'Existing System Upgrade',
    shortTitle: 'System Upgrade',
    category: 'Installation',
    summary:
      'Phased retrofits for aging sprinkler grids, obsolete conventional alarm panels, and under-sized hydrant mains without halting daily operations.',
    deliverables: [
      'Legacy riser & valve replacement',
      'Conventional-to-addressable panel migration',
      'After-hours cutover planning',
    ],
    standards: ['NFPA 13R', 'NFPA 72', 'EN 54'],
    cadence: 'Phased zero-downtime rollout',
    idealFor: 'Older office buildings, tenant fit-outs, and warehouse racking reconfigurations',
    image: '/images/services/existing-system-upgrade-01.jpg',
    imageAlt: 'Upgraded fire alarm control panel and riser manifold inside an existing commercial building',
    illustrationType: 'service-upgrade',
    overviewParagraphs: [
      'When warehouse racking height increases or office partitions shift, original fire protection coverage frequently falls out of compliance. We audit existing pipe schedules and detection spacing before designing targeted retrofits.',
      'Work is scheduled in isolated zones with temporary fire-watch protocols so occupied floors remain protected throughout the upgrade.',
    ],
    checklist: [
      'Ultrasonic pipe wall thickness and internal scale inspection',
      'Sprinkler deflector clearance & racking flue space audit',
      'Panel loop mapping and battery autonomy upgrade',
      'Updated cause-and-effect matrix verification',
    ],
  },
  {
    slug: 'preventive-maintenance-amc',
    title: 'Preventive Maintenance (AMC)',
    shortTitle: 'Maintenance',
    category: 'Maintenance',
    summary:
      'Scheduled quarterly and annual preventive servicing contracts for pumps, extinguishers, hose reels, and suppression cylinders.',
    deliverables: [
      'Monthly/quarterly site technician visits',
      '4-hour emergency callout priority [Placeholder]',
      'Extinguisher refilling & hydrostatic re-testing',
    ],
    standards: ['NFPA 25', 'NFPA 10', 'NFPA 2001'],
    cadence: 'Monthly, quarterly, or annual contract',
    idealFor: 'Hotels, hospitals, logistics hubs, and multi-tenant commercial estates',
    image: '/images/services/preventive-maintenance-amc-01.jpg',
    imageAlt: 'Fire safety engineer checking diesel fire pump pressure gauges during scheduled maintenance',
    illustrationType: 'service-maintenance',
    overviewParagraphs: [
      'Fire protection hardware sits idle until an emergency demands instant full-rated performance. Our Annual Maintenance Contracts eliminate seize-ups, dry seals, and depleted battery banks before they trigger audit failures.',
      'Each visit concludes with a signed asset-by-asset register noting pressure readings, valve positions, and any corrective spares installed.',
    ],
    checklist: [
      'Diesel & electric fire pump weekly/monthly churn test verification',
      'Control valve tamper switch and seal integrity check',
      'Extinguisher weight, gauge, and nozzle inspection',
      'Hose reel swing-arm lubrication and leak test',
    ],
  },
  {
    slug: 'inspection-and-testing',
    title: 'Inspection & Testing',
    shortTitle: 'Inspection & Testing',
    category: 'Compliance',
    summary:
      'Independent flow testing, hydrostatic certification, and compliance reporting required by fire marshals and commercial insurers.',
    deliverables: [
      'Main drain & hydrant flow-rate testing',
      'Backflow preventer & alarm bell verification',
      'Signed compliance certificate packet',
    ],
    standards: ['NFPA 25', 'NFPA 24', 'ISO 9001 [Placeholder]'],
    cadence: 'Annual or pre-audit certification',
    idealFor: 'Properties preparing for insurance renewal, municipal licensing, or occupancy permits',
    image: '/images/services/inspection-and-testing-01.jpg',
    imageAlt: 'Pitot tube hydrant flow test measuring static and residual water pressure outdoors',
    illustrationType: 'service-inspection',
    overviewParagraphs: [
      'Insurers and local authorities require documented proof that water supplies and alarm notification appliances operate within specification under load.',
      'Our testing team deploys calibrated pitot gauges, smoke aerosol testers, and ultrasonic flow meters to generate objective test logs without guesswork.',
    ],
    checklist: [
      'Static, residual, and pitot flow pressure logging',
      'Inspector’s test valve trip-time measurement',
      'Clean-agent enclosure door-fan integrity test',
      'Deficiency list prioritized by life-safety severity',
    ],
  },
  {
    slug: 'fire-alarm-servicing',
    title: 'Fire Alarm Servicing',
    shortTitle: 'Fire Alarm Servicing',
    category: 'Maintenance',
    summary:
      'Loop diagnostics, smoke detector sensitivity cleaning, battery load testing, and cause-and-effect programming for life-safety panels.',
    deliverables: [
      'Optical & heat detector chamber cleaning',
      '24-hour standby battery load verification',
      'HVAC damper & elevator recall interface tests',
    ],
    standards: ['NFPA 72', 'EN 54-13', 'BS 5839'],
    cadence: 'Semi-annual & annual servicing',
    idealFor: 'High-rise offices, schools, data centers, and residential towers',
    image: '/images/services/fire-alarm-servicing-01.jpg',
    imageAlt: 'Technician diagnosing an addressable fire alarm control panel loop',
    illustrationType: 'service-alarm',
    overviewParagraphs: [
      'Dust accumulation, ground faults, and aging standby batteries are the leading causes of nuisance alarms and silent panel failures.',
      'We service leading addressable and conventional control panels, test every manual call point and sounder strobe, and confirm relay integration with elevators and smoke exhaust fans.',
    ],
    checklist: [
      '100% device functional test (smoke, heat, beam, manual call point)',
      'Panel loop resistance, earth fault, and power supply ripple check',
      'Sounder decibel verification across stairwells and corridors',
      'Cause-and-effect interlock check with HVAC and access control',
    ],
  },
];

export const MAINTENANCE_PLANS = [
  {
    name: 'Essential Compliance',
    cadence: 'Semi-Annual Visits',
    target: 'Retail units, clinics, and small offices',
    items: [
      '2 scheduled inspections per year',
      'Portable extinguisher tagging & gauge check',
      'Fire alarm loop & battery load test',
      'Digital compliance log for municipal renewal',
    ],
  },
  {
    name: 'Commercial Standard',
    cadence: 'Quarterly Visits',
    target: 'Multi-floor offices, schools, and residential towers',
    items: [
      '4 scheduled inspections per year',
      'Sprinkler valve, flow switch, and pump churn audit',
      'Hose reel, hydrant, and booster inlet inspection',
      'Priority WhatsApp dispatch within 8 hours [Placeholder]',
    ],
  },
  {
    name: 'Industrial 24/7',
    cadence: 'Monthly Visits',
    target: 'Warehouses, manufacturing plants, and data centers',
    items: [
      '12 scheduled engineering visits per year',
      'Full pump room, deluge, and suppression servicing',
      'Annual pitot hydrant flow & hydrostatic testing included',
      'Dedicated 4-hour emergency SLA [Placeholder]',
    ],
  },
];
