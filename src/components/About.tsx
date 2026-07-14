import React, { useState, useEffect, useRef } from 'react';
import { TIMELINE_MILESTONES, CORE_VALUES } from '../data';
import { ShieldCheck, Award, Crown, Heart, Lightbulb, Users, Calendar, Landmark } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
}

// Icon Mapping helper
const iconMap: Record<string, React.ComponentType<any>> = {
  ShieldCheck,
  Award,
  Crown,
  Heart,
  Lightbulb,
  Users
};

export default function About({ lang }: AboutProps) {
  const [hoveredMilestone, setHoveredMilestone] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline items slide in from left/fade in
      gsap.fromTo('.timeline-item-trigger', 
        { opacity: 0, x: -50 },
        {
          scrollTrigger: {
            trigger: '#about-timeline-section',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
          opacity: 1,
          x: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out'
        }
      );

      // Core value cards pop up
      gsap.fromTo('.value-card-trigger',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: {
            trigger: '#about-values-section',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'back.out(1.4)'
        }
      );
    }, containerRef);

    // Refresh scroll triggers after the loader finishes (loader takes 1800ms)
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
      id="about" 
      ref={containerRef}
      className="py-24 relative overflow-hidden bg-transparent text-slate-900"
    >
      {/* Decorative Blur Orbs */}
      <div className="absolute right-0 top-1/4 w-80 h-80 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600 mb-4 tracking-widest uppercase">
            <Landmark className="w-3.5 h-3.5 text-blue-600" />
            <span>{lang === 'EN' ? 'Legacy of Distinction' : 'विरासत र उत्कृष्टता'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4 uppercase text-slate-900">
            {lang === 'EN' ? 'Our Story & Purpose' : 'हाम्रो कथा र उद्देश्य'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg font-light text-slate-700">
            {lang === 'EN'
              ? 'Anthola Group was founded with a single mission: to create regional abundance by delivering high-fidelity, trusted business services across vital industries of Nepal.'
              : 'एन्थोला ग्रुपको स्थापना एउटै संकल्पका साथ भएको हो: नेपालका विभिन्न महत्वपूर्ण क्षेत्रहरूमा उच्च गुणस्तरीय र विश्वसनीय सेवा प्रदान गरी क्षेत्रीय समृद्धिको सिर्जना गर्नु।'}
          </p>
        </div>

        {/* 1. Interactive Timeline Journey */}
        <div className="mb-28" id="about-timeline-section">
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-center mb-16 uppercase tracking-tight flex items-center justify-center space-x-3 text-slate-900">
            <Calendar className="w-6 h-6 text-blue-600" />
            <span>{lang === 'EN' ? 'The Anthola Journey' : 'एन्थोलाको गौरवशाली यात्रा'}</span>
          </h3>

          <div className="relative border-l-2 border-dashed border-slate-300 max-w-3xl mx-auto pl-6 sm:pl-10 space-y-12">
            {TIMELINE_MILESTONES.map((milestone, idx) => (
              <div 
                key={milestone.year}
                onMouseEnter={() => setHoveredMilestone(idx)}
                onMouseLeave={() => setHoveredMilestone(null)}
                className={`relative group transition-all duration-300 timeline-item-trigger ${
                  hoveredMilestone === idx ? 'scale-[1.01]' : 'opacity-85'
                }`}
                id={`milestone_${milestone.year}`}
              >
                {/* Timeline Dot with Year Badge */}
                <div className={`absolute -left-[35px] sm:-left-[51px] w-6 h-6 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                  hoveredMilestone === idx 
                    ? 'bg-blue-600 border-blue-400 scale-125 shadow-lg shadow-blue-500/40' 
                    : 'bg-white border-slate-300'
                }`}>
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>

                {/* Glass Timeline Card */}
                <div className="p-6 sm:p-8 rounded-2xl border transition-all duration-300 shadow-md bg-white/70 border-slate-200/80 hover:border-blue-500/30 relative overflow-hidden glass-reflection">
                  {/* Glowing background hint */}
                  <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-[40px] opacity-10 pointer-events-none transition-transform duration-300 ${
                    idx % 2 === 0 ? 'bg-cyan-400' : 'bg-blue-600'
                  }`} />

                  {/* Year Tag */}
                  <div className="text-xs font-bold font-display text-blue-600 uppercase tracking-widest mb-1.5">
                    {milestone.year}
                  </div>

                  <h4 className="text-xl sm:text-2xl font-display font-extrabold mb-3 text-slate-900 text-shimmer">
                    {lang === 'EN' ? milestone.title : milestone.nepaliTitle}
                  </h4>

                  <p className="text-sm leading-relaxed text-slate-650">
                    {lang === 'EN' ? milestone.description : milestone.nepaliDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Core Corporate Values Grid */}
        <div id="about-values-section">
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-center mb-16 uppercase tracking-tight text-slate-900">
            {lang === 'EN' ? 'Our Core Pillars & Values' : 'हाम्रा मुख्य सिद्धान्त र मूल्यहरू'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {CORE_VALUES.map((val) => {
              const IconComp = iconMap[val.icon] || ShieldCheck;
              return (
                <div
                  key={val.title}
                  className="p-8 rounded-3xl border transition-all duration-300 hover:translate-y-[-6px] shadow-sm flex flex-col items-start relative overflow-hidden group bg-white/80 border-slate-250 hover:border-blue-500/15 value-card-trigger"
                  id={`value_card_${val.title.toLowerCase().replace(/\s+/g, '_')}`}
                >
                  {/* Floating Glowing Aura on Hover */}
                  <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-blue-500/5 blur-[30px] group-hover:bg-cyan-500/10 transition-colors" />

                  {/* Icon Frame */}
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-blue-600/10 to-cyan-500/10 border border-blue-500/10 text-cyan-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h4 className="text-lg sm:text-xl font-display font-extrabold mb-3 group-hover:text-cyan-600 transition-colors text-slate-900">
                    {lang === 'EN' ? val.title : val.nepaliTitle}
                  </h4>

                  <p className="text-sm leading-relaxed text-slate-650">
                    {lang === 'EN' ? val.description : val.nepaliDescription}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
