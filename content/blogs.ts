export type BlogCategory = 'Compliance' | 'Hardware Guide' | 'Maintenance';

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  keyTakeaways: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'nfpa-25-sprinkler-inspection-cadence',
    title: 'NFPA 25 Inspection Cadence: What Facility Managers Must Log Every Quarter',
    category: 'Compliance',
    publishedAt: 'November 14, 2026',
    readTime: '5 min read',
    author: 'Fire Guard Engineering Desk',
    excerpt:
      'A practical breakdown of weekly gauge checks, quarterly alarm valve tests, and annual main drain logs required to keep sprinkler coverage audit-ready.',
    featured: true,
    image: '/images/blogs/nfpa-25-inspection-01.jpg',
    imageAlt: 'Sprinkler riser pressure gauges and alarm check valve assembly',
    sections: [
      {
        heading: 'Why missed logs void insurance coverage',
        body: [
          'Most sprinkler failures stem not from pipe rupture, but from a closed control valve left shut after minor tenant plumbing work. NFPA 25 establishes strict inspection intervals precisely to catch human error before a fire event.',
          'Insurance underwriters routinely audit the past 12 months of riser logs during claim review. Unsigned paper tags or gaps between quarterly flow-switch checks frequently trigger policy surcharges.',
        ],
      },
      {
        heading: 'Weekly, quarterly, and annual checkpoints',
        body: [
          'Weekly checks can be performed by trained on-site building staff: verify control valves remain locked open, inspect wet-system pressure gauges for normal static readings, and confirm fire pump room heaters are active.',
          'Quarterly and annual testing should be completed by certified fire protection technicians. This includes waterflow alarm tests via the inspector test valve, main drain residual pressure comparisons, and full pump flow-curve validation.',
        ],
      },
    ],
    keyTakeaways: [
      'Compare main drain residual pressure year-over-year to spot hidden valve obstructions early.',
      'Maintain a spare sprinkler head cabinet with at least 6 heads of each type and wrench on site.',
      'Keep tamper switches wired to the main fire alarm panel for instant valve-closure alerts.',
    ],
  },
  {
    slug: 'selecting-extinguisher-class-commercial-kitchens',
    title: 'Choosing Between CO2, ABC Powder, and Wet Chemical Extinguishers in Commercial Facilities',
    category: 'Hardware Guide',
    publishedAt: 'October 28, 2026',
    readTime: '4 min read',
    author: 'Fire Guard Field Operations',
    excerpt:
      'Putting dry chemical powder inside a server closet or grease kitchen creates secondary damage and reignition risk. Match agent chemistry to the real fuel load.',
    image: '/images/blogs/extinguisher-selection-01.jpg',
    imageAlt: 'Side-by-side comparison of ABC dry powder and CO2 fire extinguishers on wall brackets',
    sections: [
      {
        heading: 'Why one extinguisher type never fits every room',
        body: [
          'ABC monoammonium phosphate powder is versatile across wood, paper, and flammable liquids, making it ideal for general corridors and loading bays. However, its fine acidic dust corrodes circuit boards and ruins precision electronics.',
          'For electrical switchgear rooms and server racks, pair a 5 kg CO2 unit with clean-agent suppression. CO2 displaces oxygen cleanly without conductive residue.',
        ],
      },
      {
        heading: 'Commercial kitchens require saponification',
        body: [
          'High-temperature cooking oils in commercial fryers reignite rapidly if hit with standard CO2. Wet chemical Class K/F agents react with hot cooking fat to create a non-combustible foam blanket that cools and seals the surface.',
        ],
      },
    ],
    keyTakeaways: [
      'Never mount ABC powder units directly inside server rooms or medical imaging suites.',
      'Space portable units so maximum travel distance never exceeds 15 to 23 meters depending on hazard class.',
      'Verify annual external inspection tags and 5-year / 12-year hydrostatic test dates.',
    ],
  },
  {
    slug: 'addressable-vs-conventional-fire-alarm-panels',
    title: 'Addressable vs. Conventional Fire Alarm Panels: When to Upgrade Your Building Loop',
    category: 'Hardware Guide',
    publishedAt: 'October 09, 2026',
    readTime: '6 min read',
    author: 'Fire Guard Systems Team',
    excerpt:
      'How point-by-point addressable loops slash troubleshooting time, eliminate blind zone searches, and simplify phased building retrofits.',
    image: '/images/blogs/addressable-alarm-upgrade-01.jpg',
    imageAlt: 'Technician testing an addressable smoke detector loop at a central panel',
    sections: [
      {
        heading: 'Zone guessing vs. exact device location',
        body: [
          'A conventional panel groups 15 to 30 detectors onto a single radial zone wire. When a sensor triggers on Floor 4, security must physically walk every room on that floor to locate the LED.',
          'An addressable loop assigns a unique digital ID to each detector, call point, and duct module. The LCD screen immediately pinpoints "Level 4 — East Electrical Closet Smoke Detector" within two seconds.',
        ],
      },
      {
        heading: 'Lower cabling labor during retrofits',
        body: [
          'Because addressable devices share a single Class-A loop pair with short-circuit isolators between zones, upgrading a mid-size building requires significantly less conduit run than multi-zone conventional wiring.',
        ],
      },
    ],
    keyTakeaways: [
      'Always install loop isolator bases every 20 to 32 devices so a single short never blinds an entire floor.',
      'Audit 24-hour standby battery capacity whenever adding new strobes or relay interfaces.',
    ],
  },
  {
    slug: 'hydrant-pressure-testing-warehouse-compliance',
    title: 'Preparing Your Warehouse Hydrant Ring Main for Annual Pitot Flow Testing',
    category: 'Maintenance',
    publishedAt: 'September 21, 2026',
    readTime: '4 min read',
    author: 'Fire Guard Engineering Desk',
    excerpt:
      'Checklist for clearing hydrant valve pits, exercising isolation gate valves, and verifying jockey pump cut-in pressure ahead of municipal inspections.',
    image: '/images/blogs/hydrant-flow-testing-01.jpg',
    imageAlt: 'External pillar hydrant and pressure manifold prepared for flow testing',
    sections: [
      {
        heading: 'Common causes of hydrant test failures',
        body: [
          'External pillar hydrants suffer from sediment buildup, stiff spindles, and missing outlet caps when left untouched between annual audits. Exercising each valve quarterly keeps stem packing supple and prevents sudden packing leaks under test load.',
        ],
      },
      {
        heading: 'Coordination with your fire pump room',
        body: [
          'Before opening a yard hydrant for pitot testing, confirm the diesel pump battery chargers, fuel tank levels, and automatic start pressure switch thresholds are verified so the main pump starts cleanly when system pressure drops.',
        ],
      },
    ],
    keyTakeaways: [
      'Flush dead-end hydrant legs until water runs clear before attaching pitot gauges.',
      'Confirm jockey pump differential prevents false main-pump starts from minor thermal pressure swings.',
    ],
  },
];
