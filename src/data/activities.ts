export interface ActivityLocation {
  id: string;
  district: string;
  village: string;
  title: string;
  image: string;
  focus: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  badge: string;
  tagline: string;
  image: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
}

export const ACTIVITY_DISTRICTS = [
  'All Districts',
  'Ahmedabad',
  'Amreli',
  'Gandhinagar',
  'Kheda',
  'Baroda',
  'Sabarkantha',
  'Devbhoomi Dwarka',
  'Banaskantha',
];

export const FARMER_MEETINGS: ActivityLocation[] = [
  {
    id: 'bavla',
    district: 'Ahmedabad',
    village: 'Bavla',
    title: 'Ahmedabad — Bavla Farmer Sabha',
    image: '/images/activity/bavla.jpg',
    focus: 'Paddy seed treatment & soil humus restoration workshop',
  },
  {
    id: 'anand',
    district: 'Kheda',
    village: 'Anand',
    title: 'Kheda — Anand Growers Meet',
    image: '/images/activity/anand.jpg',
    focus: 'Natural farming transition for tobacco & vegetable growers',
  },
  {
    id: 'amreli',
    district: 'Amreli',
    village: 'Amreli Central',
    title: 'Amreli — District Farmer Training',
    image: '/images/activity/amreli.jpg',
    focus: 'Cotton pink bollworm & groundnut soil care briefing',
  },
  {
    id: 'savli',
    district: 'Baroda',
    village: 'Savli',
    title: 'Baroda — Savli Krishi Samvad',
    image: '/images/activity/savli-baroda.jpg',
    focus: 'Zero-residue pest shield & foliar nutrition session',
  },
  {
    id: 'jam-khambhadiya',
    district: 'Devbhoomi Dwarka',
    village: 'Jam Khambhadiya',
    title: 'Dwarka — Jam Khambhadiya Meet',
    image: '/images/activity/jam-khambhadiya.jpg',
    focus: 'Coastal salinity soil care & groundnut root strengthening',
  },
  {
    id: 'medra',
    district: 'Gandhinagar',
    village: 'Medra',
    title: 'Gandhinagar — Medra Village Meeting',
    image: '/images/activity/medra-gandhinagar.jpg',
    focus: 'Live soil testing demonstration & Bhoomishakti guidance',
  },
  {
    id: 'vehlal',
    district: 'Gandhinagar',
    village: 'Vehlal',
    title: 'Gandhinagar — Vehlal Farmers Sabha',
    image: '/images/activity/vehlal.jpg',
    focus: 'Reducing chemical fertilizer dependency season by season',
  },
  {
    id: 'vadali-kampa',
    district: 'Sabarkantha',
    village: 'Vadali Kampa, Idar',
    title: 'Sabarkantha — Vadali Kampa Idar',
    image: '/images/activity/vadali-idar.jpg',
    focus: 'Potato & horticulture Hi-Yield nutrition program',
  },
  {
    id: 'una',
    district: 'Devbhoomi Dwarka',
    village: 'Una & Gir Belt',
    title: 'Saurashtra — Una Farmers Meet',
    image: '/images/activity/una.jpg',
    focus: 'Orchard & vegetable virus-free farming techniques',
  },
  {
    id: 'vadgam',
    district: 'Banaskantha',
    village: 'Vadgam',
    title: 'Banaskantha — Vadgam Krishi Meet',
    image: '/images/activity/vadgam.jpg',
    focus: 'Cumin & potato root-zone protection seminar',
  },
  {
    id: 'rasnal',
    district: 'Amreli',
    village: 'Rasnal (Dhasa)',
    title: 'Amreli — Rasnal Dhasa Meet',
    image: '/images/activity/rasnal.jpg',
    focus: 'Pollinator-safe cotton & coriander cultivation',
  },
  {
    id: 'moanvel',
    district: 'Amreli',
    village: 'Moanvel',
    title: 'Amreli — Moanvel Village Sabha',
    image: '/images/activity/moanvel.jpg',
    focus: 'Bhoomicare drenching & drip fertigation schedule',
  },
  {
    id: 'kalyapar',
    district: 'Amreli',
    village: 'Kalyapar',
    title: 'Amreli — Kalyapar Growers Meet',
    image: '/images/activity/kalyapar.jpg',
    focus: 'Groundnut pegging & pod weight enhancement',
  },
  {
    id: 'khodi',
    district: 'Amreli',
    village: 'Khodi',
    title: 'Amreli — Khodi Field Discussion',
    image: '/images/activity/khodi.jpg',
    focus: 'Early prevention of thrips & leaf curl in chilly',
  },
  {
    id: 'masiyada',
    district: 'Amreli',
    village: 'Masiyada',
    title: 'Amreli — Masiyada Farmer Circle',
    image: '/images/activity/masiyada.jpg',
    focus: 'Earthworm revival & organic carbon building',
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'soil-testing',
    title: 'Scientific Soil Testing & Yearly Health Cards',
    badge: 'Step A • Action Formula',
    tagline: 'Know your soil before every sowing season',
    image: '/images/services/soil-testing.jpg',
    summary:
      'Knowing your soil characteristics is the foundation of profitable farming. We provide economical, accurate soil testing with clear Do’s & Don’ts guidance and maintain a permanent year-by-year report to track your farm’s recovery.',
    highlights: [
      'Economical soil parameter analysis (pH, nutrients & fertility status)',
      'Actionable crop & organic input prescription tailored to your plot',
      'Permanent year-over-year soil health report tracking',
    ],
    ctaLabel: 'Book a Soil Test',
  },
  {
    id: 'organic-seeds',
    title: 'Quality Seed Selection Program',
    badge: 'Foundation Input',
    tagline: 'High-germination genetics paired with natural seed care',
    image: '/images/services/organic-seeds.jpg',
    summary:
      'Seeds are the most efficient way to carry forward yield potential and resilience. Riddhi Soilcare supports cultivators with trusted seed selection and organic seed-coating practices for vigorous early crop establishment.',
    highlights: [
      'Stronger germination vigor across grains, oilseeds & vegetables',
      'Seamless pairing with Beejcare natural seed protector',
      'Expanding certified seed varieties (New Catalog Coming Soon)',
    ],
    ctaLabel: 'Inquire on Seeds',
  },
  {
    id: 'agri-equipment',
    title: 'Cost-Effective Agriculture Equipment',
    badge: 'Field Mechanization',
    tagline: 'Practical implements to reduce labour & field time',
    image: '/images/services/agri-equipment.jpg',
    summary:
      'Modern farming demands smart implements that cut manual labour without straining farm budgets. We develop and source creative, low-cost agricultural equipment for planting, weeding, spraying, and soil preparation.',
    highlights: [
      'Labour-saving tools for soil prep, weeding & crop care',
      'Economical pricing built specifically for Indian smallholders',
      'Practical field durability backed by farmer feedback',
    ],
    ctaLabel: 'Request Equipment Catalog',
  },
];

