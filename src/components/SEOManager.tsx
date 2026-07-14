import { useEffect } from 'react';

interface SEOManagerProps {
  activeSection: string;
  lang: 'EN' | 'NE';
}

interface MetaData {
  title: string;
  description: string;
}

const METADATA_MAP: Record<string, { EN: MetaData; NE: MetaData }> = {
  hero: {
    EN: {
      title: 'Anthola Group | Leading Multisector Conglomerate in Sudurpaschim Nepal',
      description: 'Anthola Group is Kanchanpur\'s premier multisector conglomerate managing absolute market leadership across 12 business verticals, combining local integrity with global execution standards.'
    },
    NE: {
      title: 'एन्थोला ग्रुप | सुदूरपश्चिम नेपालको बहुआयामिक व्यावसायिक समूह',
      description: 'एन्थोला ग्रुप कञ्चनपुरको एक प्रतिष्ठित र अग्रणी बहुआयामिक व्यावसायिक समूह हो जसले १२ विभिन्न क्षेत्रहरूमा सुदूरपश्चिम नेपालमै गौरव र समृद्धिको सारथी बनेर गुणस्तरीय सेवा प्रदान गर्दछ।'
    }
  },
  about: {
    EN: {
      title: 'About Anthola Group | Our Milestones & Values',
      description: 'Explore Anthola Group\'s 20-year legacy, major milestones, and ethical corporate stewardship under visionary leadership in Mahendranagar, Kanchanpur.'
    },
    NE: {
      title: 'हाम्रो बारेमा | एन्थोला ग्रुपको इतिहास र मूल्य मान्यता',
      description: 'महेन्द्रनगर, कञ्चनपुरमा विगत २० वर्षदेखि स्थापित एन्थोला ग्रुपको व्यावसायिक यात्रा, माइलस्टोन र सामाजिक उत्तरदायित्वको बारेमा विस्तृत जानकारी।'
    }
  },
  divisions: {
    EN: {
      title: 'Our Business Verticals | Anthola Group Conglomerate',
      description: 'Discover our 12 business verticals including Tours & Travel, Wedding Couture, Real Estate, Grains & Food Trading, and Ayurvedic distribution.'
    },
    NE: {
      title: 'हाम्रा व्यापारिक शाखाहरू | एन्थोला ग्रुप',
      description: 'हाम्रा १२ विभिन्न क्षेत्रहरू जस्तै हवाइ टिकट बुकिङ, विहेको दुलही पहिरन, जग्गा खरिद–बिक्री, खाद्यान्न तथा आयुर्वेदिक वितरण साझेदारी सम्बन्धी सेवाहरू।'
    }
  },
  panchang: {
    EN: {
      title: 'Nepali Panchang & Auspicious Dates 2083 | Anthola Vedic Astro',
      description: 'Calculate classical Vedic auspicious dates and Vastu consultations. Plan property registrations, wedding events, and business launches with Nepal Panchang Committee verified timings.'
    },
    NE: {
      title: 'शुभ मुहूर्त र नेपाली पञ्चाङ्ग | एन्थोला वैदिक ज्योतिष',
      description: 'नेपाल पञ्चाङ्ग निर्णायक समितिद्वारा स्वीकृत शुभ साइतहरू। नयाँ घरजग्गा रजिष्ट्रेसन, शुभ विवाह समारोह, र नयाँ व्यवसाय शुभारम्भका लागि सटिक मुहूर्त गणना।'
    }
  },
  gallery: {
    EN: {
      title: 'Anthola Legacy Gallery | Luxury Portfolio & Visuals',
      description: 'Browse our curated premium visual portfolio showcasing luxury bridal fittings, custom boutique couture, organic agro commodities, and scenic travel journeys.'
    },
    NE: {
      title: 'एन्थोला ग्यालेरी | दृश्य संग्रह र ग्यालरी',
      description: 'हाम्रा उत्कृष्ट विवाह पोशाक, सिलाई कला, प्रिमियम खाद्यान्न प्याकेजिङ र मनमोहक यात्रा तथा साहसिक पर्यटनका केही जीवन्त झलकहरू।'
    }
  },
  contact: {
    EN: {
      title: 'Contact & Secure Booking Portal | Anthola Headquarters',
      description: 'Connect with our Mahendranagar office. Initiate a secure consultation, book flights, schedule wedding dress fittings, or arrange astrology sessions.'
    },
    NE: {
      title: 'सम्पर्क तथा बुकिङ केन्द्र | एन्थोला ग्रुप',
      description: 'हाम्रो महेन्द्रनगरको मुख्य कार्यालयमा सिधै सम्पर्क गर्नुहोस्। हवाइ टिकट खरिद, बुटिक फिटिङ, जग्गा अवलोकन वा कुण्डली परामर्शका लागि अहिले नै समय सुरक्षित गर्नुहोस्।'
    }
  }
};

export default function SEOManager({ activeSection, lang }: SEOManagerProps) {
  useEffect(() => {
    // Fallback to 'hero' if activeSection is not predefined
    const sectionKey = METADATA_MAP[activeSection] ? activeSection : 'hero';
    const metadata = METADATA_MAP[sectionKey][lang];

    // 1. Update Document Title
    document.title = metadata.title;

    // Helper to update or create meta tags
    const updateOrCreateMeta = (selector: string, attributeName: string, attributeValue: string, content: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard Meta Description
    updateOrCreateMeta('meta[name="description"]', 'name', 'description', metadata.description);

    // 3. Open Graph Meta Tags (For better Social Sharing previews on Facebook, LinkedIn, etc.)
    updateOrCreateMeta('meta[property="og:title"]', 'property', 'og:title', metadata.title);
    updateOrCreateMeta('meta[property="og:description"]', 'property', 'og:description', metadata.description);
    updateOrCreateMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    updateOrCreateMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Anthola Group');

    // 4. Twitter Card Meta Tags
    updateOrCreateMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    updateOrCreateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', metadata.title);
    updateOrCreateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metadata.description);

    // 5. Update html lang attribute dynamically
    document.documentElement.lang = lang.toLowerCase();

  }, [activeSection, lang]);

  return null; // This is a behavior-only helper component
}
