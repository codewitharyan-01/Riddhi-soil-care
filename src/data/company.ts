export const COMPANY_INFO = {
  name: 'Riddhi Soilcare',
  tagline: 'Improve The Way of Farming',
  established: 2019,
  region: 'Gujarat, India',
  phone: '+91 72010 99111',
  phoneHref: 'tel:+917201099111',
  whatsappHref: 'https://wa.me/917201099111?text=Hello%20Riddhi%20Soilcare%2C%20I%20would%20like%20to%20know%20more%20about%20your%20organic%20farming%20inputs.',
  emails: ['Info@riddhisoilcare.com', 'customercare@riddhisoilcare.com'],
  aboutSummary:
    'Riddhi Soilcare is a Gujarat, India based organization established in 2019, manufacturing and supplying certified organic agriculture inputs across India—empowering farmers to cultivate chemical-free crops while restoring living soil health.',
  mission:
    'We are dedicated to "Improve The Way of Farming" to produce chemical-free organic foods for humanity and to develop a sustainable farming model for every sustenance.',
  vision:
    'Consistently produce the most effective, superior quality & environment-friendly organic fertilizers and perpetually create awareness about Organic Agriculture Inputs, Soil Improvement, and Natural Farming.',
  whatWeDo: [
    'Educate and motivate farmers to develop sustainable farming models through natural (organic) farming.',
    'Inspire farmers to produce chemical-free healthy foods using certified Organic Agriculture Inputs.',
    'Improve human health through residue-free organic food production.',
    'Increase profitability and sustainability of farmers with higher qualitative and quantitative production.',
    'Restore the environment, agriculture soil health, and beneficial biodiversity through natural farming.',
  ],
  strengths: [
    'Deep farmer trust & field-proven faith across Gujarat',
    'Experienced agronomy & research-focused professional team',
    'Optimum product quality at honest, farmer-friendly prices',
    'Timely pan-India shipment & flexible payment solutions',
    'Durable, clear & attractive packaging tailored to market needs',
  ],
  values: [
    'Commitments',
    'Ethical Business Practices',
    'Customer Satisfaction',
    'Innovation',
    'Quality',
  ],
  actionFormula: [
    {
      step: 'A',
      title: 'Know the Soil',
      subtitle: 'Scientific Soil Testing',
      description:
        'Economical soil testing with actionable Do’s & Don’ts and year-by-year permanent soil health tracking reports—so farmers never guess what their land needs.',
      metric: 'pH, Organic Carbon & NPK',
    },
    {
      step: 'B',
      title: 'Improve the Soil',
      subtitle: 'Organic Agriculture Inputs',
      description:
        'Ten NPOP-approved, 100% residue-free herbal & microbial formulations that revive earthworms, build humus, and protect crops from pests, fungi, and viruses.',
      metric: '100% Residue-Free',
    },
    {
      step: 'C',
      title: 'Develop the Farmers',
      subtitle: 'Natural Farming Education',
      description:
        'Hands-on village sabhas, crop field demonstrations, and direct agronomy mentoring across Gujarat to make chemical-free farming profitable and repeatable.',
      metric: '18+ Talukas Reached',
    },
  ],
  brochures: {
    english: 'https://riddhisoilcare.com/wp-content/uploads/2021/03/RiddhiSoilCare-Product-Brochure-2021-Web-1.pdf',
    gujarati: 'https://riddhisoilcare.com/wp-content/uploads/2023/04/Riddhi-Soilcare-Brochure-Gujarati-2023.pdf',
    corporate: 'https://riddhisoilcare.com/wp-content/uploads/2021/08/RIDDHi-Soil-Care.pdf',
  },
  socials: {
    instagram: 'https://www.instagram.com/riddhisoilcare/',
    facebook: 'https://www.facebook.com/Riddhi-Soilcare-102450418498001/',
    youtube: 'https://www.youtube.com/channel/UCiDPycDBLR5JjzpaxLLe_CQ',
  },
  locations: [
    {
      id: 'aslali',
      badge: 'Corporate Office',
      title: 'Aslali Office, Ahmedabad',
      address: '5, Saibaba Estate, Near Forest Division, Aslali Bypass Road, Aslali, Ahmedabad - 382427, Gujarat.',
      mapLink: 'https://goo.gl/maps/kR5DRUwPz9g8VHBK8',
      embedSrc:
        'https://maps.google.com/maps?q=RIDDHI%20SOILCARE%20%7C%20Organic%20Fertilizer%20Manufacturer%20%7C%20Organic%20Pesticides%20Manufacturer%20%7C%20Organic%20Farming%20Education%20%7C%20Organic%20Agriculture%20Inputs&t=m&z=12&output=embed&iwloc=near',
    },
    {
      id: 'ctm',
      badge: 'Branch Office',
      title: 'CTM Ramol Office, Ahmedabad',
      address: '49, Rameshwar Estate, B/h Mahadev Estate, Nr. Ramol Police Station, CTM - Ramol Road, CTM, Ahmedabad - 382449, Gujarat, India.',
      mapLink: 'https://goo.gl/maps/My7xSWNc6hSyg8b78',
      embedSrc:
        'https://maps.google.com/maps?q=CTM%20Ramol%20Road%20Ahmedabad%20382449&t=m&z=13&output=embed&iwloc=near',
    },
    {
      id: 'plant',
      badge: 'Manufacturing Plant',
      title: 'Vidaj Production Unit, Kadi',
      address: 'At Vidaj, Kadi - Kalyanpura Road, Tal: Kadi, Dist: Mehsana, Gujarat - 382715.',
      mapLink: 'https://goo.gl/maps/iAU61kcVWtV7bnGf6',
      embedSrc:
        'https://maps.google.com/maps?q=23.2568719%2C72.300587&t=m&z=12&output=embed&iwloc=near',
    },
  ],
};

export interface CertificateItem {
  id: string;
  title: string;
  authority: string;
  certNumber?: string;
  description: string;
  image: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'apeda-npop',
    title: 'APEDA / NPOP Organic Input Approval',
    authority: 'M/s. Greencert Biosolution Pvt. Ltd. (NPOP/NAB/0033)',
    certNumber: 'Cert. No.: NPOP/IM/281220971',
    description:
      'APEDA-accredited certification body recognizing Riddhi Soilcare as an Approved Organic Agriculture Inputs Manufacturer compliant with National Programme for Organic Production (NPOP) standards.',
    image: '/images/certs/apeda-greencert.jpg',
  },
  {
    id: 'iso-9001',
    title: 'ISO 9001:2015 Quality Management',
    authority: 'International Quality Management System',
    description:
      'Certified Quality Management System ensuring batch-to-batch formulation consistency, rigorous raw herbal sourcing, and dependable product reliability for Indian farmers.',
    image: '/images/certs/iso-9001.jpg',
  },
  {
    id: 'otabu-organic',
    title: '100% Organic Inputs Certification',
    authority: 'Otabu Certification Body',
    description:
      'Independent certification verifying that Riddhi Soilcare manufactures 100% Organic Products and Agriculture Inputs free from synthetic chemical residues.',
    image: '/images/certs/otabu-organic.jpg',
  },
];

