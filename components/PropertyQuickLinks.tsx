
import React from 'react';

const PropertyQuickLinks: React.FC = () => {
  const links = [
    { title: 'Buy', sub: 'Search properties for sale', count: '1000 Properties', img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&q=80' },
    { title: 'Rent', sub: 'Find homes for rent', count: '1000 Properties', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80' },
    { title: 'Apartment', sub: 'Modern city living', count: '1000 Properties', img: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=600&q=80' },
    { title: 'Farm House', sub: 'Countryside living', count: '1000 Properties', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80' },
    { title: 'Plots', sub: 'Residential plots', count: '1000 Properties', img: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <section className="max-w-7xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-800">We've got properties for everyone</h2>
        <a href="#" className="text-blue-600 text-sm font-semibold hover:underline flex items-center">
          See all Properties <span className="ml-1">›</span>
        </a>
      </div>
      
      <div className="flex space-x-4 overflow-x-auto pb-6 hide-scrollbar">
        {links.map((link) => (
          <div key={link.title} className="group relative flex-shrink-0 w-[240px] h-[300px] rounded-2xl overflow-hidden cursor-pointer shadow-xl transition-transform duration-300 hover:-translate-y-2">
            <img src={link.img} className="w-full h-full object-cover" alt={link.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
            <div className="absolute top-4 left-4 bg-white/95 px-3 py-1 rounded-full text-[10px] font-bold text-orange-600 uppercase">
              {link.count}
            </div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-lg font-bold uppercase tracking-wider mb-1">{link.title}</h3>
              <p className="text-xs opacity-80">{link.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PropertyQuickLinks;
