import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Divisions from './components/Divisions';
import Features from './components/Features';
import GallerySection from './components/GallerySection';
import PanchangSection from './components/PanchangSection';
import Testimonials from './components/Testimonials';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import AiChatbot from './components/AiChatbot';
import Footer from './components/Footer';
import SEOManager from './components/SEOManager';
import ThreeBackground from './components/ThreeBackground';

export default function App() {
  const [lang, setLang] = useState<'EN' | 'NE'>('EN');
  const theme = 'light';
  const setTheme = () => {}; // Dummy setter for compatibility
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedDivisionForContact, setSelectedDivisionForContact] = useState('General Inquiry');
  
  // Extra features state
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);

  // 1. Calculate scroll progress percentage
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Track mouse position for subtle ambient cursor glow (only on desktop)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 3. Simulated premium corporate loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoadingScreen(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // 4. Update IntersectionObserver to set active sections dynamically on scroll
  useEffect(() => {
    const sections = ['hero', 'about', 'divisions', 'panchang', 'gallery', 'contact'];
    const observers = sections.map((sec) => {
      const el = document.getElementById(sec);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(sec);
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(el);
      return { el, observer };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  if (showLoadingScreen) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col items-center justify-center text-slate-900 font-sans">
        {/* Animated Corporate Emblem Loader */}
        <div className="relative mb-8 flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-blue-600 animate-spin" />
          <div className="absolute w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg animate-pulse">
            <span className="font-display font-black text-lg text-white">A</span>
          </div>
        </div>
        
        {/* Loader Status Labels */}
        <h2 className="font-display font-black text-xl tracking-wider mb-2 uppercase animate-pulse text-slate-900">
          ANTHOLA GROUP
        </h2>
        <p className="text-[10px] tracking-[0.25em] text-blue-600 uppercase font-semibold">
          {lang === 'EN' ? 'Securing Legacy Systems...' : 'सुरक्षित प्रणाली लोड हुँदैछ...'}
        </p>

        {/* Dynamic Progress indicator strip */}
        <div className="w-48 h-[2px] bg-slate-200 rounded-full overflow-hidden mt-6">
          <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 animate-[loading_1.8s_ease-in-out_infinite]" />
        </div>

        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden transition-colors duration-300 bg-slate-50 text-slate-950">
      
      {/* Dynamic SEO Meta Tag Coordinator */}
      <SEOManager activeSection={activeSection} lang={lang} />
      
      {/* Scroll Progress Indicator Bar */}
      <div 
        className="fixed top-0 left-0 h-1.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-amber-400 z-50 transition-all duration-100 shadow-md shadow-blue-500/20"
        style={{ width: `${scrollProgress}%` }}
        id="scroll_progress_bar"
      />

      {/* Ambient mouse trailing cursor glow */}
      <div
        className="fixed w-[280px] h-[280px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none z-50 transition-all duration-300 ease-out hidden md:block"
        style={{
          left: `${mousePos.x - 140}px`,
          top: `${mousePos.y - 140}px`,
        }}
      />

      {/* Sticky Premium Navbar */}
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* App Body Content sections */}
      <main>
        
        {/* Premium 3D Canvas Background layer for main upper sections */}
        <div className="relative">
          <ThreeBackground />
          
          {/* Fullscreen Hero Landing */}
          <Hero 
            lang={lang} 
            theme={theme} 
            setActiveSection={setActiveSection} 
          />

          {/* Company timeline and core values */}
          <About 
            lang={lang} 
            theme={theme} 
          />

          {/* Interactive divisions grid with search filters */}
          <Divisions
            lang={lang}
            theme={theme}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            setActiveSection={setActiveSection}
            setSelectedDivisionForContact={setSelectedDivisionForContact}
          />
        </div>

        {/* Traditional Vedic Astro-Calendar and auspicious dates */}
        <PanchangSection
          lang={lang}
          setActiveSection={setActiveSection}
          setSelectedDivisionForContact={setSelectedDivisionForContact}
        />

        {/* Feature section showcasing advantages */}
        <Features 
          lang={lang} 
        />

        {/* Masonry image portfolio gallery */}
        <GallerySection 
          lang={lang} 
          theme={theme} 
        />

        {/* Sliding customer testimonials marquee */}
        <Testimonials 
          lang={lang} 
          theme={theme} 
        />

        {/* Leadership board */}
        <TeamSection 
          lang={lang} 
          theme={theme} 
        />

        {/* Integrated form and location map section */}
        <ContactSection
          lang={lang}
          theme={theme}
          selectedDivisionForContact={selectedDivisionForContact}
        />

      </main>

      {/* Real-time server-side Gemini Assistant helper */}
      <AiChatbot 
        lang={lang} 
        theme={theme} 
      />

      {/* Corporate wave-footer and rocket scroll-up */}
      <Footer 
        lang={lang} 
        theme={theme} 
        setActiveSection={setActiveSection} 
      />

    </div>
  );
}
