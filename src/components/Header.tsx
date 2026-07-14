import React, { useState } from 'react';
import { Search, Globe, Sun, Moon, Menu, X, Landmark } from 'lucide-react';

interface HeaderProps {
  lang: 'EN' | 'NE';
  setLang: (lang: 'EN' | 'NE') => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({
  lang,
  setLang,
  theme,
  setTheme,
  searchTerm,
  setSearchTerm,
  activeSection,
  setActiveSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: lang === 'EN' ? 'Home' : 'गृहपृष्ठ' },
    { id: 'about', label: lang === 'EN' ? 'About Us' : 'हाम्रोबारे' },
    { id: 'divisions', label: lang === 'EN' ? 'Businesses' : 'व्यवसायहरू' },
    { id: 'panchang', label: lang === 'EN' ? 'Panchang' : 'पञ्चाङ्ग' },
    { id: 'gallery', label: lang === 'EN' ? 'Gallery' : 'ग्यालेरी' },
    { id: 'contact', label: lang === 'EN' ? 'Contact' : 'सम्पर्क' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white/80 border-b border-slate-200/50 text-slate-800 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleNavClick('hero')} 
          className="flex items-center space-x-3 cursor-pointer group"
          id="nav_brand_logo"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
            <Landmark className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-display font-extrabold text-xl tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-blue-600 bg-clip-text text-transparent group-hover:text-blue-600 transition-colors duration-300">
              ANTHOLA
            </span>
            <span className="block font-sans text-[10px] uppercase tracking-widest text-cyan-600 font-bold -mt-1">
              {lang === 'EN' ? 'Group of Companies' : 'व्यवसायिक समूह'}
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-sans text-sm font-medium tracking-wide transition-all duration-300 hover:text-blue-600 relative py-1 ${
                activeSection === item.id 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-slate-600'
              }`}
              id={`nav_btn_${item.id}`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Search, Language, and Menu Triggers */}
        <div className="flex items-center space-x-4">
          {/* Integrated Search Box */}
          <div className="hidden sm:flex items-center relative">
            <input
              type="text"
              placeholder={lang === 'EN' ? 'Search divisions...' : 'व्यवसाय खोज्नुहोस्...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-40 md:w-56 px-4 py-1.5 pl-10 text-xs rounded-full border border-slate-200 text-slate-800 placeholder-slate-400 bg-slate-100/80 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-300"
              id="global_search_input"
            />
            <Search className="absolute left-3.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>

          {/* Language Toggle Button */}
          <button
            onClick={() => setLang(lang === 'EN' ? 'NE' : 'EN')}
            className="p-2 rounded-full border border-slate-200 text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all duration-300 flex items-center space-x-1 hover:scale-105"
            title={lang === 'EN' ? 'नेपालीमा हेर्नुहोस्' : 'View in English'}
            id="lang_switch_btn"
          >
            <Globe className="w-4 h-4" />
            <span className="text-[10px] font-bold tracking-wider">{lang}</span>
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full border border-slate-200 text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
            id="mobile_menu_toggle_btn"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-6 py-4 space-y-4 border-t bg-white/95 border-slate-200 text-slate-800 backdrop-blur-xl animate-in fade-in slide-in-from-top duration-300">
          {/* Mobile Search Input */}
          <div className="flex sm:hidden items-center relative">
            <input
              type="text"
              placeholder={lang === 'EN' ? 'Search divisions...' : 'व्यवसाय खोज्नुहोस्...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 pl-10 text-xs rounded-full border border-slate-250 bg-slate-100 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="mobile_search_input"
            />
            <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left py-2 font-sans text-base font-semibold transition-colors duration-200 ${
                  activeSection === item.id
                    ? 'text-blue-600'
                    : 'text-slate-700 hover:text-blue-600'
                }`}
                id={`mobile_nav_btn_${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
