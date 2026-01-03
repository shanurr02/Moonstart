
import React, { useState, useEffect } from 'react';

const InterestSlider: React.FC = () => {
  const slides = [
    { title: 'Luxury Villa', sub: '5 Beds | 4 Baths | 3,200 sq.ft.', img: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Modern Apartment', sub: '3 Beds | 2 Baths | 1,500 sq.ft.', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Beach House', sub: '4 Beds | 3 Baths | 2,800 sq.ft.', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80' },
  ];

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIdx((prev) => (prev + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-slate-50 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Are you <span className="text-orange-600">interested in J-D</span></h2>
          <p className="text-slate-600 mt-2">Discover amazing properties in your dream locations.</p>
        </div>

        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
          {slides.map((slide, i) => (
            <div key={i} className={`absolute inset-0 transition-all duration-700 ${i === idx ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-105 translate-x-10'}`}>
              <img src={slide.img} className="w-full h-full object-cover" alt={slide.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-12 left-12 text-white">
                <h3 className="text-4xl font-extrabold mb-2">{slide.title}</h3>
                <p className="text-xl opacity-90">{slide.sub}</p>
              </div>
            </div>
          ))}

          {/* Controls */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} className={`w-3 h-3 rounded-full transition-all ${i === idx ? 'bg-white w-8' : 'bg-white/40'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InterestSlider;
