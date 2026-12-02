export interface FarmerTestimonial {
  id: string;
  farmerName: string;
  gujaratiName: string;
  location: string;
  gujaratiLocation: string;
  crop: string;
  productUsed: string;
  highlight: string;
  gujaratiQuote: string;
  englishQuote: string;
  image?: string;
}

export interface VideoStory {
  id: string;
  youtubeId: string;
  title: string;
  cropTag: string;
  productTag: string;
}

export const FARMER_TESTIMONIALS: FarmerTestimonial[] = [
  {
    id: 'savghanbhai-patel',
    farmerName: 'Savghanbhai Patel',
    gujaratiName: 'સવઘણભાઈ પટેલ',
    location: 'Kavla, Bavla, Ahmedabad',
    gujaratiLocation: 'કવલા, બાવલા, અમદાવાદ',
    crop: 'Paddy (1 Acre)',
    productUsed: 'Bhoomicare',
    highlight: 'Earthworms returned after years',
    image: '/images/farmers/rameshbhai.jpg',
    gujaratiQuote:
      'મેં મારા એક એકરના ડાંગરના પાકમાં રિદ્ધિ સોઇલકેર કંપનીના ભૂમિકેર ખાતર મૂળમાં આપેલું જેનાથી જમીનની ફળદ્રુપતામાં વધારો થયો. વર્ષો પછી અમારા ખેતરમાં આ પ્રાકૃતિક ખાતરને લીધે અળસિયા દેખાયા જે જમીનની ફળદ્રુપતા માટે ખુબ જરૂરી છે. આ ખાતરથી મૂળમાં લાગતી લાલ અળસી અને ફૂગથી પણ રક્ષણ મળ્યું.',
    englishQuote:
      'I applied Riddhi Soilcare’s Bhoomicare at the root zone in my 1-acre paddy crop. Soil fertility improved visibly—and after years, earthworms returned to our field! It also protected the roots from red worm and fungal attack. I urge every farmer to adopt organic inputs to make their land fertile again.',
  },
  {
    id: 'parbatji-solanki',
    farmerName: 'Parbatji Kalaji Solanki',
    gujaratiName: 'પરબતજી કાળજી સોલંકી',
    location: 'Otajina Chhapra, Dabhoda, Gandhinagar',
    gujaratiLocation: 'ઓતાજીના છાપરા, ડભોડા, ગાંધીનગર',
    crop: 'Cotton (1.5 Acre)',
    productUsed: 'Vruddhicare & Dhanycare',
    highlight: '100+ bolls per plant, zero pink bollworm',
    gujaratiQuote:
      'મેં મારા દોઢ એકરના ખેતરમાં કપાસના પાકમાં રિદ્ધિ સોઇલકેર કંપનીના વૃદ્ધિકેર ખાતરનો છંટકાવ કર્યો હતો. તેનાથી છોડનો ખુબ વિકાસ થયેલ છે. એક જ છોડ પર ૧૦૦થી વધુ જીંડવા બેઠા છે. ફૂલ, ભમરી કે જીંડવા ખરતા પણ નથી. અને ધાન્યકેરના ઉપયોગથી મોલો, મસી કે ગુલાબી ઈયળનો જરા પણ ઉપદ્રવ નથી.',
    englishQuote:
      'Spraying Vruddhicare across my 1.5-acre cotton field gave extraordinary plant vigor—over 100 bolls set on a single plant with zero flower or square drop. Using Dhanycare kept aphids, jassids, and pink bollworm completely away.',
  },
  {
    id: 'shantibhai-gajera',
    farmerName: 'Shantibhai Gajera',
    gujaratiName: 'શાંતિભાઈ ગજેરા',
    location: 'Nana Samadhiyala, Gir Gadhada, Gir Somnath',
    gujaratiLocation: 'નાના સમઢીયાળા, ગીર ગઢડા, ગીર સોમનાથ',
    crop: 'Groundnut',
    productUsed: 'Vruddhicare',
    highlight: 'Stronger canopy & sweeter pods',
    gujaratiQuote:
      'મેં મારા ખેતરમાં મગફળીના પાકમાં રિદ્ધિ સોઇલકેર કંપનીના વૃદ્ધિકેર ખાતરનો છંટકાવ કર્યો હતો. તેનાથી મારા મગફળીના છોડ ખુબ જ તાકાતવાળા થયા છે. મગફળી ખુબ સ્વાદવાળી પાકી છે. મગફળીના છોડની ઉંચાઈ પણ ખુબ વધુ છે અને વિકાસ ખુબ જ સારો થયો છે.',
    englishQuote:
      'After spraying Vruddhicare on my groundnut crop, the plants grew remarkably strong and tall with lush development—and the harvested groundnuts had noticeably richer taste and quality.',
  },
  {
    id: 'bijalbhai-solanki',
    farmerName: 'Bijalbhai Solanki',
    gujaratiName: 'બીજલભાઈ સોલંકી',
    location: 'Fatsar, Una, Gir Somnath',
    gujaratiLocation: 'ફાટસર, ઉના, ગીર સોમનાથ',
    crop: 'Brinjal (2 Vigha)',
    productUsed: 'Vruddhicare',
    highlight: 'Natural aroma kept pests away',
    image: '/images/farmers/bijalbhai.jpg',
    gujaratiQuote:
      'મારા બે વીઘામાં રીંગણ પાકમાં રિદ્ધિ સોઇલકેર કંપનીના વૃદ્ધિકેર ખાતરનો છંટકાવ કર્યો હતો. તેનાથી રીંગણનો વિકાસ ખુબ સરસ થયો અને ઉત્પાદન ખુબ વધ્યું છે. આ ઓર્ગેનિક ખાતરની કુદરતી સુગંધથી પાકને નુકશાન કરતા જીવ જંતુઓ કે કીટકો આવતા જ નથી જેથી ઉત્પાદનમાં વધારો થયો છે.',
    englishQuote:
      'I sprayed Vruddhicare in my 2-vigha brinjal plot. Fruit growth was vigorous and yield rose substantially—even the natural herbal aroma helped deter harmful crop insects cleanly.',
  },
  {
    id: 'vitthalbhai-suvagiya',
    farmerName: 'Vitthalbhai Suvagiya',
    gujaratiName: 'વિઠ્ઠલભાઈ સુવાગીયા',
    location: 'Limbadiya, Gadhada, Botad',
    gujaratiLocation: 'લીમબડીયા, ગઢડા, બોટાદ',
    crop: 'Coriander (1.5 Vigha)',
    productUsed: 'Vruddhicare',
    highlight: 'Pollinator honeybees returned',
    image: '/images/farmers/vitthalbhai.jpg',
    gujaratiQuote:
      'મેં રિદ્ધિ સોઇલકેર કંપનીના વૃદ્ધિકેર ખાતરનો છંટકાવ મારા દોઢ વીઘાના ખેતરમાં ધાણાના પાકમાં ઉપયોગ કરેલ જેથી પરાગરજ વાહક મધમાખીઓ વધી અને તેનાથી પાકમાં ઉત્પાદન ખુબ સારું મળ્યું. મારી ખેડૂત મિત્રોને સલાહ છે કે રસાયણિક ખાતરોના વિષચક્રમાંથી નીકળવા આ ઓર્ગેનિક ખાતર જરૂરથી અપનાવો.',
    englishQuote:
      'Using Vruddhicare on my 1.5-vigha coriander crop brought back pollinator honeybees in abundance, boosting seed set and total harvest. Farmers must break free from the chemical cycle by adopting organic inputs.',
  },
  {
    id: 'jaydipbhai-prajapati',
    farmerName: 'Jaydipbhai Prajapati',
    gujaratiName: 'જયદીપભાઈ પ્રજાપતિ',
    location: 'Metal, Bavla, Ahmedabad',
    gujaratiLocation: 'મેટાલ, બાવલા, અમદાવાદ',
    crop: 'Paddy (1.5 Acre)',
    productUsed: 'Beejcare',
    highlight: 'Faster germination & dense fibrous roots',
    image: '/images/farmers/jaydipbhai.jpg',
    gujaratiQuote:
      'મેં મારા દોઢ એકરના ખેતરમાં ડાંગરના પાકમાં રિદ્ધિ સોઇલકેર કંપનીના બીજકેર ખાતરથી બિયારણને પટ આપી વાવણી કરેલ જેનાથી બીજની અંકુરણ શક્તિ અને ક્ષમતા વધી અને ઓછા દિવસમાં સારા ઉગી ગયા. બીજની રોગ પ્રતિકારકશક્તિ અને બીજના તંતુમૂળનો વિકાસ પણ ખુબ સરસ થયો.',
    englishQuote:
      'Coating paddy seeds with Beejcare across 1.5 acres boosted germination vigor—seedlings emerged in fewer days with stronger disease immunity and dense fibrous root growth.',
  },
  {
    id: 'dhirubhai-savaliya',
    farmerName: 'Dhirubhai Savaliya',
    gujaratiName: 'ધીરુભાઈ સાવલિયા',
    location: 'Rayadi, Khambha, Amreli',
    gujaratiLocation: 'રાયડી, ખાંભા, અમરેલી',
    crop: 'Cotton',
    productUsed: 'Dhanycare',
    highlight: 'Clean plot while neighbours battled bollworm',
    image: '/images/farmers/dhirubhai.jpg',
    gujaratiQuote:
      'મારા કપાસના પાકમાં રિદ્ધિ સોઇલકેર કંપનીનું ઓર્ગેનિક જંતુનાશક ધાન્યકેર વાપરવાથી કપાસમાં ગુલાબી ઈયળનો ઉપદ્રવ સહેજપણ થયેલ નથી. આજુબાજુના ખેતરોમાં ગુલાબી ઈયળનો ઉપદ્રવ ખુબ છે પણ મારા ખેતરમાં ધાન્યકેરને લીધે ઈયળો નથી.',
    englishQuote:
      'Surrounding fields suffered heavy pink bollworm damage, yet my cotton crop stayed completely protected thanks to Dhanycare. Stronger plant immunity kept every other pest away too.',
  },
  {
    id: 'nareshbhai-mungalpara',
    farmerName: 'Nareshbhai Mungalpara',
    gujaratiName: 'નરેશભાઈ મૂંગલપરા',
    location: 'Jesingpara, Amreli',
    gujaratiLocation: 'જેસિંગપરા, અમરેલી',
    crop: 'Groundnut',
    productUsed: 'Beejcare',
    highlight: 'More pegs (suya) & higher pod yield',
    gujaratiQuote:
      'મેં મારા મગફળીના બીજને રિદ્ધિ સોઇલકેર કંપનીના બીજકેર ખાતરથી પટ આપી વાવણી કરેલ જેનાથી મગફળી ઝડપી અને વધુ પ્રમાણમાં ઉગી નીકળી. મગફળીના તંતુમૂળમાં પણ વધારો થયો છે અને વધુ સુયા બેઠા. પાકના ઉત્પાદનમાં ખુબ વધારો થયો.',
    englishQuote:
      'Sowing Beejcare-coated groundnut seeds led to rapid, uniform emergence, stronger fibrous roots, noticeably more pegging (suya), and a bumper harvest.',
  },
];

