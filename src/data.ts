import { BusinessDivision, TimelineMilestone, ValueCard, Testimonial, TeamMember, FAQItem } from './types';

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    id: 'travel',
    name: 'Tours & Travel',
    nepaliName: 'टूर तथा ट्राभल',
    description: 'Premier tour operators in Kanchanpur, facilitating seamless domestic and international journeys, visa processing, and complete travel insurance.',
    nepaliDescription: 'कञ्चनपुरको उत्कृष्ट टूर र ट्राभल एजेन्सी, जसले आन्तरिक र अन्तर्राष्ट्रिय यात्रा, भिसा प्रोसेसिङ र समग्र ट्राभल बिमालाई झन्झटरहित बनाउँदछ।',
    icon: 'Plane',
    bgGradient: 'from-blue-600/20 to-cyan-500/20',
    badge: 'Tourism & Mobility',
    services: [
      'Domestic Tours',
      'International Tours',
      'Visa Assistance',
      'Flight Booking',
      'Holiday Packages',
      'Hotel Booking',
      'Adventure Tours',
      'Pilgrimage Tours',
      'Vehicle Rental',
      'Airport Pickup',
      'Travel Insurance'
    ],
    nepaliServices: [
      'आन्तरिक टूर',
      'अन्तर्राष्ट्रिय टूर',
      'भिसा परामर्श',
      'हवाई टिकट बुकिङ',
      'होलिडे प्याकेजहरू',
      'होटल बुकिङ',
      'साहसिक पर्यटन',
      'तीर्थयात्रा प्याकेजहरू',
      'सवारी साधन भाडा',
      'एयरपोर्ट पिकअप',
      'यात्रा बिमा'
    ],
    highlights: ['IATA Certified Partner', '24/7 Global Support', 'Tailored Custom Itineraries'],
    nepaliHighlights: ['IATA प्रमाणित साझेदार', '२४/७ चौबीसै घण्टा सहायता', 'विशेष अनुकूलित योजनाहरू']
  },
  {
    id: 'wedding',
    name: 'Wedding Dresses',
    nepaliName: 'विवाहका पहिरन',
    description: 'An elite collection of premium bridal and groom couture, luxury wedding dress rental services, custom designer tailoring, and premium accessories.',
    nepaliDescription: 'दुलहा र दुलहीका लागि विशेष प्रिमियम पहिरन, लक्जरी विवाह पोशाक भाडा सेवा, डिजाइनर सिलाई र उत्कृष्ट सुसज्जित सामानहरूको संकलन।',
    icon: 'Sparkles',
    bgGradient: 'from-amber-500/20 to-rose-500/20',
    badge: 'Elite Couture',
    services: [
      'Bridal Collection',
      'Groom Collection',
      'Premium Accessories',
      'Rental Dresses',
      'Designer Dresses',
      'Custom Tailoring',
      'Pre-wedding Shoots'
    ],
    nepaliServices: [
      'दुलहीका विशेष पहिरन',
      'दुलहाका विशेष पहिरन',
      'प्रिमियम सुसज्जित सामान',
      'भाडाका पोशाकहरू',
      'डिजाइनर पहिरनहरू',
      'विशेष सिलाई सेवा',
      'प्रि-वेडिङ शूट सेट'
    ],
    highlights: ['Exclusive International Designs', 'Complimentary Fitting & Alteration', 'High-end Rental Facility'],
    nepaliHighlights: ['विशेष अन्तर्राष्ट्रिय डिजाइन', 'निःशुल्क फिटिङ र अल्टरेशन', 'उच्च गुणस्तरीय भाडा सुविधा']
  },
  {
    id: 'boutique',
    name: 'Garments & Boutique',
    nepaliName: 'गार्मेन्ट्स तथा बुटिक',
    description: 'Exquisite fashion atelier offering bespoke tailoring, contemporary custom fashion design, and dynamic seasonal style lines for the entire family.',
    nepaliDescription: 'विशेष बुटिक र अत्याधुनिक फेसन डिजाइन केन्द्र, जसले सम्पूर्ण परिवारका लागि अनुकूलित सिलाई, फेसन डिजाइन र मौसमी शैलीहरू प्रदान गर्दछ।',
    icon: 'Scissors',
    bgGradient: 'from-fuchsia-600/20 to-rose-600/20',
    badge: 'Bespoke Atelier',
    services: [
      'Custom Stitching',
      'Fashion Design Consultation',
      'Ladies Exclusive Collection',
      'Men Contemporary Wear',
      'Kids Designer Wear',
      'Seasonal Festive Lines'
    ],
    nepaliServices: [
      'अनुकूलित सिलाई',
      'फेसन डिजाइन परामर्श',
      'महिलाहरूका लागि विशेष पहिरन',
      'पुरुषहरूका आधुनिक पहिरन',
      'बालबालिकाहरूका डिजाइनर पोशाक',
      'चाडपर्व र मौसमी कलेक्सन'
    ],
    highlights: ['Experienced Stylists', 'Highest Quality Fabrics', 'Rapid Custom Delivery'],
    nepaliHighlights: ['अनुभवी फेसन विशेषज्ञहरू', 'उत्कृष्ट गुणस्तरको कपडा', 'छिटो र छरितो डेलिभरी']
  },
  {
    id: 'ready-wear',
    name: 'Ready-made Fancy Clothes',
    nepaliName: 'तयारी फेन्सी कपडाहरू',
    description: 'Kanchanpur\'s premier retail destination displaying imported casuals, formal business wear, and magnificent traditional ethnic attire for every occasion.',
    nepaliDescription: 'कञ्चनपुरको मुख्य फेन्सी स्टोर, जहाँ आयातित क्याजुअल कपडा, औपचारिक पोशाक र विभिन्न पर्वका लागि भव्य परम्परागत लुगाहरू उपलब्ध छन्।',
    icon: 'Shirt',
    bgGradient: 'from-violet-600/20 to-blue-600/20',
    badge: 'Premium Retail',
    services: [
      'Latest Trend Fashion',
      'Imported Global Collections',
      'Premium Casual Wear',
      'Elegant Formal Attire',
      'Heritage Ethnic Wear',
      'Kids Trendy Clothing'
    ],
    nepaliServices: [
      'अत्याधुनिक फेसन ट्रेन्ड',
      'विश्वव्यापी आयातित कलेक्सन',
      'प्रिमियम क्याजुअल लुगाहरू',
      'आकर्षक औपचारिक पोशाकहरू',
      'परम्परागत सांस्कृतिक पहिरन',
      'बालबालिकाहरूका लागि ट्रेन्डी लुगाहरू'
    ],
    highlights: ['Weekly Stock Refresh', 'Authentic Imported Brands', 'Outstanding Value & Style'],
    nepaliHighlights: ['साप्ताहिक नयाँ कलेक्सन', 'वास्तविक आयातित ब्रान्डहरू', 'उत्कृष्ट मूल्य र डिजाइन शैली']
  },
  {
    id: 'realestate',
    name: 'Real Estate',
    nepaliName: 'घरजग्गा व्यवसाय',
    description: 'Expert residential and commercial property brokerage, land acquisition, secure investment consultation, and verified legal guidance in Kanchanpur.',
    nepaliDescription: 'कञ्चनपुरमा व्यावसायिक तथा आवासीय घरजग्गा खरिद-बिक्री, जग्गा विकास, सुरक्षित लगानी परामर्श र प्रमाणित कानुनी सहयोग।',
    icon: 'Building2',
    bgGradient: 'from-emerald-600/20 to-teal-500/20',
    badge: 'Asset Growth',
    services: [
      'Land Buying & Sale',
      'Commercial Property Trade',
      'Residential House Rental',
      'Property Consultation',
      'Investment Portfolios',
      'Legal & Registration Help'
    ],
    nepaliServices: [
      'जग्गा खरिद तथा बिक्री',
      'व्यावसायिक सम्पत्ति कारोबार',
      'आवासीय घर भाडा सेवा',
      'सम्पत्ति मूल्याङ्कन र परामर्श',
      'लगानी व्यवस्थापन योजनाहरू',
      'कानुनी र सरकारी दर्ता सहयोग'
    ],
    highlights: ['100% Legal Transparency', 'Prime Location Access', 'Reliable Title Assessments'],
    nepaliHighlights: ['१००% कानुनी पारदर्शीता', 'उत्कृष्ट स्थानहरूमा पहुँच', 'विश्वासिलो स्वामित्व जाँच र प्रमाणित कागजात']
  },
  {
    id: 'unilever',
    name: 'Unilever Products',
    nepaliName: 'युनिलिभर उत्पादनहरू',
    description: 'Authorized distribution network supplying essential personal care, modern home hygiene, food ingredients, and world-class beauty formulations.',
    nepaliDescription: 'युनिलिभरका स्वास्थ्य र व्यक्तिगत हेरचाह, आधुनिक घरको सरसफाइ, खाद्य सामग्री र विश्व-स्तरीय सौन्दर्य उत्पादनहरूको आधिकारिक वितरक।',
    icon: 'Package',
    bgGradient: 'from-sky-600/20 to-indigo-600/20',
    badge: 'Global Brands',
    services: [
      'Personal Care Essentials',
      'Home Care Cleaners',
      'Food & Beverages Distribution',
      'Beauty & Skincare Products',
      'Bulk Supply to Retailers',
      'Wholesale Consumer Distribution'
    ],
    nepaliServices: [
      'व्यक्तिगत हेरचाहका सामान',
      'घर सरसफाइका उत्पादनहरू',
      'खाद्य तथा पेय पदार्थ वितरण',
      'सौन्दर्य र छालाको हेरचाह',
      'खुद्रा विक्रेतालाई थोक आपूर्ति',
      'उपभोक्ता वस्तुको ठूलो वितरण'
    ],
    highlights: ['Direct-from-Company Supply', 'Original Product Guarantee', 'Extensive Regional Network'],
    nepaliHighlights: ['कम्पनीबाट सिधै आपूर्ति', 'वास्तविक र मौलिक उत्पादन ग्यारेन्टी', 'फराकिलो क्षेत्रीय वितरण सञ्जाल']
  },
  {
    id: 'patanjali',
    name: 'Patanjali Products',
    nepaliName: 'पतञ्जली उत्पादनहरू',
    description: 'The region\'s trusted hub for authentic Ayurvedic healthcare, natural foods, chemical-free cosmetics, herbal remedies, and general holistic wellness.',
    nepaliDescription: 'वास्तविक आयुर्वेदिक स्वास्थ्य सेवा, प्राकृतिक खाद्य वस्तु, रासायनिक मलरहित सौन्दर्य प्रसाधन, जडीबुटीजन्य ओखती र समग्र कल्याणको कञ्चनपुर केन्द्र।',
    icon: 'Leaf',
    bgGradient: 'from-lime-600/20 to-emerald-600/20',
    badge: 'Ayurvedic Wellness',
    services: [
      'Ayurvedic Consultations',
      'Natural & Herbal Healthcare',
      'Organic Natural Foods',
      'Chemical-free Herbal Cosmetics',
      'Herbal Supplements',
      'Daily Wellness Commodities'
    ],
    nepaliServices: [
      'आयुर्वेदिक परामर्श र उपचार',
      'प्राकृतिक तथा जडीबुटी औषधि',
      'अर्गानिक प्राकृतिक खाद्यान्न',
      'केमिकल-रहित हर्बल सौन्दर्य प्रसाधन',
      'जडीबुटी स्वास्थ्य पुरकहरू',
      'दैनिक स्वस्थ कल्याणका सामग्री'
    ],
    highlights: ['Licensed Official Distributor', 'Pure Chemical-Free Products', 'Expert Ayurvedic Guidance'],
    nepaliHighlights: ['आधिकारिक इजाजतपत्र प्राप्त वितरक', 'पूर्ण रसायनमुक्त शुद्ध उत्पादनहरू', 'अनुभवी आयुर्वेद परामर्श']
  },
  {
    id: 'dryfruits',
    name: 'Premium Dry Fruits',
    nepaliName: 'प्रिमियम ड्राइ फ्रुट्स',
    description: 'Importers and packagers of exquisite premium dry fruits—almonds, pistachios, walnuts, cashews, and dates—perfect for energy and luxury gift hampers.',
    nepaliDescription: 'उत्कृष्ट प्रिमियम ड्राइ फ्रुट्स (बदाम, पिस्ता, ओखर, काजु, र छोकडा) को आयात र प्याकेजिङ, जो ऊर्जा र विलासी उपहार प्याकका लागि उत्तम छन्।',
    icon: 'Apple',
    bgGradient: 'from-orange-600/20 to-yellow-600/20',
    badge: 'Gourmet Nutrition',
    services: [
      'Premium Almonds & Cashews',
      'Golden Walnuts & Pistachios',
      'Select Imported Dates & Figs',
      'Festive Luxury Gift Packs',
      'Wholesale & Retail Packing',
      'Healthy Mix Combos'
    ],
    nepaliServices: [
      'प्रिमियम हाडे बदाम र काजु',
      'उत्कृष्ट ओखर र पिस्ता',
      'आयातित विशेष छोकडा तथा अन्जिर',
      'विशेष चाडपर्व लक्जरी उपहार बक्स',
      'थोक तथा खुद्रा आकर्षक प्याकेजिङ',
      'स्वास्थ्यवर्धक मिक्स ड्राइ फ्रुट्स'
    ],
    highlights: ['Sourced from Top Global Farms', 'Hygienically Packed', 'Premium Wooden Gift Trays'],
    nepaliHighlights: ['विश्वका उत्कृष्ट कृषि फार्मबाट ल्याइएको', 'पूर्ण स्वास्थ्यकर र सुरक्षित प्याकिङ', 'प्रिमियम काठको आकर्षक उपहार बक्स']
  },
  {
    id: 'jyotishi',
    name: 'Jyotishi Services',
    nepaliName: 'ज्योतिष सेवा',
    description: 'Traditional Vedic astrological consultations, detailed horoscope charting, marriage matching alignments, and sacred Vastu planning for homes.',
    nepaliDescription: 'परम्परागत वैदिक ज्योतिषीय परामर्श, विस्तृत चिना र कुण्डली विश्लेषण, विवाह गुण मिलान र घर-व्यवसायका लागि शास्त्रीय वास्तु परामर्श।',
    icon: 'Moon',
    bgGradient: 'from-indigo-600/20 to-purple-600/20',
    badge: 'Cosmic Wisdom',
    services: [
      'Astrological Consultations',
      'Horoscope Creation & Analysis',
      'Marriage Compatibility (Milan)',
      'Vastu Shastra Planning',
      'Numerological Life Guides',
      'Gemstone Recommendations'
    ],
    nepaliServices: [
      'ज्योतिषीय परामर्श र जिज्ञासा निवारण',
      'चिना निर्माण तथा कुण्डली विश्लेषण',
      'विवाहका लागि कुण्डली गुण मिलान',
      'वास्तु शास्त्र सम्बन्धी गृह योजना',
      'अङ्क ज्योतिष जीवन मार्गदर्शन',
      'राशि अनुसार भाग्यशाली रत्न सिफारिस'
    ],
    highlights: ['Renowned Astrological Acharya', 'Accurate Mathematical Charts', 'Practical Vedic Remedies'],
    nepaliHighlights: ['प्रसिद्ध र अनुभवी ज्योतिष आचार्य', 'सटिक गणितीय कुण्डली गणना', 'सजिलो र व्यावहारिक वैदिक समाधान']
  },
  {
    id: 'panchang',
    name: 'Nepali Panchang Calendar',
    nepaliName: 'नेपाली पञ्चाङ्ग',
    description: 'Calculations of auspicious timelines (Muhurats), major Hindu festival dates, lunar tithis, and traditional Nepalese calendar insights.',
    nepaliDescription: 'शुभ मुहूर्त, चाडपर्वका तिथि-मिति, चन्द्र पात्रो र नेपाली परम्परागत संस्कृति तथा धर्म अनुसार शुभ समयको सटिक गणना।',
    icon: 'Calendar',
    bgGradient: 'from-amber-600/20 to-red-600/20',
    badge: 'Traditional Guidance',
    services: [
      'Auspicious Timing (Muhurat)',
      'Nepali Patro Festival Info',
      'Marriage & Subha Brata Dates',
      'Graha Dasa Transit Forecasts',
      'Daily Panchanga Details',
      'Religious Ritual Schedules'
    ],
    nepaliServices: [
      'शुभ साइत र विवाह/व्रतबन्ध मुहूर्त',
      'नेपाली पात्रो अनुसार चाडपर्व जानकारी',
      'अति उत्तम र मध्यम मुहूर्त सूची',
      'ग्रह दशा गोचर फल तथा विश्लेषण',
      'दैनिक पञ्चाङ्ग तथा तिथि गणना',
      'धार्मिक पूजा र अनुष्ठान साइत'
    ],
    highlights: ['Strict Vedic Methodology', 'Certified Nepali Panchanga Alignment', 'Detailed Festive Manuals'],
    nepaliHighlights: ['शास्त्रीय वैदिक पद्धतिमा आधारित', 'प्रमाणित पञ्चाङ्ग समिति अनुकूल', 'चाडपर्व र व्रतको विस्तृत विवरण']
  },
  {
    id: 'grains',
    name: 'Grains & Rice Trading',
    nepaliName: 'खाद्यान्न तथा चामल व्यापार',
    description: 'Wholesale agricultural merchants trading premium long-grain rice, essential wheat, corn, nutrient-rich pulses, and high-yield crop seeds.',
    nepaliDescription: 'उत्कृष्ट बासमती चामल, गहुँ, मकै, विभिन्न पोषिला दालहरू र उच्च उत्पादक बिउ-बिजनको थोक तथा व्यावसायिक आपूर्ति।',
    icon: 'Wheat',
    bgGradient: 'from-yellow-600/20 to-emerald-600/20',
    badge: 'Agro Merchants',
    services: [
      'Premium Quality Rice Varieties',
      'Wheat & Flours Supply',
      'Industrial Corn Logistics',
      'Lentils & Pulses Distribution',
      'High-yield Hybrid Seeds',
      'Wholesale Agro-Supply'
    ],
    nepaliServices: [
      'प्रिमियम गुणस्तरको चामलहरू',
      'उत्कृष्ट गहुँ र पिठो आपूर्ति',
      'मकैको ठूलो औद्योगिक आपूर्ति',
      'दाल र दलहन वस्तुहरूको थोक बिक्री',
      'धेरै फल्ने हाइब्रिड बिउ-बिजन',
      'थोक कृषि खाद्यान्न ढुवानी'
    ],
    highlights: ['Rigorous Quality Grading', 'Spacious Safe Warehouses', 'Timely Bulk Deliveries'],
    nepaliHighlights: ['कडा गुणस्तर वर्गीकरण र छनोट', 'सुविधाजनक र सुरक्षित भण्डारण', 'समयमै ठूलो परिमाणमा ढुवानी']
  },
  {
    id: 'rentals',
    name: 'Rental Services',
    nepaliName: 'भाडा सेवाहरू',
    description: 'Comprehensive business assets rentals, luxury passenger vehicles, heavy agricultural/construction equipment, and commercial properties.',
    nepaliDescription: 'कम्पनीका व्यावसायिक भौतिक सम्पत्तिहरू, विलासी गाडी, निर्माण तथा कृषि उपकरण, र व्यावसायिक जग्गा भवन भाडा सेवा।',
    icon: 'Key',
    bgGradient: 'from-teal-600/20 to-indigo-600/20',
    badge: 'Asset Utilities',
    services: [
      'Commercial Space Rentals',
      'Luxury & Utility Vehicle Fleet',
      'Heavy Equipment Rental',
      'Residential Estates Lease',
      'Event & Canopy Rentals',
      'Flexible Booking Systems'
    ],
    nepaliServices: [
      'व्यावसायिक ठाउँ/हल भाडा',
      'लक्जरी र क्याजुअल गाडी सेवा',
      'भारी यन्त्र तथा उपकरण भाडा',
      'आवासीय घरजग्गा लामो लिज',
      'इभेन्ट तथा टेन्ट सरसामान भाडा',
      'लचिलो र पारदर्शी बुकिङ प्रणाली'
    ],
    highlights: ['Well-Maintained Modern Fleet', 'Flexible Short/Long Term Contracts', 'Dedicated Operational Support'],
    nepaliHighlights: ['पूर्ण मर्मत गरिएका नयाँ साधन', 'छोटो र लामो अवधिको लचिलो सम्झौता', 'विशेष अपरेसन र ग्राहक सहयोग']
  }
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2006',
    title: 'The Inception',
    nepaliTitle: 'स्थापना',
    description: 'Anthola Group began operations with a humble travel agency and retail trading shop in Kanchanpur, focused on building absolute trust and quality.',
    nepaliDescription: 'कञ्चनपुरमा सानो ट्राभल एजेन्सी र खुद्रा पसलबाट एन्थोला ग्रुपको यात्रा सुरु, जसको मुख्य लक्ष्य नै अटुट विश्वास र गुणस्तर निर्माण थियो।'
  },
  {
    year: '2011',
    title: 'Agro & Trading Expansion',
    nepaliTitle: 'कृषि र व्यापार विस्तार',
    description: 'Launched our wholesale Grains and Rice Trading division and premium product lines to address essential food and agricultural needs of Sudurpaschim province.',
    nepaliDescription: 'थोक खाद्यान्न तथा चामल व्यापार र प्रिमियम उत्पादनको सुरुवात गर्दै सुदूरपश्चिम प्रदेशको कृषि आवश्यकतालाई सहयोग पुर्‍याइयो।'
  },
  {
    year: '2016',
    title: 'Couture & Fashion Houses',
    nepaliTitle: 'फेसन र बुटिक गृह',
    description: 'Inaugurated our boutique tailoring, luxury wedding dresses rent-and-sew, and imported ready-made clothes stores, becoming Kanchanpur\'s style destination.',
    nepaliDescription: 'विशेष बुटिक सिलाई, लक्जरी वेडिङ पहिरन भाडा सेवा र आयातित तयारी लुगाहरूको स्टोर उद्घाटन भएसँगै कञ्चनपुरको मुख्य फेसन केन्द्र बन्यो।'
  },
  {
    year: '2021',
    title: 'Real Estate & FMCG Partnerships',
    nepaliTitle: 'घरजग्गा र उपभोक्ता वस्तु वितरण',
    description: 'Expanded into residential land brokerage, Vastu-driven astrology guidance, and official distribution partnerships for Unilever and Patanjali products.',
    nepaliDescription: 'आवासीय जग्गा विकास, वास्तु परामर्श र बहुराष्ट्रिय युनिलिभर तथा पतञ्जली उत्पादनहरूको आधिकारिक वितरक बन्दै सञ्जाल विस्तार गरियो।'
  },
  {
    year: '2026',
    title: 'Innovative Legacy & Digital Era',
    nepaliTitle: 'डिजिटल युग र उत्कृष्ट विरासत',
    description: 'Operating 12 premium business verticals unified under the trust-oriented brand of Anthola Group, championing local employment and high-tech operations.',
    nepaliDescription: 'एन्थोला ग्रुपको एकीकृत ब्राण्ड अन्तर्गत १२ प्रिमियम व्यापारिक क्षेत्रहरू सञ्चालित छन्, जसले स्थानीय रोजगारी र प्रविधिमैत्री सेवा प्रदान गर्दछन्।'
  }
];

