export interface TeamMember {
  name: string;
  role: string;
  credential: string;
  bio: string;
  isPlaceholder: boolean;
}

export interface TimelineEntry {
  year: string;
  title: string;
  detail: string;
  isPlaceholder: boolean;
}

export const ABOUT_STORY = {
  headline: 'Eighteen years of disciplined fire protection engineering.',
  intro:
    'Fire Guard was founded to bridge a gap property owners know well: equipment suppliers rarely understand site hydraulics, and installation contractors rarely stick around for long-term servicing.',
  paragraphs: [
    'We operate as a unified life-safety partner—stocking certified fire-fighting hardware alongside a field engineering crew trained in sprinkler hydraulics, addressable alarm diagnostics, and clean-agent suppression.',
    'From single-building extinguisher audits to multi-pump industrial logistics parks, every system we deliver is backed by documented testing, honest bills of quantities, and direct technician access.',
  ],
  image: '/images/about/fire-guard-engineering-team-01.jpg',
  imageAlt: 'Fire Guard engineers reviewing CAD sprinkler drawings inside a mechanical pump room',
};

export const MISSION_VALUES = [
  {
    title: 'Zero Uncertified Hardware',
    body: 'Every valve, cylinder, head, and panel we supply carries verifiable UL, FM, EN, or BSI listing marks.',
  },
  {
    title: 'Code Clarity Without Jargon',
    body: 'We translate municipal and NFPA requirements into clear scope checklists so facility owners know exactly what is mandatory.',
  },
  {
    title: 'Service Beyond Handover',
    body: 'Installation is day one. Our preventive maintenance schedules protect your compliance record across decades.',
  },
  {
    title: 'Rapid Field Accountability',
    body: 'Direct WhatsApp dispatch connects facility managers straight to scheduling engineers—never an automated ticket queue.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Tariq Hassan [Placeholder]',
    role: 'Principal Fire Protection Engineer',
    credential: 'CFPS / NFPA Member [Placeholder]',
    bio: 'Leads hydraulic calculation reviews, pump-room commissioning, and municipal fire marshal sign-offs across industrial builds.',
    isPlaceholder: true,
  },
  {
    name: 'Rachel Lin [Placeholder]',
    role: 'Head of Detection & Suppression',
    credential: 'NICET Level III Equivalent [Placeholder]',
    bio: 'Specializes in addressable alarm loop migrations, voice evacuation integration, and clean-agent data center systems.',
    isPlaceholder: true,
  },
  {
    name: 'Marcus Okonkwo [Placeholder]',
    role: 'Field Maintenance Director',
    credential: '15 yrs Field Operations [Placeholder]',
    bio: 'Oversees quarterly AMC crews, hydrostatic re-testing schedules, and 24/7 emergency fault dispatch.',
    isPlaceholder: true,
  },
];

export const CERTIFICATIONS = [
  {
    code: 'NFPA 10 / 13 / 20 / 25 / 72',
    label: 'Engineering & Inspection Standards [Placeholder alignment]',
    detail: 'Design, installation, and periodic testing workflows structured to NFPA benchmarks.',
  },
  {
    code: 'UL & FM Listed Supply',
    label: 'Certified Equipment Sourcing',
    detail: 'Core sprinkler heads, valves, fire pumps, and suppression manifolds sourced from UL/FM lines.',
  },
  {
    code: 'ISO 9001:2015 [Placeholder]',
    label: 'Quality Management System',
    detail: 'Replace with verified company ISO registration number prior to production launch.',
  },
  {
    code: 'Civil Defense Grade A [Placeholder]',
    label: 'Authorized Contractor License',
    detail: 'Replace with official regional fire authority contractor license ID.',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: '2008',
    title: 'Founded as portable equipment & refilling workshop [Placeholder]',
    detail: 'Started serving local commercial offices and retail properties with certified extinguisher supply and tagging.',
    isPlaceholder: true,
  },
  {
    year: '2013',
    title: 'Expanded into sprinkler & hydrant contracting [Placeholder]',
    detail: 'Established in-house hydraulic design and pipe fabrication teams for mid-rise and industrial facilities.',
    isPlaceholder: true,
  },
  {
    year: '2019',
    title: 'Addressable alarm & clean-agent division launched [Placeholder]',
    detail: 'Added dedicated detection engineers for hospitals, server rooms, and multi-loop commercial complexes.',
    isPlaceholder: true,
  },
  {
    year: '2025',
    title: '1,450+ systems installed & active AMC portfolio [Placeholder]',
    detail: 'Operating full-lifecycle hardware supply, commissioning, and digital compliance logging.',
    isPlaceholder: true,
  },
];
