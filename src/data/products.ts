export type ProductCategory =
  | 'soil-seed'
  | 'growth-yield'
  | 'pest-larva'
  | 'fungus-virus';

export type CropStage =
  | 'Seed Prep'
  | 'Soil & Root'
  | 'Vegetative'
  | 'Flowering & Fruiting'
  | 'Crop Shield';

export interface DosageMethod {
  id: string;
  label: string;
  unitLabel: string;
  ratePerAcreMl?: number;
  ratePerVighaMl?: number;
  ratePerAcreKg?: number;
  ratePerPumpMl?: number; // per 15L foliar pump
  ratePerLitreMl?: number;
  instruction: string;
}

export interface Product {
  id: string;
  name: string;
  gujaratiName: string;
  subtitle: string;
  tagline: string;
  category: ProductCategory;
  stage: CropStage;
  image: string;
  accentColor: string;
  shortDesc: string;
  description: string[];
  recommendations: string;
  crops: string[];
  problemsSolved: string[];
  advantages: string[];
  dosageSummary: string;
  dosageMethods: DosageMethod[];
  notes: string[];
}

export const PRODUCT_CATEGORIES: { id: 'all' | ProductCategory; label: string; count?: number }[] = [
  { id: 'all', label: 'All 10 Formulations' },
  { id: 'soil-seed', label: 'Soil & Seed Care' },
  { id: 'growth-yield', label: 'Growth & Yield' },
  { id: 'pest-larva', label: 'Pest & Larva Shield' },
  { id: 'fungus-virus', label: 'Fungus & Virus Guard' },
];

export const CROP_PROBLEMS = [
  { id: 'hard-soil', label: 'Hard & Lifeless Soil', productIds: ['bhoomicare', 'bhoomishakti'] },
  { id: 'low-germination', label: 'Poor Seed Germination', productIds: ['beejcare'] },
  { id: 'yellow-virus', label: 'Leaf Curl & Mosaic Virus', productIds: ['viruscare'] },
  { id: 'sucking-pests', label: 'Thrips, Mites & Whiteflies', productIds: ['thripcare', 'dhanycare'] },
  { id: 'bollworm', label: 'Pink Bollworm & Caterpillars', productIds: ['larvacare', 'dhanycare'] },
  { id: 'root-fungus', label: 'Root Rot, Fungus & Termites', productIds: ['fungicare'] },
  { id: 'flower-drop', label: 'Flower Drop & Low Yield', productIds: ['akhoot', 'vruddhicare'] },
];

