
import React from 'react';

const TalukGrid: React.FC = () => {
  const taluks = [
    { name: 'Chellur', type: 'Multiple Properties', size: 'tall', img: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=600&q=80' },
    { name: 'Bambubazar', type: 'Land', size: 'small', img: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=600&q=80' },
    { name: 'Tank Bund', type: '10 Properties', size: 'small', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80' },
    { name: 'Singapore', type: '10 Property', size: 'small', img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80' },
    { name: 'Samriddi Nagar Phase', type: '3 Properties', size: 'small', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=600&q=80' },
    { name: 'Ujwala Layout', type: '8 Properties', size: 'tall', img: 'https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <section className="bg-slate-50 py-12 px-5 md:px-8">
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-3 uppercase tracking-tighter">Find <span className="text-orange-600">Properties in Taluk</span></h2>
        <p className="text-slate-500 text-sm md:text-base max-w-lg mx-auto font-medium">Explore premium local real estate opportunities across the most high-growth hubs.</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Column 1 - Tall on Desktop */}
        <div className="lg:h-[420px]">
          <CityCard data={taluks[0]} />
        </div>
        {/* Column 2 - Two small on Desktop */}
        <div className="grid grid-cols-1 gap-6">
          <CityCard data={taluks[1]} />
          <CityCard data={taluks[2]} />
        </div>
        {/* Column 3 - Two small on Desktop */}
        <div className="grid grid-cols-1 gap-6">
          <CityCard data={taluks[3]} />
          <CityCard data={taluks[4]} />
        </div>
        {/* Column 4 - Tall on Desktop */}
        <div className="lg:h-[420px]">
          <CityCard data={taluks[5]} />
        </div>
      </div>
    </section>
  );
};

const CityCard: React.FC<{ data: any }> = ({ data }) => (
  <div className={`relative rounded-[32px] overflow-hidden group shadow-2xl cursor-pointer w-full h-full min-h-[200px] border border-white/10 ${data.size === 'tall' ? 'lg:h-full h-[320px]' : 'h-[200px]'}`}>
    <img src={data.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={data.name} />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
    <div className="absolute bottom-8 left-8 text-white">
      <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400 mb-1">{data.type}</p>
      <h3 className="text-xl font-black uppercase tracking-tight">{data.name}</h3>
    </div>
  </div>
);

export default TalukGrid;
