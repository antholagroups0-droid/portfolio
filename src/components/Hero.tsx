import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, MessageSquare, Compass, Shield, HelpCircle, Flame } from 'lucide-react';
import { gsap } from 'gsap';

interface HeroProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
  setActiveSection: (section: string) => void;
}

export default function Hero({ lang, theme, setActiveSection }: HeroProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [stats, setStats] = useState({ years: 0, verticals: 0, customers: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const heroBadgeRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const heroButtonsRef = useRef<HTMLDivElement>(null);
  const heroStatsRef = useRef<HTMLDivElement>(null);

  // 1. Mouse movement 3D Parallax coordinates
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { width, height, left, top } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2); // normalize between -1 and 1
    const y = (e.clientY - top - height / 2) / (height / 2); // normalize between -1 and 1
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
  };

  // 2. Interactive Canvas Floating Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = Math.min(60, Math.floor(canvas.width / 25));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2.5 + 0.8,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          alpha: Math.random() * 0.6 + 0.2,
          color: i % 2 === 0 ? '#2563eb' : '#06b6d4', // blue or cyan
        });
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce borders
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;
      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(drawParticles);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    drawParticles();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // 3. Stats counting animation
  useEffect(() => {
    let startTime: number;
    const duration = 2000; // 2 seconds

    const animateStats = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function outQuad
      const easedProgress = progress * (2 - progress);

      setStats({
        years: Math.floor(easedProgress * 20),
        verticals: Math.floor(easedProgress * 12),
        customers: Math.floor(easedProgress * 1000),
      });

      if (progress < 1) {
        requestAnimationFrame(animateStats);
      }
    };

    requestAnimationFrame(animateStats);
  }, []);

  // GSAP animations for interactive web flow
  useEffect(() => {
    // Elegant entrance animation timeline
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial state setup to avoid Flash of Unstyled Content
    gsap.set([heroBadgeRef.current, heroTitleRef.current, heroSubtitleRef.current, heroButtonsRef.current], {
      opacity: 0,
      y: 30
    });
    if (heroStatsRef.current) {
      gsap.set(heroStatsRef.current.children, { opacity: 0, y: 40 });
    }

    tl.to(heroBadgeRef.current, { opacity: 1, y: 0, duration: 0.8, delay: 0.2 })
      .to(heroTitleRef.current, { opacity: 1, y: 0, duration: 1.0 }, '-=0.6')
      .to(heroSubtitleRef.current, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
      .to(heroButtonsRef.current, { opacity: 1, y: 0, duration: 0.6 }, '-=0.5')
      .to(
        heroStatsRef.current ? heroStatsRef.current.children : [],
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(1.5)' },
        '-=0.4'
      );

    // Continuous floating for the badge
    const badgeFloatAnimation = gsap.to(heroBadgeRef.current, {
      y: -6,
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    return () => {
      tl.kill();
      badgeFloatAnimation.kill();
    };
  }, []);

  const handleActionClick = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 select-none bg-transparent"
    >
      {/* 1. Liquid Glass Blobs & Animated Mesh Gradient Backing */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-80">
        {/* Blob A: Cyan */}
        <div 
          className="absolute w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-cyan-500/10 blur-[100px] animate-float-1"
          style={{
            top: '15%',
            left: '10%',
            transform: `translate(${coords.x * -25}px, ${coords.y * -25}px)`,
          }}
        />
        {/* Blob B: Blue */}
        <div 
          className="absolute w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-blue-600/10 blur-[120px] animate-float-2"
          style={{
            bottom: '10%',
            right: '10%',
            transform: `translate(${coords.x * 25}px, ${coords.y * 25}px)`,
          }}
        />
        {/* Blob C: Royal Gold Accent */}
        <div 
          className="absolute w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-amber-500/5 blur-[80px]"
          style={{
            top: '40%',
            left: '45%',
            transform: `translate(${coords.x * 15}px, ${coords.y * -15}px)`,
          }}
        />
      </div>

      {/* 3. Subtle Moving Grid overlay */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none bg-dots-light" />

      {/* 4. Luxury Center Content Area */}
      <div 
        className="relative z-10 max-w-5xl mx-auto px-4 text-center mt-6 transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${coords.y * -4}deg) rotateY(${coords.x * 4}deg)`,
        }}
      >
        {/* Upper Floating Badge */}
        <div 
          ref={heroBadgeRef}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full liquid-glass-light border border-slate-200 shadow-md text-xs font-semibold text-blue-600 mb-8"
        >
          <Shield className="w-3.5 h-3.5 text-blue-600" />
          <span className="tracking-widest uppercase">
            {lang === 'EN' ? 'TRUST • LEGACY • INNOVATION' : 'विश्वास • विरासत • नवप्रवर्तन'}
          </span>
        </div>

        {/* Title & Brand Typography */}
        <h1 
          ref={heroTitleRef}
          className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight mb-6" 
          id="hero_main_title"
        >
          <span className="block uppercase text-slate-900 drop-shadow-[0_4px_12px_rgba(15,23,42,0.05)]">
            ANTHOLA GROUP
          </span>
          <span className="block text-2xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-cyan-500 to-amber-500 bg-clip-text text-transparent mt-2">
            {lang === 'EN' ? 'Leading Business Group of Kanchanpur' : 'कञ्चनपुरको अग्रणी व्यवसायिक घराना'}
          </span>
        </h1>

        {/* Description Subtext */}
        <p 
          ref={heroSubtitleRef}
          className="max-w-2xl mx-auto text-base sm:text-xl font-light mb-10 leading-relaxed text-slate-700" 
          id="hero_subtitle"
        >
          {lang === 'EN' 
            ? 'We deliver trusted services across travel, luxury fashion boutiques, regional real estate development, global food/consumer brands, and cosmic astro-services.'
            : 'हामी कञ्चनपुरमा पर्यटन, आधुनिक बुटिक फेसन, घरजग्गा कारोबार, बहुराष्ट्रिय उपभोक्ता ब्राण्ड र वैदिक ज्योतिष वास्तु सेवा मार्फत निरन्तर उत्कृष्ट सेवा प्रदान गर्दै आइरहेका छौं।'}
        </p>

        {/* Call To Action Buttons */}
        <div 
          ref={heroButtonsRef}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16"
        >
          {/* Explore Businesses */}
          <button
            onClick={() => handleActionClick('divisions')}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-sans font-bold text-sm rounded-xl flex items-center justify-center space-x-2.5 transition-all duration-300 shadow-xl shadow-blue-500/20 hover:scale-105 active:scale-95 group relative overflow-hidden"
            id="hero_btn_explore"
          >
            <Compass className="w-4 h-4 animate-spin-slow" />
            <span>{lang === 'EN' ? 'Explore Businesses' : 'व्यवसायहरू हेर्नुहोस्'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>

          {/* Contact Us */}
          <button
            onClick={() => handleActionClick('contact')}
            className={`w-full sm:w-auto px-8 py-4 rounded-xl font-sans font-bold text-sm flex items-center justify-center space-x-2.5 transition-all duration-300 border hover:scale-105 active:scale-95 ${
              theme === 'dark'
                ? 'bg-slate-900/40 border-slate-850 hover:bg-slate-800/60 text-slate-200'
                : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-800 shadow-sm'
            }`}
            id="hero_btn_contact"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{lang === 'EN' ? 'Contact Us' : 'सम्पर्क गर्नुहोस्'}</span>
          </button>
        </div>

        {/* 5. Animated Glass Statistics Panels */}
        <div 
          ref={heroStatsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {/* Stat 1: Years */}
          <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
            theme === 'dark' ? 'liquid-glass border-white/5' : 'liquid-glass-light border-slate-200'
          }`}>
            <div className="font-display font-black text-3xl sm:text-4xl text-blue-500 mb-1" id="stat_years">
              {stats.years}+
            </div>
            <div className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`}>
              {lang === 'EN' ? 'Years Experience' : 'वर्षको अनुभव'}
            </div>
          </div>

          {/* Stat 2: Verticals */}
          <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
            theme === 'dark' ? 'liquid-glass border-white/5' : 'liquid-glass-light border-slate-200'
          }`}>
            <div className="font-display font-black text-3xl sm:text-4xl text-cyan-400 mb-1" id="stat_verticals">
              {stats.verticals}+
            </div>
            <div className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`}>
              {lang === 'EN' ? 'Business Verticals' : 'व्यापारिक क्षेत्रहरू'}
            </div>
          </div>

          {/* Stat 3: Happy Customers */}
          <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
            theme === 'dark' ? 'liquid-glass border-white/5' : 'liquid-glass-light border-slate-200'
          }`}>
            <div className="font-display font-black text-3xl sm:text-4xl text-amber-400 mb-1" id="stat_customers">
              {stats.customers}+
            </div>
            <div className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`}>
              {lang === 'EN' ? 'Happy Customers' : 'खुसी ग्राहकहरू'}
            </div>
          </div>

          {/* Stat 4: Kanchanpur Based */}
          <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
            theme === 'dark' ? 'liquid-glass border-white/5' : 'liquid-glass-light border-slate-200'
          }`}>
            <div className="font-display font-black text-2xl sm:text-3xl text-emerald-400 mb-1 flex items-center justify-center" id="stat_location">
              <Compass className="w-5 h-5 mr-1 text-emerald-400 animate-pulse" />
              <span>100%</span>
            </div>
            <div className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`}>
              {lang === 'EN' ? 'Kanchanpur Based' : 'कञ्चनपुर केन्द्रित'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
