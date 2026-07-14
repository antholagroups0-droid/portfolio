import React from 'react';
import { TESTIMONIALS } from '../data';
import { Star, Quote, MessageSquare } from 'lucide-react';

interface TestimonialsProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
}

export default function Testimonials({ lang, theme }: TestimonialsProps) {
  // Duplicate array to achieve seamless horizontal scrolling loop
  const duplicatedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section 
      id="testimonials" 
      className={`py-24 relative overflow-hidden ${
        theme === 'dark' ? 'bg-[#030712] text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      {/* Background decorations */}
      <div className="absolute left-0 bottom-0 w-80 h-80 rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-16">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 mb-4 tracking-widest uppercase">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{lang === 'EN' ? 'Client Trust reports' : 'ग्राहकका विश्वासिला अनुभव'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4 uppercase">
            {lang === 'EN' ? 'Loved By Leaders & Locals' : 'आदर र मायाको २५+ वर्ष'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg font-light ${theme === 'dark' ? 'text-slate-400' : 'text-slate-650'}`}>
            {lang === 'EN'
              ? 'Read the trusted feedback from prominent entrepreneurs, medical chiefs, and fashionistas across Sudurpaschim Nepal.'
              : 'सुदूरपश्चिमका उद्यमी, प्रतिष्ठित चिकित्सक र सन्तुष्ट ग्राहकहरूले व्यक्त गर्नुभएको केही अमूल्य प्रतिक्रियाहरू।'}
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Scroller Track */}
      <div className="relative w-full overflow-hidden py-4 flex flex-col justify-center">
        {/* Row 1 - Left to Right */}
        <div className="flex space-x-6 animate-[marquee_50s_linear_infinite] hover:[animation-play-state:paused] w-max select-none">
          {duplicatedTestimonials.map((item, idx) => (
            <div
              key={idx}
              className={`w-[320px] sm:w-[420px] p-8 rounded-3xl border relative flex flex-col justify-between shrink-0 ${
                theme === 'dark'
                  ? 'liquid-glass border-white/5 hover:border-blue-500/15'
                  : 'liquid-glass-light border-slate-200 hover:border-blue-500/10 shadow-sm'
              }`}
              id={`testi_card_${idx}`}
            >
              <div>
                {/* Upper Star rating & Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-blue-500/10 shrink-0" />
                </div>

                {/* Comment Text */}
                <p className={`text-xs sm:text-sm italic leading-relaxed mb-8 ${
                  theme === 'dark' ? 'text-slate-300 font-light' : 'text-slate-650'
                }`}>
                  "{lang === 'EN' ? item.comment : item.nepaliComment}"
                </p>
              </div>

              {/* Customer Author Row */}
              <div className="flex items-center space-x-4 border-t border-slate-800/20 pt-4 mt-auto">
                <img
                  src={item.avatar}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-500/20"
                />
                <div>
                  <h4 className="text-sm font-display font-bold text-slate-100 dark:text-slate-200">
                    {item.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase">
                    {lang === 'EN' ? item.role : item.nepaliRole} • <span className="text-cyan-400">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Styled Infinite Scrolling CSS Injector */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 12px));
          }
        }
      `}</style>

    </section>
  );
}
