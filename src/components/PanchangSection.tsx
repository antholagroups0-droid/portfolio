import React, { useState, useEffect, useRef } from 'react';
import { PANCHANG_AUSP_DATES_2026 } from '../data';
import { Calendar, Sun, Moon, Sparkles, Clock, Check, HelpCircle, Compass } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PanchangSectionProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
  setActiveSection: (section: string) => void;
  setSelectedDivisionForContact: (division: string) => void;
}

export default function PanchangSection({
  lang,
  setActiveSection,
  setSelectedDivisionForContact,
}: Omit<PanchangSectionProps, 'theme'>) {
  const [selectedEvent, setSelectedEvent] = useState<any>(PANCHANG_AUSP_DATES_2026[0]);
  const [activeMonth, setActiveMonth] = useState<number>(0); // 0 = Shrawan, 1 = Bhadra, 2 = Ashwin, etc.
  const sectionRef = useRef<HTMLDivElement>(null);

  const panchangMonths = [
    { name: 'Shrawan (July/Aug)', nep: 'श्रावण' },
    { name: 'Bhadra (Aug/Sept)', nep: 'भाद्र' },
    { name: 'Ashwin (Sept/Oct)', nep: 'आश्विन' },
    { name: 'Kartik (Oct/Nov)', nep: 'कार्तिक' },
    { name: 'Mangsir (Nov/Dec)', nep: 'मार्गशीर्ष' },
  ];

  const handleBookVastu = () => {
    setSelectedDivisionForContact('Jyotishi Services');
    setActiveSection('contact');
    setTimeout(() => {
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left board slide-in
      gsap.fromTo('#panchang_astro_board', 
        { opacity: 0, x: -60 },
        {
          scrollTrigger: {
            trigger: '#panchang',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out'
        }
      );

      // Right list slide-in
      gsap.fromTo('#panchang_calendar_list', 
        { opacity: 0, x: 60 },
        {
          scrollTrigger: {
            trigger: '#panchang',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out'
        }
      );
    }, sectionRef);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 2100);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section 
      id="panchang" 
      ref={sectionRef}
      className="py-24 relative overflow-hidden bg-slate-50 text-slate-900"
    >
      {/* Background Cosmic Grid / Stars Visual Overlay */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none bg-[radial-gradient(#2563eb_0.8px,transparent_0.8px)] [background-size:20px_20px]" />
      <div className="absolute left-10 top-1/4 w-72 h-72 rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 mb-4 tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{lang === 'EN' ? 'Vedic Astrology Alignment' : 'वैदिक पञ्चाङ्ग र काल गणना'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4 uppercase text-slate-900">
            {lang === 'EN' ? 'Nepali Panchang & Auspicious Dates' : 'शुभ मुहूर्त तथा नेपाली पञ्चाङ्ग'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-red-600 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg font-light text-slate-700">
            {lang === 'EN'
              ? 'Calculate perfect astrological alignment for real estate registrations, wedding events, business expansion launches, and major regional festivals.'
              : 'नयाँ घरजग्गा रजिष्ट्रेसन, विवाह समारोह, व्यवसाय शुभारम्भ र मुख्य धार्मिक चाडपर्वहरूका लागि शास्त्रीय र ज्योतिषीय दृष्टिले सटिक शुभ मुहूर्तको गणना।'}
          </p>
        </div>

        {/* Dynamic Astro Indicators Bento Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left panel: Astro Status Board (Vedic Insights) */}
          <div className="lg:col-span-4 p-8 rounded-3xl border border-slate-200 bg-white flex flex-col justify-between shadow-sm" id="panchang_astro_board">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 block mb-4">
                {lang === 'EN' ? 'Vedic Cosmic Coordinates' : 'वैदिक ग्रह स्थिति र संवत्सर'}
              </span>

              <h3 className="text-xl font-display font-bold mb-6 text-slate-900">
                {lang === 'EN' ? 'Current Astrological Transit' : 'वर्तमान ग्रह नक्षत्र गोचर फल'}
              </h3>

              <div className="space-y-4">
                <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-slate-50 border border-slate-150">
                  <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-500">{lang === 'EN' ? 'Sun Position' : 'सूर्य गोचर'}</span>
                    <span className="text-xs font-semibold text-slate-900">Shrawan Shukla - Rashi Mithuna</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-slate-50 border border-slate-150">
                  <Moon className="w-4 h-4 text-cyan-500 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-500">{lang === 'EN' ? 'Lunar Cycle (Tithi)' : 'चन्द्र तिथि'}</span>
                    <span className="text-xs font-semibold text-slate-900">Dwitiya Shuklapaksha</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-slate-50 border border-slate-150">
                  <Compass className="w-4 h-4 text-emerald-500 shrink-0 animate-spin-slow" />
                  <div>
                    <span className="block text-[10px] text-slate-500">{lang === 'EN' ? 'Nepali Era' : 'नेपाल सम्वत / विक्रम संवत्'}</span>
                    <span className="text-xs font-semibold text-slate-900">Vikram Sambat 2083 BS</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-150">
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {lang === 'EN'
                  ? 'Vastu errors can manifest as property loss. Sync your structural property registrations with Vastu Muhurats.'
                  : 'वास्तु दोषले घरजग्गा र सम्पत्तिमा बाधा पुऱ्याउन सक्छ। घरजग्गा खरिद वा नयाँ गृह प्रवेश गर्दा वास्तु मुहूर्त अनुकूल गर्नुहोस्।'}
              </p>
              <button
                onClick={handleBookVastu}
                className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-sans font-bold text-xs rounded-xl shadow-lg shadow-amber-500/10 flex items-center justify-center space-x-1.5 transition-transform hover:scale-102"
              >
                <span>{lang === 'EN' ? 'Consult Vastu Acharya' : 'वास्तु आचार्यसँग परामर्श'}</span>
              </button>
            </div>
          </div>

          {/* Right panel: Auspicious Dates Interactive Calendar List */}
          <div className="lg:col-span-8 p-8 rounded-3xl border border-slate-200 bg-white shadow-sm" id="panchang_calendar_list">
            
            {/* Interactive Month Switcher Tabs */}
            <div className="flex items-center space-x-2 pb-4 border-b border-slate-200 overflow-x-auto no-scrollbar mb-8">
              {panchangMonths.map((m, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveMonth(idx);
                    setSelectedEvent(PANCHANG_AUSP_DATES_2026[idx] || PANCHANG_AUSP_DATES_2026[0]);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                    activeMonth === idx
                      ? 'bg-amber-500/10 border border-amber-500/30 text-amber-700'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {lang === 'EN' ? m.name : m.nep}
                </button>
              ))}
            </div>

            {/* Selected Date Auspicious Details Panel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Column: Selector list */}
              <div className="space-y-3.5">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
                  {lang === 'EN' ? 'Auspicious Days Scheduled' : 'शुभ मुहूर्त र पर्वहरू'}
                </span>

                {PANCHANG_AUSP_DATES_2026.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setSelectedEvent(item);
                      setActiveMonth(idx);
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${
                      selectedEvent.event === item.event
                        ? 'bg-gradient-to-r from-amber-500/10 to-transparent border-amber-500/30 text-amber-700 scale-[1.02]'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="block text-[10px] text-slate-500 font-display font-medium mb-1">{item.date}</span>
                    <span className="text-sm font-bold block text-slate-900">{item.event}</span>
                  </div>
                ))}
              </div>

              {/* Right Column: Detailed Cosmic Breakdown card */}
              <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3.5 border-b border-amber-500/10 mb-5">
                    <span className="text-xs font-display font-black text-amber-600 uppercase tracking-widest flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1.5 text-amber-600" />
                      <span>{lang === 'EN' ? 'Auspicious Time' : 'उत्तम शुभ समय'}</span>
                    </span>
                    <span className="text-[10px] bg-amber-500/10 text-amber-700 px-2 py-0.5 rounded-full border border-amber-500/15 font-bold">
                      Tithi {selectedEvent.tithi}
                    </span>
                  </div>

                  <h4 className="text-lg font-display font-black text-slate-900 mb-4 uppercase">
                    {selectedEvent.event}
                  </h4>

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-white border border-amber-500/10">
                      <span className="block text-[10px] text-slate-500 mb-0.5">{lang === 'EN' ? 'Auspicious Hour' : 'उत्तम साइत / घडी'}</span>
                      <span className="text-xs font-semibold text-amber-600">{selectedEvent.subhaMuhurat}</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white border border-amber-500/10">
                      <span className="block text-[10px] text-slate-500 mb-0.5">{lang === 'EN' ? 'Recommended Purpose' : 'उत्तम फल कार्य र विधि'}</span>
                      <span className="text-xs font-medium text-slate-700">{selectedEvent.purpose}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-[11px] text-slate-500 font-medium pt-4 border-t border-amber-500/10">
                  <span className="flex items-center">
                    <Check className="w-3.5 h-3.5 text-emerald-600 mr-1 shrink-0" />
                    <span>{lang === 'EN' ? 'Verified by Nepal Panchang Committee' : 'पञ्चाङ्ग निर्णायक समिति अनुकूल'}</span>
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
