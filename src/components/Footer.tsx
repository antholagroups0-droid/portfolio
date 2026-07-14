import React, { useState } from 'react';
import { Rocket, Linkedin, Facebook, Twitter, Instagram, Send, Landmark, ShieldCheck } from 'lucide-react';

interface FooterProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
  setActiveSection: (section: string) => void;
}

export default function Footer({ lang, theme, setActiveSection }: FooterProps) {
  const [email, setEmail] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [rocketLaunching, setRocketLaunching] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMsg(data.message);
        setEmail('');
      } else {
        setErrorMsg(data.error || 'Subscription failed. Please write again.');
      }
    } catch (err) {
      setErrorMsg('Subscription network down.');
    } finally {
      setLoading(false);
    }
  };

  const handleScrollToTop = () => {
    setRocketLaunching(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setRocketLaunching(false);
    }, 1500);
  };

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className={`relative overflow-hidden pt-12 ${
      theme === 'dark' ? 'bg-[#020617] text-slate-300' : 'bg-slate-900 text-slate-100'
    }`}>
      
      {/* 1. Animated SVG Wave Header overlay */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] transform rotate-180"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill={theme === 'dark' ? '#090d1f' : '#f1f5f9'}
            className="opacity-30"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Col 1: Brand Info (4/12 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleScrollToTop()}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg">
                <Landmark className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tight text-white">
                  ANTHOLA GROUP
                </span>
                <span className="block font-sans text-[10px] uppercase tracking-widest text-cyan-400 font-semibold -mt-1">
                  {lang === 'EN' ? 'Corporate Standard' : 'विरासत र विश्वास'}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
              {lang === 'EN'
                ? 'Building absolute commercial trust and multi-vertical excellence in Kanchanpur, Sudurpaschim Nepal. Dedicated to regional abundance and modern commerce.'
                : 'कञ्चनपुरमा व्यावसायिक पारदर्शिता, विश्वसनीयता र १२ प्रिमियम शाखाहरू मार्फत उत्कृष्ट सेवा दिँदै सुदूरपश्चिम नेपालकै गौरव र समृद्धिको सारथी।'}
            </p>

            {/* Social Icons row */}
            <div className="flex items-center space-x-4">
              <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-blue-600 hover:text-white transition-colors text-slate-300" title="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-blue-600 hover:text-white transition-colors text-slate-300" title="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-blue-600 hover:text-white transition-colors text-slate-300" title="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-blue-600 hover:text-white transition-colors text-slate-300" title="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Business Verticals Quick Links (3/12 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-display font-bold uppercase tracking-wider text-white mb-6">
              {lang === 'EN' ? 'Primary Verticals' : 'मुख्य शाखाहरू'}
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => handleLinkClick('divisions')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Tours & Travel' : 'टूर तथा ट्राभल'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('divisions')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Wedding Couture' : 'शुभ विवाह पहिरन'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('divisions')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Real Estate' : 'घरजग्गा व्यवसाय'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('divisions')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Astro & Jyotish' : 'ज्योतिष तथा वास्तु'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('divisions')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Retail Grains & Trading' : 'खाद्यान्न तथा आपूर्ति'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation (2/12 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-display font-bold uppercase tracking-wider text-white mb-6">
              {lang === 'EN' ? 'Corporation' : 'संगठन'}
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => handleLinkClick('hero')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Portal Home' : 'गृहपृष्ठ'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('about')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Milestones' : 'हाम्रो विकास गाथा'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('panchang')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Nepali Patro' : 'शुभ साइतहरू'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('gallery')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Gallery Feed' : 'ग्यालेरी फिड'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('contact')} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {lang === 'EN' ? 'Connect Desk' : 'सम्पर्क केन्द्र'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Premium Newsletter Form (3/12 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-sm font-display font-bold uppercase tracking-wider text-white mb-2">
              {lang === 'EN' ? 'Executive circular' : 'अनुसन्धान र समाचार'}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              {lang === 'EN'
                ? 'Subscribe to receive certified quarterly investment briefings and Panchang calendars.'
                : 'एन्थोलाको त्रैमासिक व्यावसायिक अनुसन्धान र महत्वपूर्ण पञ्चाङ्ग साइत फिड निःशुल्क इमेलमा पाउनुहोस्।'}
            </p>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col space-y-2" id="footer_newsletter_form">
              <div className="relative flex items-center">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all pl-4 pr-10"
                  id="newsletter_email_input"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-2 p-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 text-white transition-colors"
                  id="newsletter_submit_btn"
                >
                  <Send className="w-3 h-3" />
                </button>
              </div>

              {successMsg && (
                <span className="text-[10px] text-emerald-400 font-medium block mt-1 animate-pulse">
                  ✓ {successMsg}
                </span>
              )}

              {errorMsg && (
                <span className="text-[10px] text-rose-400 font-medium block mt-1">
                  ✗ {errorMsg}
                </span>
              )}
            </form>
          </div>

        </div>

        {/* Bottom copyright & Rocket Row */}
        <div className="border-t border-slate-800/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-xs text-slate-400 flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {currentYear} Anthola Group. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="flex items-center text-slate-500 font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-500 mr-1 shrink-0" />
              {lang === 'EN' ? 'Kanchanpur Legacy Trust' : 'कञ्चनपुर विरासत न्यास'}
            </span>
          </div>

          {/* Rocket Scroll-to-Top Button */}
          <button
            onClick={handleScrollToTop}
            className={`p-3.5 rounded-full bg-slate-950 border border-slate-800 text-cyan-400 shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center relative ${
              rocketLaunching ? '-translate-y-12 opacity-0' : ''
            }`}
            title={lang === 'EN' ? 'Launch Rocket to Top' : 'माथि जानुहोस्'}
            id="rocket_scroll_btn"
          >
            <Rocket className={`w-4 h-4 ${rocketLaunching ? 'animate-bounce' : ''}`} />
          </button>
        </div>

      </div>
    </footer>
  );
}