export const CORE_VALUES: ValueCard[] = [
  {
    title: 'Integrity',
    nepaliTitle: 'इमान्दारिता',
    description: 'We practice absolute honesty, legal transparency, and ethical compliance across all 12 divisions.',
    nepaliDescription: 'हामी हाम्रा सबै १२ क्षेत्रहरूमा पूर्ण इमानदारिता, कानुनी पारदर्शिता र नैतिक मूल्य मान्यता पालना गर्दछौं।',
    icon: 'ShieldCheck'
  },
  {
    title: 'Trust & Legacy',
    nepaliTitle: 'विश्वास र विरासत',
    description: 'Built over 20 years of dedication to Kanchanpur\'s local economy, honoring every commitment made.',
    nepaliDescription: 'कञ्चनपुरको स्थानीय अर्थतन्त्रमा २० वर्षभन्दा बढीको समर्पण र विश्वासले सिर्जना गरेको बलियो विरासत।',
    icon: 'Award'
  },
  {
    title: 'Premium Quality',
    nepaliTitle: 'उत्कृष्ट गुणस्तर',
    description: 'From designer bridal gowns to organic dry fruits, we never compromise on quality standards.',
    nepaliDescription: 'दुलहीका बुटिक पहिरनदेखि अर्गानिक ड्राई फ्रुट्स सम्म, हामी गुणस्तरको मापदण्डमा कहिल्यै सम्झौता गर्दैनौं।',
    icon: 'Crown'
  },
  {
    title: 'Customer First',
    nepaliTitle: 'ग्राहकको हित',
    description: 'Active 24/7 service assistance, custom itineraries, and detailed personalized astrologer counseling.',
    nepaliDescription: 'चौबीसै घण्टा सेवा सहायता, व्यक्तिगत यात्रा योजना र सटिक ज्योतिष वास्तु परामर्श सेवा।',
    icon: 'Heart'
  },
  {
    title: 'Innovation',
    nepaliTitle: 'नवप्रवर्तन',
    description: 'Integrating modern technology, digitized logistics, and premium design workflows across traditional trades.',
    nepaliDescription: 'पारम्परागत व्यापारहरूमा आधुनिक प्रविधि, डिजिटल व्यवस्थापन र उत्कृष्ट डिजाइन तरिकाहरूको समायोजन।',
    icon: 'Lightbulb'
  },
  {
    title: 'Community Growth',
    nepaliTitle: 'सामुदायिक उन्नति',
    description: 'Providing sustainable local employment, supporting Nepalese farmers, and investing in regional events.',
    nepaliDescription: 'स्थानीय रोजगारीको अवसर सिर्जना, नेपाली किसानको प्रवर्द्धन र सुदूरपश्चिम क्षेत्रको विकासमा लगानी।',
    icon: 'Users'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Ramesh Bahadur Singh',
    role: 'Managing Director',
    nepaliRole: 'प्रबन्ध निर्देशक',
    company: 'Sudurpaschim Trade Link',
    comment: 'Anthola Group has been our exclusive grains and Unilever products distributor for over a decade. Their commitment to on-time delivery and genuine quality is unmatched in West Nepal.',
    nepaliComment: 'एन्थोला ग्रुप विगत एक दशकदेखि हाम्रो खाद्यान्न र युनिलिभर उत्पादनको मुख्य साझेदार हो। समयमै ढुवानी र वास्तविक गुणस्तरप्रतिको उहाँहरूको प्रतिवद्धता पश्चिम नेपालमै अद्वितीय छ।',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    name: 'Dr. Sunita Bhandari',
    role: 'Chief Medical Officer',
    nepaliRole: 'मुख्य चिकित्सक',
    company: 'Mahakali Hospital',
    comment: 'I rented my bridal collection from Anthola Wedding Dresses and also booked my honeymoon package with Anthola Travel. The service was extraordinarily premium, tailored precisely to our custom requests.',
    nepaliComment: 'मैले मेरो विवाहको विशेष पहिरन एन्थोला वेडिङबाट भाडामा लिएँ र हनिमुन प्याकेज पनि एन्थोला ट्राभलबाटै बुक गरें। उहाँहरूको प्रिमियम सेवा र सत्कार साँच्चिकै उत्कृष्ट छ।',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop'
  },
  {
    name: 'Karan Singh Dhami',
    role: 'Infrastructure Investor',
    nepaliRole: 'पूर्वाधार लगानीकर्ता',
    company: 'Dhami Associates Nepal',
    comment: 'Consulted Anthola Real Estate for commercial plots in Kanchanpur, and had Vastu matching done by their Jyotishi Acharya. Absolute professional experience. Fully verified legal land deeds.',
    nepaliComment: 'कञ्चनपुरमा व्यावसायिक जग्गा कारोबारका लागि एन्थोला रियल स्टेट र वास्तु मिलानका लागि उहाँहरूको ज्योतिष आचार्यसँग सल्लाह लिएँ। पूर्ण व्यावसायिक र प्रमाणित जग्गा धनी पूर्जा पाएँ।',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'
  },
  {
    name: 'Anjali Joshi',
    role: 'Co-Founder',
    nepaliRole: 'सह-संस्थापक',
    company: 'Aura Fashion Nepal',
    comment: 'The stitching quality and fabric selection of Anthola Garments & Boutique are parallel to international standards. Their ladies designer collections are exceptionally crafted.',
    nepaliComment: 'एन्थोला गार्मेन्ट्स र बुटिकको सिलाई र कपडाको स्तर अन्तर्राष्ट्रिय ब्रान्ड सरह छ। उहाँहरूका विशेष महिला पहिरनका कलेक्सनहरू निकै आकर्षक छन्।',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  }
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: 'Ananta Anthola',
    role: 'Chairman & Founder',
    nepaliRole: 'अध्यक्ष तथा संस्थापक',
    bio: 'Two decades of visionary leadership in Nepalese trading, tourism, and real estate. Under his vision, Anthola Group grew from a single retail hub to 12 trusted verticals.',
    nepaliBio: 'नेपाली व्यापार, पर्यटन र घरजग्गा क्षेत्रमा दुई दशक लामो दूरदर्शी नेतृत्व। उहाँकै परिकल्पनामा एन्थोला ग्रुप एउटा खुद्रा पसलबाट १२ उत्कृष्ट क्षेत्रको समूह बन्न सफल भयो।',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop',
    email: 'ananta@antholagroup.com',
    linkedin: '#'
  },
  {
    name: 'Prakash Anthola',
    role: 'Managing Director',
    nepaliRole: 'प्रबन्ध निर्देशक',
    bio: 'Oversees logistics, FMCG partnerships (Unilever, Patanjali), and agricultural trading operations with an eye for technological integration and structural scale.',
    nepaliBio: 'अत्याधुनिक प्रविधि र व्यवस्थापन मार्फत खाद्यान्न व्यापार, बजार व्यवस्थापन र युनिलिभर तथा पतञ्जलीका उपभोक्ता वस्तु वितरणको समग्र सञ्चालन।',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop',
    email: 'prakash@antholagroup.com',
    linkedin: '#'
  },
  {
    name: 'Sadhana Anthola Joshi',
    role: 'Director of Fashion & Retail',
    nepaliRole: 'फेसन तथा रिटेल निर्देशक',
    bio: 'Laid the foundation of our elite Wedding Dresses, bespoke Garments Boutique, and dry fruits packaging, infusing luxury aesthetics and modern retail systems.',
    nepaliBio: 'दुलहीका पहिरन, बुटिक गार्मेन्ट्स र ड्राइ फ्रुट्सको आयात र आकर्षक ब्रान्डिङको मुख्य योजनाकार, जसले लक्जरी फेसन र गुणस्तर प्रस्तुत गर्नुभयो।',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop',
    email: 'sadhana@antholagroup.com',
    linkedin: '#'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Where is the main corporate headquarters of Anthola Group?',
    nepaliQuestion: 'एन्थोला ग्रुपको मुख्य प्रशासनिक कार्यालय कहाँ अवस्थित छ?',
    answer: 'Our main corporate office is located in Mahendranagar, Kanchanpur, Sudurpaschim Province, Nepal, with several retail outlets and showrooms spread across prime spots of the city.',
    nepaliAnswer: 'हाम्रो मुख्य कर्पोरेट कार्यालय महेन्द्रनगर, कञ्चनपुर (सुदूरपश्चिम प्रदेश) मा अवस्थित छ र सहरका विभिन्न मुख्य चोकहरूमा हाम्रा शोरुम र बिक्री केन्द्रहरू रहेका छन्।'
  },
  {
    question: 'How do I book travel packages or visa assistance?',
    nepaliQuestion: 'म कसरी ट्राभल प्याकेज वा भिसा परामर्श बुक गर्न सक्छु?',
    answer: 'You can explore our Tours & Travel division section, use our integrated contact forms, send a quick message via our 24/7 WhatsApp helper, or call us directly. Our flight booking team handles all schedules instantly.',
    nepaliAnswer: 'तपाईंले हाम्रो ट्राभल सेक्सन मार्फत प्याकेजहरू हेरी अनलाइन फारम भर्न सक्नुहुन्छ, हाम्रो २४/७ ह्वाट्सएप वा फोन नम्बर मार्फत सिधै हवाई टिकट र भिसा परामर्श बुक गर्न सक्नुहुन्छ।'
  },
  {
    question: 'Do you offer custom bridal dress stitching or only rentals?',
    nepaliQuestion: 'के तपाईं विवाहको दुलहीको कपडा अर्डर अनुसार सिलाउनुहुन्छ कि भाडामा मात्र उपलब्ध छ?',
    answer: 'We offer both! Our "Wedding Dresses" and "Garments & Boutique" divisions provide premium off-the-shelf rental bridal/groom wear as well as bespoke customized stitching by master tailors with imported fabrics.',
    nepaliAnswer: 'हामी दुवै सेवा दिन्छौं! हाम्रा डिजाइनर र विशेषज्ञ मास्टर टेलरहरूले आयातित कपडाबाट नयाँ अर्डर अनुसार सिलाउने तथा रेडिमेड उत्कृष्ट विवाह पोशाक भाडामा समेत उपलब्ध गराउँछन्।'
  },
  {
    question: 'How can retailers partner with Anthola for Unilever and Patanjali products?',
    nepaliQuestion: 'खुद्रा विक्रेताहरूले कसरी युनिलिभर र पतञ्जली उत्पादनका लागि एन्थोलासँग साझेदारी गर्न सक्छन्?',
    answer: 'Anthola Group is the licensed regional distributor. Retail owners in Kanchanpur can contact our distribution manager through our Contact form or phone to set up wholesale accounts with competitive pricing.',
    nepaliAnswer: 'हामी आधिकारिक क्षेत्रीय वितरक हौं। कञ्चनपुरका खुद्रा व्यवसायीहरूले थोक खरिद र उत्कृष्ट डिलरशिपका लागि हाम्रो सम्पर्क नम्बर वा फारम मार्फत व्यापार प्रबन्धकलाई सम्पर्क गर्न सक्नुहुन्छ।'
  },
  {
    question: 'What is Vastu consultation, and how is it integrated with Real Estate?',
    nepaliQuestion: 'वास्तु परामर्श के हो र यो घरजग्गा व्यवसायसँग कसरी जोडिएको छ?',
    answer: 'We believe a house is a sanctuary of energy. When you purchase land or rent houses through Anthola, our Jyotishi Services division can provide custom Vastu Shastra planning and astrological calculations for an auspicious moving-in time (Griha Pravesh Muhurat).',
    nepaliAnswer: 'घर भनेको सुख शान्तिको मन्दिर हो। एन्थोला मार्फत जग्गा खरिद वा घर भाडामा लिँदा, हाम्रो ज्योतिष सेवाले गृह प्रवेशको शुभ साइत र वास्तु मिलाउने पूर्ण वैदिक परामर्श सेवा उपलब्ध गराउँछ।'
  }
];