export const VIDEO_STORIES: VideoStory[] = [
  {
    id: 'vid-1',
    youtubeId: 'aeB58OEiitQ',
    title: 'Chilly Crop Disease-Free Bumper Harvest with Organic Inputs',
    cropTag: 'Chilly',
    productTag: 'Bhoomicare & Viruscare',
  },
  {
    id: 'vid-2',
    youtubeId: 'NImbZDBhvxk',
    title: 'Paddy Seed Treatment Field Result — Higher Germination & Tillers',
    cropTag: 'Paddy',
    productTag: 'Beejcare',
  },
  {
    id: 'vid-3',
    youtubeId: 'NPwwX_Ytzws',
    title: 'Cotton Crop Organic Field Result — Boll Retention & Pest Control',
    cropTag: 'Cotton',
    productTag: 'Vruddhicare & Dhanycare',
  },
  {
    id: 'vid-4',
    youtubeId: 'dsAAxIJpRfk',
    title: 'Bhoomicare Revives Failing Ridge Gourd (Galka) Plot to Bumper Yield',
    cropTag: 'Ridge Gourd',
    productTag: 'Bhoomicare',
  },
  {
    id: 'vid-5',
    youtubeId: 'iY18lQfyoRs',
    title: 'Bhoomicare Improves Tobacco Quality & Recovers Stressed Plants',
    cropTag: 'Tobacco',
    productTag: 'Bhoomicare',
  },
  {
    id: 'vid-6',
    youtubeId: 'bx1rgESQCto',
    title: 'Double Groundnut Production at Half Input Cost — Dealer & Farmer Story',
    cropTag: 'Groundnut',
    productTag: 'Bhoomicare & Akhoot',
  },
  {
    id: 'vid-7',
    youtubeId: '3PHpIV6ETHw',
    title: 'Increase Potato Yield & Tuber Size with Organic Potash Formulation',
    cropTag: 'Potato',
    productTag: 'Akhoot (Hi-Yield)',
  },
  {
    id: 'vid-8',
    youtubeId: 'sUUNUkPj_k4',
    title: 'Protecting Chilly Crop from Black Thrips Naturally',
    cropTag: 'Chilly',
    productTag: 'Thripcare',
  },
];