export const PRODUCTS: Product[] = [
  {
    id: 'bhoomicare',
    name: 'Bhoomicare',
    gujaratiName: 'ભૂમિકેર',
    subtitle: 'Research-Based Soil Rejuvenator',
    tagline: 'Healthy Soil = Healthy Food = Healthy People',
    category: 'soil-seed',
    stage: 'Soil & Root',
    image: '/images/products/bhoomicare.png',
    accentColor: '#3B6E38',
    shortDesc:
      'Water-soluble organic liquid soil rejuvenator that multiplies beneficial microbes & earthworms while decomposing soil toxins.',
    description: [
      'Bhoomicare is an excellent research-based Soil Rejuvenator that dissolves quickly in water. When applied to soil, it significantly multiplies beneficial microorganisms and earthworms, making the soil fluffy, aerated, and fertile to accelerate humus formation.',
      'Naturally abundant with organic elements and beneficial microbial flora, Bhoomicare improves digestion and uptake of immobilized macro and micro nutrients to fulfill complete crop nutrition.',
    ],
    recommendations:
      'Recommended for Grains, Pulses, Oilseeds, Vegetables, Flowers, Fruits, Nursery and Horticultural crops across all soil types.',
    crops: ['Paddy', 'Cotton', 'Groundnut', 'Vegetables', 'Horticulture', 'All Soils'],
    problemsSolved: ['Compacted Soil', 'Low Microbial Life', 'Soil Toxins', 'pH Imbalance'],
    advantages: [
      'Revitalizes soil by improving pH, physical, chemical, and biological properties.',
      'Brings soil back to life by boosting fertility, earthworms, and humus.',
      'Decomposes residual toxins present in soil and eliminates their harmful effects.',
      'Increases efficiency of other organic fertilizers and protects germination & root growth.',
      'Shields vertical crops from environmental stress and climate fluctuations.',
      'Delivers superior crop quality and higher yields at lower input cost.',
    ],
    dosageSummary: '500 ml / Vigha (Irrigation) • 2–4 ml / Litre (Drenching & Spray)',
    dosageMethods: [
      {
        id: 'irrigation',
        label: 'Drip, Sprinkler & Flood Irrigation',
        unitLabel: 'Farm Area',
        ratePerVighaMl: 500,
        ratePerAcreMl: 850,
        instruction: '500 ml per Vigha (approx. 850 ml–1 L per Acre) delivered through irrigation water.',
      },
      {
        id: 'foliar',
        label: 'Foliar Spray / Root Drenching',
        unitLabel: '15L Spray Pumps',
        ratePerLitreMl: 3,
        ratePerPumpMl: 45,
        instruction: 'Mix 2–4 ml per Litre of water (approx. 45 ml per 15 L pump) for drenching or foliar spray.',
      },
    ],
    notes: [
      'Shake the bottle well before use and mix thoroughly with water.',
      'Store in a cool, dry place away from children and direct sunlight.',
      'Apply during early morning or late evening for best results.',
    ],
  },
  {
    id: 'beejcare',
    name: 'Beejcare',
    gujaratiName: 'બીજકેર',
    subtitle: 'Natural Seed & Root Protector',
    tagline: 'Healthy Seeds Lead to Higher Yields',
    category: 'soil-seed',
    stage: 'Seed Prep',
    image: '/images/products/beejcare.png',
    accentColor: '#7A542E',
    shortDesc:
      'Protective organic seed & tissue-root coating that boosts germination ratio and builds early immunity against soil-borne diseases.',
    description: [
      'Beejcare is a Natural Seed Protector designed to elevate the immune power of seeds and emerging seedlings. Its bioactive coating guards seeds against seed-borne and soil-borne bacteria, insects, fungi, and viruses right after sowing.',
      'It significantly accelerates germination speed, uniformity, and white root (tantu-mool) development while reducing seed wastage.',
    ],
    recommendations:
      'Recommended for Grains, Beans, Oilseeds (Groundnut), Paddy, Vegetables, Fruits, Flowers, Horticultural crops, and Dharu (tissue/nursery) roots.',
    crops: ['Paddy', 'Groundnut', 'Cotton', 'Wheat', 'Nursery & Dharu', 'Pulses'],
    problemsSolved: ['Slow Germination', 'Seed Rot', 'Weak Root System', 'Early Soil Fungi'],
    advantages: [
      'Enhances seed vitality so farmers achieve stronger stands with optimal seed rates.',
      'Protects seeds and Dharu (tissue) roots from bacteria, insects, fungi, and viruses post-sowing.',
      'Develops thicker, deeper fibrous roots that soak up more nutrients and moisture.',
      'Improves crop survival across germination, flowering, fruiting, and vegetative stages.',
      'Increases branches, flowers, and final yield while keeping input investments low.',
    ],
    dosageSummary: 'Seed Coating (rest 2 hrs) • Dharu Root Dip: 100 ml / Litre water',
    dosageMethods: [
      {
        id: 'coating',
        label: 'Direct Seed Coating (Pat)',
        unitLabel: 'Seed Weight (kg)',
        ratePerLitreMl: 15,
        instruction: 'Coat seeds evenly in a clean vessel with Beejcare, shade-dry for 2 hours in a cool dry place, then sow.',
      },
      {
        id: 'dharu',
        label: 'Dharu / Tissue Root Dipping',
        unitLabel: 'Water Volume (Litres)',
        ratePerLitreMl: 100,
        instruction: 'Mix 100 ml Beejcare per 1 Litre water and soak nursery/tissue roots for 15–20 minutes before transplanting.',
      },
    ],
    notes: [
      'Shake well before opening and coat gently so seed skins remain intact.',
      'Dry treated seeds in shade—never in harsh midday sun.',
      'Store bottle in a cool, dry place away from direct sunlight.',
    ],
  },
  {
    id: 'bhoomishakti',
    name: 'Bhoomishakti',
    gujaratiName: 'ભૂમિશક્તિ',
    subtitle: 'Bio-Coated Bentonite Clay Granules',
    tagline: 'Naturally Improve Soil Fertility',
    category: 'soil-seed',
    stage: 'Soil & Root',
    image: '/images/products/bhoomishakti.png',
    accentColor: '#5B4636',
    shortDesc:
      'Macro & micro mineral-rich bentonite clay granules coated with Bhoomicare to elevate organic carbon, humus, and moisture retention.',
    description: [
      'Bhoomishakti combines naturally abundant macro and micro mineral elements of Bentonite clay with a bioactive Bhoomicare coating.',
      'Applied directly to soil, it increases organic carbon and humus levels, stabilizes soil nutrients, improves water-holding capacity, and steadily cuts chemical fertilizer dependency.',
    ],
    recommendations:
      'Recommended for Paddy, Grains, Pulses, Oilseeds, Cumin (Jeera), Vegetables, Flowers, Fruits, Nursery, and Horticultural crops across all soil types.',
    crops: ['Cumin', 'Paddy', 'Cotton', 'Groundnut', 'Vegetables', 'Orchards'],
    problemsSolved: ['Low Organic Carbon', 'Nutrient Leaching', 'Dry Sandy Soil', 'Chemical Dependency'],
    advantages: [
      'Enhances soil fertility, humus, and organic carbon reserves naturally.',
      'Improves water retention and nutrient-holding capacity in root zones.',
      'Decomposes harmful soil toxins and restores balanced soil pH.',
      'Boosts beneficial soil microbial populations and overall soil structure.',
      'Helps reduce synthetic fertilizer expenses while increasing farmer net profit.',
    ],
    dosageSummary: '50 kg / Acre Soil Basal or Top Dressing',
    dosageMethods: [
      {
        id: 'basal',
        label: 'Soil Broadcasting / Basal Application',
        unitLabel: 'Farm Area',
        ratePerAcreKg: 50,
        instruction: 'Apply 50 kg Bhoomishakti granules per Acre uniformly during land preparation or alongside sowing.',
      },
    ],
    notes: [
      'Do not mix directly with synthetic chemical pesticides or herbicides.',
      'Apply in early morning or late evening for optimal soil microbial activity.',
      'Store bags in a cool, moisture-free area.',
    ],
  },
  {
    id: 'vruddhicare',
    name: 'Vruddhicare',
    gujaratiName: 'વૃદ્ધિકેર',
    subtitle: 'Complete Amino & Micronutrient Liquid',
    tagline: 'Naturally Improve Your Crop Yield',
    category: 'growth-yield',
    stage: 'Vegetative',
    image: '/images/products/vruddhicare.png',
    accentColor: '#2F6F4E',
    shortDesc:
      'Natural amino acids, proteins, macro & micronutrients for rapid vegetative vigor, lush green foliage, and superior fruit setting.',
    description: [
      'Vruddhicare is a liquid natural fertilizer packed with Natural Amino Acids, Proteins, and essential Macro and Micronutrient components vital for rapid, balanced crop development.',
      'It accelerates nutrient and water transport inside the plant, strengthens immunity, and enhances flowering, fruit setting, taste, color, and uniform size.',
    ],
    recommendations:
      'Useful for Grains, Pulses, Vegetables, Oilseeds (Groundnut), Cotton, Coriander, Flowers, Fruits, Horticulture, and Greenhouse crops.',
    crops: ['Groundnut', 'Cotton', 'Brinjal', 'Coriander', 'Wheat', 'Greenhouse Crops'],
    problemsSolved: ['Stunted Growth', 'Nutrient Deficiency', 'Weak Flowering', 'Dull Crop Color'],
    advantages: [
      'Drives vigorous vegetative growth and healthy deep-green leaf canopy.',
      'Speeds up soil nutrient absorption and internal plant translocation.',
      'Improves fruit taste, color, shape, and marketable harvest quality.',
      'Supports 100+ healthy bolls/fruits retention with reduced flower drop.',
      'Attracts natural pollinators and raises crop resistance against diseases.',
    ],
    dosageSummary: '2–3 ml / Litre (Spray) • 500 ml / Acre (Irrigation)',
    dosageMethods: [
      {
        id: 'foliar',
        label: 'Foliar Spray Pump',
        unitLabel: '15L Spray Pumps',
        ratePerLitreMl: 2.5,
        ratePerPumpMl: 37.5,
        instruction: 'Mix 2–3 ml per Litre of water (30–45 ml per 15 L pump). Repeat every 15–20 days during flowering & fruit setting.',
      },
      {
        id: 'irrigation',
        label: 'Drip, Sprinkler & Flood Irrigation',
        unitLabel: 'Farm Area',
        ratePerAcreMl: 500,
        ratePerVighaMl: 300,
        instruction: 'Apply 500 ml per Acre through drip, sprinkler, or flood irrigation.',
      },
    ],
    notes: [
      'Shake bottle thoroughly before mixing.',
      'Spray during cool hours (early morning or late evening).',
      'Compatible with most standard agricultural inputs.',
    ],
  },
  {
    id: 'akhoot',
    name: 'Akhoot (Hi-Yield)',
    gujaratiName: 'અખૂટ (Hi-Yield)',
    subtitle: 'Natural Potash & Yield Booster',
    tagline: 'High Crops, Every Drop',
    category: 'growth-yield',
    stage: 'Flowering & Fruiting',
    image: '/images/products/akhoot.png',
    accentColor: '#7E4A88',
    shortDesc:
      'Specialized research formulation with natural proteins, potash & amino precursors for root crops, vegetables, and maximum fruit quality.',
    description: [
      'Akhoot (Hi-Yield) is a specialized research formulation enriched with Natural Proteins, Potash, and Amino Acid Precursors—crafted especially for root/tuber crops, vegetables, and high-value orchards.',
      'It enlarges cell wall permeability for superior nutrient uptake, attracts pollinators, prevents premature flower and fruit drop, and maximizes size, shine, taste, and weight.',
    ],
    recommendations:
      'Specially recommended for Sugarcane, Potato, Groundnut, Turmeric, Ginger, Onion, Garlic, Vegetables, Fruits, and Horticulture crops.',
    crops: ['Potato', 'Groundnut', 'Onion & Garlic', 'Sugarcane', 'Ginger & Turmeric', 'Fruits'],
    problemsSolved: ['Flower & Fruit Drop', 'Small Tuber Size', 'Poor Bulb Weight', 'Pollination Gap'],
    advantages: [
      'Maximizes overall plant growth, tuber/bulb bulking, and final tonnage.',
      'Attracts pollinators to boost natural pollination and fruit set.',
      'Prevents premature dropping of flowers and developing fruits.',
      'Enlarges cell wall permeability to improve water retention and nutrient uptake.',
      'Enhances size, shape, natural color, shine, and taste of produce.',
    ],
    dosageSummary: '2 ml / Litre (Spray) • 500 ml / Acre (Irrigation)',
    dosageMethods: [
      {
        id: 'foliar',
        label: 'Foliar Spray Pump',
        unitLabel: '15L Spray Pumps',
        ratePerLitreMl: 2,
        ratePerPumpMl: 30,
        instruction: 'Mix 2 ml Akhoot per Litre of water (30 ml per 15 L pump). Apply every 15–20 days during flowering & fruiting.',
      },
      {
        id: 'irrigation',
        label: 'Drip, Sprinkler & Flood Irrigation',
        unitLabel: 'Farm Area',
        ratePerAcreMl: 500,
        ratePerVighaMl: 300,
        instruction: 'Apply 500 ml per Acre via drip, sprinkler, or flood irrigation during bulking stages.',
      },
    ],
    notes: [
      'Shake well before every mix.',
      'Use every 15–20 days during flowering, tuber initiation, and fruiting.',
      'Apply early morning or late evening away from harsh midday sun.',
    ],
  },
  {
    id: 'thripcare',
    name: 'Thripcare',
    gujaratiName: 'થ્રિપકેર',
    subtitle: 'Prolong-Release Sucking Pest Guard',
    tagline: 'Healthy Crop, Wealthy Farmers',
    category: 'pest-larva',
    stage: 'Crop Shield',
    image: '/images/products/thripcare.png',
    accentColor: '#B8472A',
    shortDesc:
      'Herbal prolonged-release formulation that prevents & controls Thrips, Mites, Aphids, Jassids, Mealybugs, and Whiteflies.',
    description: [
      'Thripcare is a prolong-release organic formulation derived from concentrated herbal plant extracts. Applied proactively, it prevents and controls destructive sucking pests through natural anti-feedant and repellent action.',
      'Its herbal compounds disrupt the pest procreation cycle and block plant-to-plant transmission of harmful viruses—while remaining friendly to honeybees and pollinators.',
    ],
    recommendations:
      'Recommended for Cotton, Chilly, Pomegranate, Oilseeds, Grains, Vegetables, Fruits, Flowers, Nursery & Horticulture crops.',
    crops: ['Chilly', 'Cotton', 'Pomegranate', 'Tomato', 'Flowers', 'Vegetables'],
    problemsSolved: ['Black Thrips', 'Mites & Aphids', 'Jassids & Whiteflies', 'Mealy Bugs'],
    advantages: [
      'Controls Thrips, Mites, Aphids, Jassids, Beetles, Mealy Bugs, Fruit Flies, White & Green Flies.',
      'Interrupts the sucking pest breeding cycle to stop recurring infestations.',
      'Prevents sucking-pest-borne viral transmission across crops.',
      'Attracts pollinators like honeybees, increasing flowering and greenery.',
      'Micro-penetrative herbal action delivers fast and long-lasting protection.',
    ],
    dosageSummary: '15 ml / 15L Foliar Spray Pump every 15–20 days in advance',
    dosageMethods: [
      {
        id: 'foliar',
        label: 'Foliar Spray Pump (15L)',
        unitLabel: '15L Spray Pumps',
        ratePerPumpMl: 15,
        ratePerLitreMl: 1,
        instruction: 'Mix 15 ml Thripcare per 15 L spray pump (1 ml/L) and spray thoroughly every 15–20 days proactively.',
      },
    ],
    notes: [
      'Proactive application every 15–20 days delivers strongest protection.',
      'Shake bottle well before mixing.',
      'Store in a cool, dry place out of reach of children.',
    ],
  },
  {
    id: 'larvacare',
    name: 'Larvacare',
    gujaratiName: 'લાર્વાકેર',
    subtitle: 'Botanical Caterpillar & Borer Control',
    tagline: 'Keep The Larva Away',
    category: 'pest-larva',
    stage: 'Crop Shield',
    image: '/images/products/larvacare.png',
    accentColor: '#8B3D2B',
    shortDesc:
      'Herbal botanical extraction effective at every larval stage—targeting Bollworm, Armyworm, Cutworm, Stem Borer & Leaf Miners.',
    description: [
      'Larvacare is a botanical herbal plant-extract formulation highly effective across all stages of caterpillars, larvae eggs, and moths through natural anti-feedant and repellent mechanisms.',
      'It activates SACR (Systemic Acquired Crop Resistance) inside plants while remaining completely safe for earthworms, pollinators, beneficial parasites, humans, and soil biology.',
    ],
    recommendations:
      'Recommended for Cotton, Paddy, Vegetables, Oilseeds, Grains, Fruit Crops, Flowers, and Nursery plantations against all larva & borer pests.',
    crops: ['Cotton', 'Paddy', 'Vegetables', 'Pulses', 'Fruit Crops', 'Floriculture'],
    problemsSolved: ['Bollworm', 'Armyworm & Cutworm', 'Stem & Shoot Borer', 'Leaf Miners'],
    advantages: [
      'Targets Bollworm, Armyworm, Cutworm, Hornworm, Stem Borer, Shoot Borer, and Leaf Miners.',
      'Interrupts larval growth at every stage via nervous, reproductive & digestive disruption.',
      'Activates Systemic Acquired Crop Resistance (SACR) to boost natural plant immunity.',
      'Reaches every plant tissue quickly for fast, dependable crop protection.',
      '100% safe for humans, earthworms, honeybees, soil microbes, and the environment.',
    ],
    dosageSummary: '1.5 ml / Litre (22.5 ml per 15L Pump) every 15–20 days',
    dosageMethods: [
      {
        id: 'foliar',
        label: 'Foliar Spray Pump',
        unitLabel: '15L Spray Pumps',
        ratePerLitreMl: 1.5,
        ratePerPumpMl: 22.5,
        instruction: 'Mix 1.5 ml Larvacare per Litre of water (approx. 22.5 ml per 15 L pump). Spray proactively every 15–20 days.',
      },
    ],
    notes: [
      'Shake well before mixing with water.',
      'Best applied early morning or late evening.',
      'Safe around pollinators and beneficial field insects.',
    ],
  },
  {
    id: 'dhanycare',
    name: 'Dhanycare',
    gujaratiName: 'ધાન્યકેર',
    subtitle: 'Zero-Residue Broad Pest Protector',
    tagline: 'Insect Free Farm Away the Field',
    category: 'pest-larva',
    stage: 'Crop Shield',
    image: '/images/products/dhanycare.png',
    accentColor: '#A65D24',
    shortDesc:
      'Zero-residue herbal barrier protecting cotton, paddy & vegetables from Pink Bollworm (Gulabi Iyal), aphids, larvae & surface pathogens.',
    description: [
      'Dhanycare is a 100% residue-free herbal plant-extract formulation engineered for broad-spectrum protection against sucking pests, caterpillars, and larval eggs.',
      'Used along crop boundaries and foliage, it forms a botanical protective shield that strengthens crop immunity even under heat or climate stress—widely trusted by Gujarat cotton farmers against Pink Bollworm (Gulabi Iyal) and Molo/Masi.',
    ],
    recommendations:
      'Recommended for Cotton, Paddy, Grains, Beans, Oilseeds, Vegetables, Flowers, Fruits, and Horticultural crops.',
    crops: ['Cotton', 'Paddy', 'Chilly', 'Beans & Pulses', 'Vegetables', 'Oilseeds'],
    problemsSolved: ['Pink Bollworm (Gulabi Iyal)', 'Aphids (Molo-Masi)', 'Sucking Pests', 'Climate Stress'],
    advantages: [
      'Prevents, controls, and eliminates larvae, insects, and sucking pests without recurrence.',
      'Forms a protective shield on plant surfaces blocking fungal and bacterial entry.',
      'Prevents proliferation of pest eggs and saliva while preserving pollinator safety.',
      'Remains effective even under climate change and environmental stress.',
      '100% residue-free—completely safe for farmers during spraying and consumers at harvest.',
    ],
    dosageSummary: '50 ml / Spray Pump (Crop & Field Boundaries) every 10–15 days',
    dosageMethods: [
      {
        id: 'foliar',
        label: 'Foliar & Boundary Spray (15L Pump)',
        unitLabel: '15L Spray Pumps',
        ratePerPumpMl: 50,
        ratePerLitreMl: 3.33,
        instruction: 'Mix 50 ml Dhanycare per spray pump with water and spray crops as well as surrounding field boundaries every 10–15 days.',
      },
    ],
    notes: [
      'Spray along surrounding field borders as well as crop rows for boundary defense.',
      'Apply early morning or late evening strictly as guided.',
      'Shake bottle well before each dilution.',
    ],
  },
  {
    id: 'viruscare',
    name: 'Viruscare',
    gujaratiName: 'વાયરસકેર',
    subtitle: 'Zero-Residue Viral Immunity Shield',
    tagline: 'Naturally Improve the Plant Immunity',
    category: 'fungus-virus',
    stage: 'Crop Shield',
    image: '/images/products/viruscare.png',
    accentColor: '#3C7A47',
    shortDesc:
      'Specialized zero-residue herbal extraction that prevents and controls Leaf Curl & Yellow Mosaic Virus while strengthening plant immunity.',
    description: [
      'Viruscare is a specialized zero-residue natural formulation crafted from targeted herbal plant extractions. Applied in advance, it strongly controls and prevents devastating plant viruses such as Leaf Curl (Kokadva) and Yellow Mosaic Virus.',
      'It fortifies internal plant immunity and prevents immune system breakdown so crops stay green, vigorous, and productive.',
    ],
    recommendations:
      'Recommended for Chilly, Tomato, Potato, Papaya, Brinjal, Tobacco, Oilseeds, Fruits, Flowers, and Nursery plantations.',
    crops: ['Chilly', 'Tomato', 'Papaya', 'Tobacco', 'Brinjal', 'Potato'],
    problemsSolved: ['Leaf Curl Virus', 'Yellow Mosaic Virus', 'Immune Breakdown', 'Stunted Shoots'],
    advantages: [
      'Highly effective for preventing and controlling Leaf Curl and Yellow Mosaic Virus.',
      'Boosts internal plant immunity and prevents systemic immune collapse.',
      'Restores lush green leaf health, supporting continuous flowering and fruiting.',
      'Zero-residue botanical profile protects crop marketability and export value.',
      'Significantly improves produce quality and farmer earnings.',
    ],
    dosageSummary: '2 ml / Litre (30 ml per 15L Pump) every 15–20 days in advance',
    dosageMethods: [
      {
        id: 'foliar',
        label: 'Foliar Spray Pump',
        unitLabel: '15L Spray Pumps',
        ratePerLitreMl: 2,
        ratePerPumpMl: 30,
        instruction: 'Mix 2 ml Viruscare per Litre of water (30 ml per 15 L pump) and spray every 15–20 days proactively.',
      },
    ],
    notes: [
      'Apply proactively before viral vectors spread across the plot.',
      'Shake well before mixing with water.',
      'Keep away from children and direct sunlight.',
    ],
  },
  {
    id: 'fungicare',
    name: 'Fungicare',
    gujaratiName: 'ફંગીકેર',
    subtitle: 'Herbal Fungicide & Soil Grub Shield',
    tagline: 'Less Disease Leads More Production',
    category: 'fungus-virus',
    stage: 'Crop Shield',
    image: '/images/products/fungicare.png',
    accentColor: '#6C3358',
    shortDesc:
      '100% residue-free herbal fungicide controlling Mildew, Blight, Root Rot, Stem Dieback plus Soil White Grubs (Safed Munda) & Termites.',
    description: [
      'Fungicare is a 100% residue-free herbal plant-extract formulation that prevents, controls, and eliminates harmful plant fungi as well as destructive soil White Grubs (Safed Munda) and Termites (Udhay).',
      'Safe for earthworms, pollinators, and beneficial soil flora, Fungicare forms an invisible herbal shield on crop surfaces to block fungal penetration.',
    ],
    recommendations:
      'Recommended for Chilly, Cotton, Paddy, Oilseeds, Grains, Pulses, Vegetables, Flowers, Fruits, and Horticulture crops.',
    crops: ['Chilly', 'Cotton', 'Paddy', 'Groundnut', 'Vegetables', 'Orchards'],
    problemsSolved: ['Powdery & Downy Mildew', 'Root Rot & Blight', 'White Grub (Safed Munda)', 'Termites (Udhay)'],
    advantages: [
      'Controls Leaf Spot, Powdery & Downy Mildew, Anthracnose, Root Rot, Blast, Early & Late Blight, and Damping Off.',
      'Protects Chilly crops effectively against Stem Dieback and bacterial disease.',
      'Also eliminates Soil White Grubs (Safed Munda) and Termites (Udhay) in root zones.',
      'Forms a protective herbal barrier on foliage to halt spore penetration.',
      '100% residue-free and completely safe for earthworms and pollinators.',
    ],
    dosageSummary: '2 ml / Litre (Spray) • 350 ml / Acre (Drip & Drenching)',
    dosageMethods: [
      {
        id: 'foliar',
        label: 'Foliar Spray Pump',
        unitLabel: '15L Spray Pumps',
        ratePerLitreMl: 2,
        ratePerPumpMl: 30,
        instruction: 'Mix 2 ml Fungicare per Litre of water (30 ml per 15 L pump) and spray every 10–15 days proactively.',
      },
      {
        id: 'irrigation',
        label: 'Drip, Sprinkler & Flood Irrigation',
        unitLabel: 'Farm Area',
        ratePerAcreMl: 350,
        ratePerVighaMl: 210,
        instruction: 'Apply 350 ml per Acre through drip, sprinkler, or flood irrigation to control root rot, termites, and white grubs.',
      },
    ],
    notes: [
      'Shake bottle well before each dilution.',
      'Use every 10–15 days proactively during humid/monsoon spells.',
      'Store in a cool, dry place away from direct sunlight.',
    ],
  },
];