export const INSTAGRAM_FEED = [
  { id: '1', url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=400&auto=format&fit=crop', category: 'Travel' },
  { id: '2', url: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=400&auto=format&fit=crop', category: 'Fashion' },
  { id: '3', url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=400&auto=format&fit=crop', category: 'Real Estate' },
  { id: '4', url: 'https://images.unsplash.com/photo-1607349913338-fca6f7fc42d0?q=80&w=400&auto=format&fit=crop', category: 'Dry Fruits' },
  { id: '5', url: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=400&auto=format&fit=crop', category: 'Adventure' },
  { id: '6', url: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=400&auto=format&fit=crop', category: 'Boutique' }
];

export const PANCHANG_AUSP_DATES_2026 = [
  { date: 'Shrawan 12, 2083 (July 27)', tithi: 'Dwitiya', event: 'Sawan Somwar', subhaMuhurat: '10:15 AM - 12:45 PM', purpose: 'Auspicious Travel / Trade Initiations' },
  { date: 'Bhadra 10, 2083 (Aug 26)', tithi: 'Purnima', event: 'Raksha Bandhan / Janai Purnima', subhaMuhurat: '07:20 AM - 11:30 AM', purpose: 'Sacred Rituals & Family Festivals' },
  { date: 'Ashwin 31, 2083 (Oct 16)', tithi: 'Dashami', event: 'Vijaya Dashami (Tika)', subhaMuhurat: '11:15 AM - 01:45 PM', purpose: 'Tika Prasad / Griha Pravesh (House Warming)' },
  { date: 'Kartik 14, 2083 (Oct 30)', tithi: 'Aunsi', event: 'Laxmi Puja (Tihar)', subhaMuhurat: '05:45 PM - 08:15 PM', purpose: 'Wealth Welcoming / Business Accounts Refresh' },
  { date: 'Mangsir 23, 2083 (Dec 8)', tithi: 'Panchami', event: 'Vivah Panchami Muhurat', subhaMuhurat: '08:00 AM - 02:30 PM', purpose: 'Best Subha Marriage Muhurat' }
];
