import React, { useState, useEffect, useRef } from 'react';
import { BUSINESS_DIVISIONS } from '../data';
import { BusinessDivision } from '../types';
import { 
  Plane, Sparkles, Scissors, Shirt, Building2, Package, Leaf, 
  Apple, Moon, Calendar, Wheat, Key, Search, ArrowUpRight, 
  X, CheckCircle2, ChevronRight, Send, Compass 
} from 'lucide-react';
import { gsap } from 'gsap';

interface DivisionsProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  setActiveSection: (section: string) => void;
  setSelectedDivisionForContact: (division: string) => void;
}

// Map database strings to actual Lucide components
const iconMap: Record<string, React.ComponentType<any>> = {
  Plane,
  Sparkles,
  Scissors,
  Shirt,
  Building2,
  Package,
  Leaf,
  Apple,
  Moon,
  Calendar,
  Wheat,
  Key
};

export default function Divisions({
  lang,
  theme,
  searchTerm,
  setSearchTerm,
  setActiveSection,
  setSelectedDivisionForContact,
}: DivisionsProps) {
  const [selectedDivision, setSelectedDivision] = useState<BusinessDivision | null>(null);
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'RETAIL' | 'COMMERCE' | 'TRADITIONAL' | 'SERVICE'>('ALL');
  const gridRef = useRef<HTMLDivElement>(null);

  // Categorize divisions for enhanced filtering
  const getCategory = (id: string) => {
    if (['travel', 'realestate', 'rentals'].includes(id)) return 'SERVICE';
    if (['wedding', 'boutique', 'ready-wear'].includes(id)) return 'RETAIL';
    if (['unilever', 'patanjali', 'dryfruits'].includes(id)) return 'COMMERCE';
    if (['jyotishi', 'panchang', 'grains'].includes(id)) return 'TRADITIONAL';
    return 'SERVICE';
  };

  const categories = [
    { id: 'ALL', label: lang === 'EN' ? 'All Businesses' : 'सबै व्यवसायहरू' },
    { id: 'RETAIL', label: lang === 'EN' ? 'Fashion & Couture' : 'फेसन तथा बुटिक' },
    { id: 'COMMERCE', label: lang === 'EN' ? 'Brands & Commodities' : 'ब्रान्ड र खाद्यान्न' },
    { id: 'TRADITIONAL', label: lang === 'EN' ? 'Heritage & Astro' : 'परम्परा र ज्योतिष' },
    { id: 'SERVICE', label: lang === 'EN' ? 'Real Estate & Services' : 'जग्गा र सेवाहरू' },
  ];

  const filteredDivisions = BUSINESS_DIVISIONS.filter((div) => {
    const matchesSearch = 
      div.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      div.nepaliName.includes(searchTerm) ||
      div.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      div.nepaliDescription.includes(searchTerm);

    if (activeCategory === 'ALL') return matchesSearch;
    return matchesSearch && getCategory(div.id) === activeCategory;
  });

  // Stagger entry animation for divisions on filter changes
  useEffect(() => {
    if (!gridRef.current) return;
    
    // Animate grid cards
    const cards = gridRef.current.children;
    if (cards.length > 0) {
      gsap.killTweensOf(cards);
      gsap.fromTo(cards, 
        { opacity: 0, y: 30, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.5, 
          stagger: 0.06, 
          ease: 'power2.out',
          clearProps: 'transform,scale,opacity'
        }
      );
    }
  }, [filteredDivisions.length, activeCategory, searchTerm]);

  const handleInquireNow = (div: BusinessDivision) => {
    setSelectedDivisionForContact(div.name);
    setSelectedDivision(null);
    setActiveSection('contact');
    setTimeout(() => {
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <section 
      id="divisions" 
      className="py-24 relative overflow-hidden bg-transparent text-slate-900"
    >
      {/* Decorative Aurora background glow */}
      <div className="absolute left-1/4 top-1/2 w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute right-1/4 top-1/3 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none animate-pulse-slow" />

      {/* Animated Airplane Flying Overlay when travel is selected or hovered */}
      <div className="absolute top-10 w-full overflow-hidden pointer-events-none">
        <div className="animate-float-1 inline-flex items-center space-x-2 text-cyan-600/10 transform translate-x-[-200px] translate-y-[20px] scale-110">
          <Plane className="w-20 h-20 rotate-45" />
          <span className="font-display font-bold tracking-widest text-xs">FLY ANTHOLA AIRWAYS</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-600 mb-4 tracking-widest uppercase">
            <Compass className="w-3.5 h-3.5 text-cyan-600 animate-spin-slow" />
            <span>{lang === 'EN' ? 'Multisector Conglomerate' : 'बहुआयामिक व्यवसायहरू'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4 uppercase text-slate-900">
            {lang === 'EN' ? 'Our Business Verticals' : 'हाम्रा १२ व्यापारिक शाखाहरू'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg font-light text-slate-700">
            {lang === 'EN'
              ? 'Anthola Group holds absolute market leadership across kalyan-centric verticals, from travel facilitation to high-quality couture, regional properties, and FMCG trading.'
              : 'एन्थोला ग्रुपले कञ्चनपुरमा विश्वसनीय हवाई टिकट, फेसन बुटिक, घरजग्गा विकास, आयुर्वेदिक प्रवर्द्धन र खाद्यान्न व्यवस्थापनमा बलियो नेतृत्व वहन गर्दछ।'}
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12" id="division_category_filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25 scale-105'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Live Search Alert if empty */}
        {filteredDivisions.length === 0 && (
          <div className="text-center py-12 bg-white/70 backdrop-blur border border-slate-200 rounded-3xl max-w-md mx-auto">
            <p className="text-slate-600 mb-2">{lang === 'EN' ? 'No businesses match your keyword.' : 'कुनै व्यवसाय फेला परेन।'}</p>
            <button 
              onClick={() => setSearchTerm('')} 
              className="text-xs font-bold text-blue-600 underline hover:text-blue-500"
            >
              {lang === 'EN' ? 'Reset search filter' : 'पुनः खोज्नुहोस्'}
            </button>
          </div>
        )}

        {/* Divisions Cards Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDivisions.map((div, idx) => {
            const IconComponent = iconMap[div.icon] || Sparkles;
            return (
              <div
                key={div.id}
                onClick={() => setSelectedDivision(div)}
                className="group rounded-3xl border border-slate-200/80 bg-white/85 backdrop-blur-md transition-all duration-300 hover:translate-y-[-8px] hover:shadow-xl hover:border-blue-500/20 cursor-pointer overflow-hidden flex flex-col justify-between relative shadow-sm"
                id={`div_card_${div.id}`}
              >
                {/* Visual Glass Shimmer Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />

                {/* Top Corner Radial light splash */}
                <div className={`absolute -right-16 -top-16 w-32 h-32 rounded-full blur-2xl opacity-15 group-hover:opacity-25 transition-opacity bg-gradient-to-br ${div.bgGradient}`} />

                {/* Card Content Header */}
                <div className="p-8">
                  {/* Badge & Icon Row */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-500/10 text-blue-700 px-3 py-1 rounded-full border border-blue-500/15">
                      {div.badge}
                    </span>
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 border border-slate-200 text-blue-600 group-hover:scale-110 group-hover:text-cyan-600 transition-all duration-300 shadow-inner">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Division Title */}
                  <h3 className="text-xl sm:text-2xl font-display font-black tracking-tight mb-3 text-slate-900">
                    <span className="block">{lang === 'EN' ? div.name : div.nepaliName}</span>
                  </h3>

                  {/* Summary Text */}
                  <p className="text-xs leading-relaxed line-clamp-3 mb-6 text-slate-700">
                    {lang === 'EN' ? div.description : div.nepaliDescription}
                  </p>

                  {/* Bullet Services Preview (Top 3) */}
                  <ul className="space-y-2 mb-4">
                    {(lang === 'EN' ? div.services : div.nepaliServices).slice(0, 3).map((srv, i) => (
                      <li key={i} className="flex items-center text-[11px] text-slate-600 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mr-2 shrink-0" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Bottom Anchor */}
                <div className="px-8 py-4 border-t border-slate-150 bg-slate-50/80 text-slate-600 group-hover:text-blue-600 group-hover:bg-slate-50 transition-colors flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider uppercase">
                    {lang === 'EN' ? 'View Full Services' : 'विस्तृत सेवाहरू हेर्नुहोस्'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Detailed Division Interactive Overlay / Modal */}
        {selectedDivision && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
            <div className={`w-full max-w-2xl rounded-3xl border overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-300 ${
              theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-350'
            }`}>
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedDivision(null)}
                className={`absolute top-5 right-5 p-2 rounded-full border transition-transform hover:scale-105 z-10 ${
                  theme === 'dark'
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
                id="modal_close_btn"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Visual Splash Header */}
              <div className={`h-24 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 p-8 flex items-end relative overflow-hidden`}>
                <div className="absolute right-0 bottom-0 translate-x-[20px] translate-y-[20px] scale-150 opacity-10 text-white">
                  {React.createElement(iconMap[selectedDivision.icon] || Sparkles, { className: "w-28 h-28" })}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-500/10 text-cyan-400 px-3 py-1 rounded-full border border-blue-500/15">
                  {selectedDivision.badge}
                </span>
              </div>

              {/* Modal Inner Scroll Area */}
              <div className="p-8 max-h-[70vh] overflow-y-auto no-scrollbar">
                
                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-display font-black tracking-tight mb-4 flex items-center">
                  <span className="p-2 rounded-xl bg-gradient-to-br from-blue-600/10 to-cyan-500/10 text-cyan-400 border border-blue-500/10 mr-3">
                    {React.createElement(iconMap[selectedDivision.icon] || Sparkles, { className: "w-5 h-5" })}
                  </span>
                  <span>{lang === 'EN' ? selectedDivision.name : selectedDivision.nepaliName}</span>
                </h3>

                {/* Description */}
                <p className={`text-sm leading-relaxed mb-6 ${
                  theme === 'dark' ? 'text-slate-350' : 'text-slate-650'
                }`}>
                  {lang === 'EN' ? selectedDivision.description : selectedDivision.nepaliDescription}
                </p>

                {/* Highlights section if available */}
                {selectedDivision.highlights && (
                  <div className="mb-6 p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-cyan-400 mb-2">
                      {lang === 'EN' ? 'Key Division Highlights' : 'शाखाका विशेषताहरू'}
                    </span>
                    <ul className="space-y-1.5">
                      {(lang === 'EN' ? selectedDivision.highlights : selectedDivision.nepaliHighlights)?.map((hl, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-center">
                          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2 shrink-0 animate-ping" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Sub-Services Bullets list */}
                <div className="mb-8">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                    {lang === 'EN' ? 'Complete Specialized Offerings' : 'सम्पूर्ण विशिष्ट सेवाहरू'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(lang === 'EN' ? selectedDivision.services : selectedDivision.nepaliServices).map((srv, i) => (
                      <div key={i} className={`p-3 rounded-xl border flex items-center space-x-3 transition-colors ${
                        theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="text-xs font-medium text-slate-300">{srv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Booking Call To Action */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-blue-600/10 via-cyan-500/5 to-slate-950 border border-blue-500/15">
                  <div>
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400">
                      {lang === 'EN' ? 'Secure an Appointment' : 'अफ्नो सिट सुरक्षित गर्नुहोस्'}
                    </span>
                    <span className="text-xs text-slate-300">
                      {lang === 'EN' ? 'Ready to work with us?' : 'हामीसँग जोडिन तयार हुनुहुन्छ?'}
                    </span>
                  </div>
                  <button
                    onClick={() => handleInquireNow(selectedDivision)}
                    className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-sans font-bold text-xs rounded-xl flex items-center justify-center space-x-2 transition-transform hover:scale-105 active:scale-95"
                    id="modal_inquire_btn"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{lang === 'EN' ? 'Inquire / Book Now' : 'अहिले नै सोधपुछ गर्नुहोस'}</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
