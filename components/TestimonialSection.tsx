
import React, { useState } from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialSection: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const t = TESTIMONIALS[idx];

  const next = () => setIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  const logos = [
    "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg",
    "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  ];

  return (
    <section className="max-w-7xl mx-auto py-24 px-4 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Side Info */}
        <div className="max-w-md">
          <h2 className="text-4xl font-extrabold text-slate-900 leading-tight mb-4">What our customers are saying us?</h2>
          <p className="text-slate-500 leading-relaxed mb-10">We take pride in providing exceptional service and helping our clients find their perfect homes.</p>
          
          <div className="flex space-x-12">
            <div>
              <p className="text-3xl font-extrabold text-slate-900">10m+</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Happy People</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-slate-900">4.88</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Overall Rating</p>
              <div className="text-amber-400 text-sm mt-1">★★★★★</div>
            </div>
          </div>
        </div>

        {/* Right Side Slider */}
        <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100">
          <div className="absolute -top-10 -right-4 text-slate-100 text-9xl font-serif select-none pointer-events-none">“</div>
          
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <img src={t.img} className="w-20 h-20 rounded-full object-cover mb-6 border-4 border-slate-50 shadow-lg" alt={t.name} />
            <div className="mb-6">
              <h4 className="text-xl font-extrabold text-slate-900">{t.name}</h4>
              <p className="text-sm font-bold text-blue-600">{t.role}</p>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed italic mb-8">"{t.text}"</p>
            
            <div className="flex space-x-3">
              <button onClick={prev} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all">‹</button>
              <button onClick={next} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all">›</button>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Logos */}
      <div className="mt-24 text-center">
        <p className="text-sm font-semibold text-slate-400 uppercase tracking-[0.2em] mb-12">Thousands of leading companies trust us</p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all">
          {logos.concat(logos).map((logo, i) => (
            <img key={i} src={logo} className="h-8 object-contain" alt="Partner" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
