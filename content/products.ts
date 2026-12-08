export type ProductCategory =
  | 'Extinguishers'
  | 'Fire Alarms'
  | 'Sprinklers'
  | 'Hydrants & Hoses'
  | 'Fire Pumps'
  | 'Suppression';

export type ProductIllustration =
  | 'extinguisher-abc'
  | 'extinguisher-co2'
  | 'alarm-panel'
  | 'sprinkler-head'
  | 'hose-reel'
  | 'fire-pump'
  | 'pillar-hydrant'
  | 'fm200-rack';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  category: ProductCategory;
  shortSpec: string;
  featured?: boolean;
  certifications: string[];
  image: string;
  imageAlt: string;
  illustration: ProductIllustration;
  overview: string;
  applications: string[];
  specs: ProductSpec[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Extinguishers',
  'Fire Alarms',
  'Sprinklers',
  'Hydrants & Hoses',
  'Fire Pumps',
  'Suppression',
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'abc-dry-powder-extinguisher-6kg',
    name: 'ABC Dry Powder Extinguisher — 6 kg',
    category: 'Extinguishers',
    shortSpec: 'Class A/B/C · Stored pressure · 15 bar · EN 3 / UL listed',
    featured: true,
    certifications: ['EN 3-7', 'UL Listed', 'CE Marked'],
    image: '/images/products/abc-dry-powder-6kg.jpg',
    imageAlt: '6 kg ABC dry chemical powder fire extinguisher with brass valve and pressure gauge',
    illustration: 'extinguisher-abc',
    overview:
      'High-performance monoammonium phosphate dry chemical extinguisher designed for mixed Class A (solid combustibles), Class B (flammable liquids), and Class C (energized electrical) hazards.',
    applications: [
      'Commercial corridors and reception zones',
      'Warehouse loading docks and storage bays',
      'Mechanical rooms and parking garages',
    ],
    specs: [
      { label: 'Extinguishing Agent', value: '90% Monoammonium Phosphate (ABC)' },
      { label: 'Capacity', value: '6.0 kg' },
      { label: 'Fire Rating', value: '34A / 183B / C' },
      { label: 'Working Pressure', value: '15 bar at 20 °C' },
      { label: 'Test Pressure', value: '27 bar hydrostatic' },
      { label: 'Discharge Time', value: '18 – 22 seconds' },
      { label: 'Effective Range', value: '4 – 6 meters' },
      { label: 'Operating Temp', value: '-30 °C to +60 °C' },
    ],
  },
  {
    slug: 'co2-fire-extinguisher-5kg',
    name: 'CO2 Carbon Dioxide Extinguisher — 5 kg',
    category: 'Extinguishers',
    shortSpec: 'Class B & Electrical · Seamless alloy cylinder · Frost-free horn',
    featured: true,
    certifications: ['EN 3-7', 'PED Certified', 'BSI Kitemark'],
    image: '/images/products/co2-extinguisher-5kg.jpg',
    imageAlt: '5 kg CO2 fire extinguisher with high-pressure discharge horn and swivel hose',
    illustration: 'extinguisher-co2',
    overview:
      'Clean-discharge carbon dioxide extinguisher that leaves zero residue on sensitive switchgear, server racks, and laboratory instrumentation.',
    applications: [
      'Main electrical switchgear and transformer rooms',
      'Server closets and telecom MDF rooms',
      'CNC machining centers and laboratory benches',
    ],
    specs: [
      { label: 'Extinguishing Agent', value: '99.5% Pure Carbon Dioxide (CO2)' },
      { label: 'Capacity', value: '5.0 kg' },
      { label: 'Fire Rating', value: '89B / Electrical safe up to 35 kV' },
      { label: 'Cylinder Material', value: 'Seamless Chrome-Molybdenum Steel' },
      { label: 'Working Pressure', value: '56 bar at 20 °C' },
      { label: 'Test Pressure', value: '250 bar hydrostatic' },
      { label: 'Discharge Horn', value: 'Insulated anti-static frost-free' },
      { label: 'Gross Weight', value: '13.8 kg' },
    ],
  },
  {
    slug: 'addressable-fire-alarm-panel-2-loop',
    name: 'Addressable Fire Alarm Panel — 2 Loop',
    category: 'Fire Alarms',
    shortSpec: '254 addresses/loop · 72 hr standby · EN 54-2 & NFPA 72',
    featured: true,
    certifications: ['EN 54-2 / 54-4', 'UL 864', 'LPCB Approved'],
    image: '/images/products/addressable-fire-alarm-panel-2-loop.jpg',
    imageAlt: 'Wall-mounted 2-loop addressable fire alarm control panel with LCD event display',
    illustration: 'alarm-panel',
    overview:
      'Microprocessor-controlled 2-loop addressable FACP supporting up to 508 intelligent detectors, manual call points, and I/O interface modules with pinpoint zone reporting.',
    applications: [
      'Multi-story commercial offices and clinics',
      'Schools, hotels, and residential complexes',
      'Industrial facilities requiring HVAC & lift interface',
    ],
    specs: [
      { label: 'Detection Loops', value: '2 Class-A Loops (expandable to 4)' },
      { label: 'Loop Capacity', value: '254 addressable points per loop' },
      { label: 'Event Log', value: '4,000 non-volatile timestamped events' },
      { label: 'Primary Supply', value: '230 VAC 50/60 Hz' },
      { label: 'Standby Batteries', value: '2 × 12V 17Ah SLA (72 hr standby)' },
      { label: 'Sounder Circuits', value: '4 monitored NAC outputs (24 VDC)' },
      { label: 'Enclosure Rating', value: 'IP30 powder-coated steel' },
      { label: 'Networking', value: 'RS-485 / Modbus / BACnet gateway ready' },
    ],
  },
  {
    slug: 'upright-pendent-sprinkler-head-68c',
    name: 'Standard Response Sprinkler Head — 68 °C',
    category: 'Sprinklers',
    shortSpec: 'K-factor 5.6 (80) · 1/2" NPT · Brass / Chrome · UL & FM',
    featured: true,
    certifications: ['UL Listed', 'FM Approved', 'CE 1438'],
    image: '/images/products/sprinkler-head-68c.jpg',
    imageAlt: 'Brass and chrome 68 degree Celsius glass-bulb automatic fire sprinkler head',
    illustration: 'sprinkler-head',
    overview:
      'Glass-bulb automatic fire sprinkler engineered with a 5 mm red thermal bulb for reliable actuation in light and ordinary hazard occupancies.',
    applications: [
      'Office ceilings and retail fit-outs',
      'Warehouses and parking decks',
      'Corridors, lobbies, and plant rooms',
    ],
    specs: [
      { label: 'Orientation', value: 'Pendent / Upright / Horizontal Sidewall' },
      { label: 'Activation Temp', value: '68 °C (155 °F) — Red Glass Bulb' },
      { label: 'K-Factor', value: '5.6 US (80.6 Metric)' },
      { label: 'Thread Size', value: '1/2" NPT (DN15)' },
      { label: 'Max Working Pressure', value: '12.1 bar (175 PSI)' },
      { label: 'Response Type', value: 'Standard / Quick Response (3 mm option)' },
      { label: 'Body Material', value: 'Forged Brass, Chrome or White Polyester' },
    ],
  },
  {
    slug: 'swinging-fire-hose-reel-30m',
    name: 'Swinging Fire Hose Reel — 30 m',
    category: 'Hydrants & Hoses',
    shortSpec: '19 mm reinforced hose · 180° swing arm · EN 671-1',
    certifications: ['EN 671-1', 'BSI Kitemark', 'Civil Defense Approved'],
    image: '/images/products/swinging-hose-reel-30m.jpg',
    imageAlt: 'Red powder-coated 30 meter swinging manual fire hose reel with brass jet-spray nozzle',
    illustration: 'hose-reel',
    overview:
      'Heavy-duty swinging manual fire hose reel mounted on a 180-degree wall bracket, supplied with semi-rigid braided rubber hose and shut-off jet/spray nozzle.',
    applications: [
      'Building risers and stairwell landings',
      'Basement car parks and warehouse aisles',
      'Industrial workshops and corridors',
    ],
    specs: [
      { label: 'Hose Length', value: '30 meters' },
      { label: 'Hose Diameter', value: '19 mm (3/4") ID semi-rigid' },
      { label: 'Working Pressure', value: '12 bar (Test pressure 24 bar)' },
      { label: 'Inlet Connection', value: '1" BSP with brass gate valve' },
      { label: 'Swing Angle', value: '180° heavy-duty wall bracket' },
      { label: 'Finish', value: 'UV-stabilized Flame Red epoxy powder coat' },
    ],
  },
  {
    slug: 'electric-centrifugal-fire-pump-skid',
    name: 'UL/FM Fire Pump Package — 750 GPM',
    category: 'Fire Pumps',
    shortSpec: 'Electric + Diesel + Jockey · 10 bar head · NFPA 20 skid',
    certifications: ['UL Listed', 'FM Approved', 'NFPA 20 Compliant'],
    image: '/images/products/fire-pump-skid-750gpm.jpg',
    imageAlt: 'Packaged electric, diesel, and jockey centrifugal fire pump skid with controllers',
    illustration: 'fire-pump',
    overview:
      'Pre-piped, factory-tested horizontal split-case fire pump assembly combining main electric, standby diesel, and pressure-maintaining jockey pumps on a structural steel base.',
    applications: [
      'High-rise sprinkler and standpipe risers',
      'Logistics distribution centers and factories',
      'Campus hydrant ring mains',
    ],
    specs: [
      { label: 'Rated Capacity', value: '750 GPM (2,839 L/min)' },
      { label: 'Rated Head', value: '10 bar (145 PSI) at 100% flow' },
      { label: 'Configuration', value: '1 Electric + 1 Diesel + 1 Vertical Jockey' },
      { label: 'Suction / Discharge', value: 'DN150 / DN125 flanged ANSI 150' },
      { label: 'Controllers', value: 'UL/FM listed Wye-Delta & Diesel Auto-Start' },
      { label: 'Skid Frame', value: 'Hot-dip galvanized structural C-channel' },
    ],
  },
  {
    slug: 'double-outlet-pillar-hydrant',
    name: 'Double-Outlet Pillar Fire Hydrant',
    category: 'Hydrants & Hoses',
    shortSpec: 'DN100 flanged · 2 × 65 mm instantaneous outlets · BS 750',
    certifications: ['BS 750', 'EN 14384', 'WRAS Coatings'],
    image: '/images/products/double-outlet-pillar-hydrant.jpg',
    imageAlt: 'Cast-iron double-outlet red external pillar fire hydrant on flanged riser',
    illustration: 'pillar-hydrant',
    overview:
      'Ductile-iron external fire hydrant engineered for rapid fire brigade coupling across perimeter hydrant ring mains.',
    applications: [
      'Industrial estate perimeter mains',
      'Warehouse yard fire lanes',
      'Hospital and university campuses',
    ],
    specs: [
      { label: 'Inlet Flange', value: 'DN100 / 4" PN16 drilled' },
      { label: 'Outlets', value: '2 × 2.5" (65 mm) BS 336 Instantaneous Female' },
      { label: 'Body Material', value: 'Ductile Iron GGG50, fusion-bonded epoxy' },
      { label: 'Working Pressure', value: '16 bar (Seat test 17.6 bar)' },
      { label: 'Drainage', value: 'Automatic frost-proof drain valve' },
    ],
  },
  {
    slug: 'clean-agent-fm200-cylinder-rack',
    name: 'Clean Agent Suppression Rack — HFC-227ea',
    category: 'Suppression',
    shortSpec: '10 sec discharge · Zero residue · Server & switchgear safe',
    certifications: ['UL Listed', 'FM Approved', 'NFPA 2001'],
    image: '/images/products/clean-agent-fm200-rack.jpg',
    imageAlt: 'Manifolded clean agent fire suppression cylinders with solenoid actuators',
    illustration: 'fm200-rack',
    overview:
      'Engineered total-flooding clean agent fire suppression system that extinguishes Class A, B, and C fires within 10 seconds without damaging servers, archives, or electrical hardware.',
    applications: [
      'Data centers and server rooms',
      'Substations and switchgear vaults',
      'Museum archives and medical imaging suites',
    ],
    specs: [
      { label: 'Agent Options', value: 'HFC-227ea (FM-200) / FK-5-1-12 (Novec 1230)' },
      { label: 'Design Concentration', value: '7.0% – 8.7% by volume' },
      { label: 'Discharge Time', value: '≤ 10 seconds' },
      { label: 'Cylinder Pressure', value: '25 bar or 42 bar nitrogen super-pressurized' },
      { label: 'Actuation', value: 'Cross-zoned smoke/heat + manual pull release' },
    ],
  },
];
