import React, { useEffect, useRef } from 'react';
import { 
  ShieldCheck, Wallet, Users, Zap, Heart, Layers, MapPin, 
  Crown, CheckCircle 
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FeaturesProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
}

export default function Features({ lang }: Omit<FeaturesProps, 'theme'>) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.feature-card-trigger', 
        { opacity: 0, y: 45 },
        {
          scrollTrigger: {
            trigger: '#features',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: 'back.out(1.3)'
        }
      );
    }, containerRef);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 2100);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  const list = [
    {
      title: lang === 'EN' ? 'Trusted Since Years' : 'दशकौंदेखि विश्वासिलो',
      desc: lang === 'EN' ? 'For over 20 years, Anthola Group has consistently honored commitments, establishing premier corporate credibility in Sudurpaschim.' : 'विगत २० वर्षभन्दा बढी समयदेखि एन्थोला ग्रुपले प्रत्येक प्रतिबद्धता पूरा गर्दै सुदूरपश्चिम क्षेत्रमा उत्कृष्ट व्यावसायिक विश्वसनीयता स्थापना गरेको छ।',
      icon: ShieldCheck,
      color: 'text-blue-600'
    },
    {
      title: lang === 'EN' ? 'Affordable Pricing' : 'उचित मूल्य निर्धारण',
      desc: lang === 'EN' ? 'We calibrate our services—from luxury couture rentals to bulk agricultural grains—to align perfectly with reasonable local pricing structure.' : 'हामी हाम्रा सम्पूर्ण सेवाहरू (विलासी पहिरन भाडादेखि ठूला खाद्यान्न आपूर्तिसम्म) लाई स्थानीय स्तर अनुकूल आकर्षक र उचित मूल्यमा उपलब्ध गराउँछौं।',
      icon: Wallet,
      color: 'text-emerald-600'
    },
    {
      title: lang === 'EN' ? 'Professional Team' : 'अनुभवी तथा दक्ष टोली',
      desc: lang === 'EN' ? 'Experienced astrologer acharyas, master tailors, certified flight ticketing consultants, and real estate specialists unified under one roof.' : 'हाम्रो टोलीमा अनुभवी ज्योतिष आचार्य, मास्टर बुटिक डिजाइनर, हवाई टिकट सल्लाहकार र जग्गा व्यवस्थापन विशेषज्ञहरू सम्मिलित छन्।',
      icon: Users,
      color: 'text-cyan-650'
    },
    {
      title: lang === 'EN' ? 'Reliable Service' : 'भरपर्दो र सुरक्षित सेवा',
      desc: lang === 'EN' ? 'Active 24/7 client coordination desks, reliable vehicles maintenance checks, and 100% legal, clean land title guarantees.' : 'चौबीसै घण्टा सहायता कक्ष, नियमित रूपमा मर्मत गरिएका सुरक्षित गाडीहरू र १००% कानुनी झन्झटरहित दर्ता ग्यारेन्टी।',
      icon: Zap,
      color: 'text-amber-600'
    },
    {
      title: lang === 'EN' ? 'Customer Satisfaction' : 'उत्कृष्ट ग्राहक सन्तुष्टि',
      desc: lang === 'EN' ? 'Highly positive local reviews and lifetime customer retention rate. Every single client is supported as a valued corporate partner.' : 'कञ्चनपुरमा निरन्तर उत्कृष्ट प्रतिक्रिया र सन्तुष्टि। प्रत्येक ग्राहकलाई हामी हाम्रो अमूल्य व्यावसायिक साझेदारको रूपमा सेवा गर्दछौं।',
      icon: Heart,
      color: 'text-rose-650'
    },
    {
      title: lang === 'EN' ? 'Multiple Businesses' : 'बहुआयामिक सेवाहरू',
      desc: lang === 'EN' ? 'A total of 12 robust verticals ranging from travel booking to Vedic almanacs, providing integrated multi-service leverage.' : 'हवाई टिकट बुकिङदेखि वैदिक पञ्चाङ्ग र कुण्डली मिलानसम्मका १२ सशक्त शाखाहरू, जसले बहुआयामिक सेवाहरू एउटै छानोमुनि उपलब्ध गराउँछन्।',
      icon: Layers,
      color: 'text-purple-600'
    },
    {
      title: lang === 'EN' ? 'Local Expertise' : 'स्थानीय भौगोलिक ज्ञान',
      desc: lang === 'EN' ? 'Deep-rooted familiarity with Kanchanpur property values, Nepali Panchang timelines, and region-specific trading landscapes.' : 'कञ्चनपुरको माटो, जग्गाको मूल्य, परम्परागत नेपाली पञ्चाङ्ग र सुदूरपश्चिम क्षेत्रको व्यापारिक वातावरणको सटिक भौगोलिक ज्ञान।',
      icon: MapPin,
      color: 'text-red-600'
    },
    {
      title: lang === 'EN' ? 'Premium Quality' : 'उच्चतम गुणस्तर मापदण्ड',
      desc: lang === 'EN' ? 'Strict food grading, authentic imported fabrics, original Unilever products, and direct corporate guarantees.' : 'कडा खाद्यान्न वर्गीकरण, वास्तविक आयातित कपडाहरू, मौलिक युनिलिभर सामानहरू र सिधै कर्पोरेट ग्यारेन्टीका साथ गुणस्तर सुनिश्चितता।',
      icon: Crown,
      color: 'text-amber-600'
    }
  ];

  return (
    <section 
      id="features" 
      ref={containerRef}
      className="py-24 relative overflow-hidden bg-white text-slate-900"
    >
      {/* Decorative glows */}
      <div className="absolute right-1/4 bottom-10 w-96 h-96 rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600 mb-4 tracking-widest uppercase">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>{lang === 'EN' ? 'Why Choose Anthola' : 'हाम्रो सबल पक्ष'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4 uppercase text-slate-900">
            {lang === 'EN' ? 'Our Unfair Advantage' : 'हाम्रो उत्कृष्टता र सबलता'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg font-light text-slate-700">
            {lang === 'EN'
              ? 'We have combined local integrity with global execution standards to earn absolute leadership status in Nepal across multiple business fields.'
              : 'हामीले स्थानीय इमानदारिता र विश्वव्यापी कार्य क्षमतालाई एकीकृत गर्दै सुदूरपश्चिम नेपालकै अग्रणी व्यवसायिक समूह बन्न सफल भएका छौं।'}
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {list.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl border border-slate-200 transition-all duration-300 hover:scale-[1.03] group relative overflow-hidden bg-white hover:border-blue-500/25 shadow-sm feature-card-trigger"
                id={`feature_card_${idx}`}
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-600 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Icon Wrapper */}
                <div className={`p-3 rounded-2xl bg-slate-50 border border-slate-150 inline-block mb-6 shadow-inner transition-transform group-hover:scale-115 ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Title */}
                <h4 className="text-lg font-display font-extrabold mb-3 text-slate-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h4>

                {/* Description */}
                <p className="text-xs leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
