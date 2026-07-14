import React from 'react';
import { LEADERSHIP_TEAM } from '../data';
import { Linkedin, Mail, ShieldCheck, Heart } from 'lucide-react';

interface TeamSectionProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
}

export default function TeamSection({ lang, theme }: TeamSectionProps) {
  return (
    <section 
      id="team" 
      className={`py-24 relative overflow-hidden ${
        theme === 'dark' ? 'bg-[#0b1329]' : 'bg-slate-100'
      }`}
    >
      {/* Background decorations */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 mb-4 tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5 animate-pulse" />
            <span>{lang === 'EN' ? 'Corporate Guardians' : 'नेतृत्व र संरक्षक'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4 uppercase">
            {lang === 'EN' ? 'Our Visionary Leadership' : 'हाम्रो दूरदर्शी सञ्चालक टोली'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg font-light ${theme === 'dark' ? 'text-slate-400' : 'text-slate-650'}`}>
            {lang === 'EN'
              ? 'Governed by principles of absolute trust and ethical stewardship, our directors bring decades of combined Nepalese trading expertise.'
              : 'पूर्ण विश्वास र नैतिक व्यावसायिक सिद्धान्तद्वारा निर्देशित हाम्रो निर्देशक टोली, जसले नेपालको व्यापारिक क्षेत्रमा दशकौं लामो अनुभव वहन गर्दछ।'}
          </p>
        </div>

        {/* Leadership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {LEADERSHIP_TEAM.map((member, idx) => (
            <div
              key={member.name}
              className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl flex flex-col justify-between relative overflow-hidden group ${
                theme === 'dark'
                  ? 'liquid-glass border-white/5 hover:border-blue-500/15'
                  : 'liquid-glass-light border-slate-200 hover:border-blue-500/10 bg-white shadow-sm'
              }`}
              id={`team_card_${idx}`}
            >
              <div>
                {/* Photo frame with 3D scale overlay */}
                <div className="relative rounded-2xl overflow-hidden mb-6 aspect-square w-full">
                  <img
                    src={member.image}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Floating Social Icons Overlay on Hover */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        className="p-3 rounded-full bg-white text-slate-900 hover:scale-110 hover:bg-blue-600 hover:text-white transition-all shadow-md"
                        title="LinkedIn"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="p-3 rounded-full bg-white text-slate-900 hover:scale-110 hover:bg-blue-600 hover:text-white transition-all shadow-md"
                        title="Direct Email"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Director Name */}
                <h3 className="text-xl font-display font-black text-slate-100 dark:text-slate-200 mb-1">
                  {member.name}
                </h3>

                {/* Role Badge */}
                <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 block mb-4">
                  {lang === 'EN' ? member.role : member.nepaliRole}
                </span>

                {/* Director Bio */}
                <p className={`text-xs leading-relaxed mb-6 ${
                  theme === 'dark' ? 'text-slate-400' : 'text-slate-650'
                }`}>
                  {lang === 'EN' ? member.bio : member.nepaliBio}
                </p>
              </div>

              {/* Verified Badge */}
              <div className="flex items-center space-x-2 text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider border-t border-slate-800/10 pt-4">
                <Heart className="w-3.5 h-3.5 text-rose-500" />
                <span>{lang === 'EN' ? 'Verified Trustee' : 'प्रमाणित संरक्षक'}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
