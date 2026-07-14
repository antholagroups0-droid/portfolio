import React, { useState } from 'react';
import { INSTAGRAM_FEED } from '../data';
import { X, ZoomIn, Eye, Compass, Camera } from 'lucide-react';

interface GallerySectionProps {
  lang: 'EN' | 'NE';
  theme: 'dark' | 'light';
}

export default function GallerySection({ lang, theme }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'Travel' | 'Fashion' | 'Real Estate' | 'Dry Fruits' | 'Adventure' | 'Boutique'>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter feed items
  const filteredFeed = activeFilter === 'ALL' 
    ? INSTAGRAM_FEED 
    : INSTAGRAM_FEED.filter(item => item.category === activeFilter);

  const filters = [
    { id: 'ALL', label: lang === 'EN' ? 'All Images' : 'सबै ग्यालेरी' },
    { id: 'Travel', label: lang === 'EN' ? 'Travel Desk' : 'यात्रा डायरी' },
    { id: 'Fashion', label: lang === 'EN' ? 'Wedding Dresses' : 'विवाह पहिरन' },
    { id: 'Real Estate', label: lang === 'EN' ? 'Real Estate' : 'घरजग्गा' },
    { id: 'Dry Fruits', label: lang === 'EN' ? 'Organic Products' : 'ड्राइ फ्रुट्स' },
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredFeed.length - 1 : lightboxIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredFeed.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <section 
      id="gallery" 
      className={`py-24 relative overflow-hidden ${
        theme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-[#f1f5f9] text-slate-900'
      }`}
    >
      {/* Decorative Blur */}
      <div className="absolute right-0 top-10 w-96 h-96 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 mb-4 tracking-widest uppercase">
            <Camera className="w-3.5 h-3.5" />
            <span>{lang === 'EN' ? 'Visual Portfolio' : 'दृश्य संग्रह'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4 uppercase">
            {lang === 'EN' ? 'Anthola Legacy Gallery' : 'एन्थोला व्यावसायिक ग्यालेरी'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg font-light ${theme === 'dark' ? 'text-slate-400' : 'text-slate-650'}`}>
            {lang === 'EN'
              ? 'A premium visual curation showcasing our luxury bridal fittings, custom boutiques, premium agro commodities, and scenic travel landscapes.'
              : 'हाम्रा उत्कृष्ट विवाह पोशाक, सिलाई कला, प्रिमियम खाद्यान्न प्याकेजिङ र मनमोहक यात्रा तथा साहसिक पर्यटनका केही झलकहरू।'}
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12" id="gallery_filters_container">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-4 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeFilter === f.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md'
                  : theme === 'dark'
                    ? 'bg-slate-950/50 border border-slate-800 text-slate-400 hover:text-slate-200'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Masonry-Style Columns Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredFeed.map((img, idx) => (
            <div
              key={img.id}
              onClick={() => setLightboxIndex(idx)}
              className={`break-inside-avoid relative rounded-3xl overflow-hidden cursor-pointer group border shadow-md transition-transform duration-300 hover:scale-[1.015] ${
                theme === 'dark' ? 'border-white/5 bg-slate-950' : 'border-slate-200 bg-white'
              }`}
              id={`gallery_img_wrapper_${img.id}`}
            >
              {/* Image element */}
              <img
                src={img.url}
                alt={img.category}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full object-cover rounded-3xl h-auto max-h-[450px] transform group-hover:scale-105 transition-transform duration-500"
              />

              {/* Glass Caption & Zoom Overlay on Hover */}
              <div className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                
                {/* Top Corner zoom icon */}
                <div className="flex justify-end">
                  <div className="p-2.5 rounded-full bg-white/12 border border-white/20 text-white backdrop-blur-md">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom glass caption info */}
                <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 text-white backdrop-blur-md">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400">
                    {lang === 'EN' ? 'Anthola Verticals' : 'एन्थोला शाखा'}
                  </span>
                  <h4 className="text-sm font-display font-bold mt-1">
                    {lang === 'EN' ? img.category : (
                      img.category === 'Travel' ? 'टूर तथा यात्रा' :
                      img.category === 'Fashion' ? 'वेडिङ पहिरन' :
                      img.category === 'Real Estate' ? 'घरजग्गा' :
                      img.category === 'Dry Fruits' ? 'जैविक वस्तु' : 'साहसिक'
                    )}
                  </h4>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Fullscreen Preview Overlay */}
        {lightboxIndex !== null && (
          <div 
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          >
            {/* Close trigger button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/12 border border-white/25 text-white hover:scale-105 transition-transform"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white hover:scale-105 transition-all text-2xl font-bold"
            >
              ‹
            </button>

            {/* Main Image content panel */}
            <div 
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center"
            >
              <img
                src={filteredFeed[lightboxIndex].url}
                alt={filteredFeed[lightboxIndex].category}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70vh] object-contain rounded-2xl border border-white/10 shadow-2xl"
              />

              {/* Glass text caption */}
              <div className="w-full max-w-md p-4 rounded-2xl bg-slate-950/60 border border-white/10 text-white backdrop-blur-md mt-4 text-center">
                <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold block">
                  {lang === 'EN' ? 'Interactive Portfolio' : 'ग्यालेरी संग्रह'}
                </span>
                <span className="text-sm font-display font-bold mt-1 inline-block">
                  {filteredFeed[lightboxIndex].category} - {lang === 'EN' ? 'Corporate Standard' : 'एन्थोला ब्राण्ड'}
                </span>
              </div>
            </div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white hover:scale-105 transition-all text-2xl font-bold"
            >
              ›
            </button>

          </div>
        )}

      </div>
    </section>
  );
}
