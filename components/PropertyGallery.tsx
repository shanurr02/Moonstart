
import React, { useState, useEffect } from 'react';
import { PROPERTY_SLIDES } from '../constants';

const PropertyGallery: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const slide = PROPERTY_SLIDES[idx];

  const next = () => setIdx((prev) => (prev + 1) % PROPERTY_SLIDES.length);
  const prev = () => setIdx((prev) => (prev - 1 + PROPERTY_SLIDES.length) % PROPERTY_SLIDES.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-white py-12 px-4">
      <div className="max-w-5xl mx-auto bg-slate-900 rounded-[32px] p-8 md:p-12 relative overflow-hidden">
        <h2 className="text-center text-white text-xs tracking-[0.2em] uppercase mb-10 opacity-70">Best Properties for Sale and Buy</h2>
        
        {/* Navigation */}
        <button onClick={prev} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20 bg-slate-800/50 text-white text-2xl hover:bg-slate-700 transition-all flex items-center justify-center">‹</button>
        <button onClick={next} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20 bg-slate-800/50 text-white text-2xl hover:bg-slate-700 transition-all flex items-center justify-center">›</button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Main Large Card */}
          <div className="lg:col-span-3 h-[380px] rounded-3xl overflow-hidden relative group">
            <img src={slide.mainImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={slide.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90"></div>
            
            <div className="absolute top-6 left-6 flex space-x-2">
              <span className="bg-green-500 text-green-950 text-[10px] font-bold px-3 py-1 rounded-full uppercase">For Sale</span>
              <span className="bg-yellow-400 text-yellow-950 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Featured</span>
            </div>

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h3 className="text-2xl font-bold mb-2">{slide.title}</h3>
              <p className="text-xs opacity-70 mb-4 flex items-center">📍 {slide.address}</p>
              <div className="flex justify-between items-end border-t border-white/10 pt-4">
                <span className="text-xl font-bold text-white">{slide.price}</span>
                <div className="flex space-x-4 text-[10px] font-semibold opacity-80">
                  <span>🛏 {slide.beds}</span>
                  <span>🛁 {slide.baths}</span>
                  <span>📐 {slide.area}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Cards */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <div className="h-[180px] rounded-3xl overflow-hidden">
              <img src={slide.rightTopImage} className="w-full h-full object-cover" alt="Property side" />
            </div>
            <div className="grid grid-cols-2 gap-4 h-[184px]">
              <div className="rounded-3xl overflow-hidden relative">
                <img src={slide.rightBottomImage} className="w-full h-full object-cover" alt="Property side" />
                <button className="absolute inset-0 m-auto w-10 h-10 bg-white rounded-full text-blue-900 flex items-center justify-center text-xs shadow-lg hover:scale-110 transition-transform">▶</button>
              </div>
              <div className="bg-amber-400 rounded-3xl p-6 flex flex-col justify-between text-amber-950">
                <div>
                  <h4 className="text-2xl font-bold">{slide.bhkTitle}</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Properties</p>
                </div>
                <p className="text-[11px] leading-relaxed font-medium">{slide.bhkDesc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center space-x-2 mt-10">
          {PROPERTY_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} className={`w-2 h-2 rounded-full transition-all duration-300 ${i === idx ? 'bg-white w-6' : 'bg-white/30'}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyGallery;
