
import React, { useState } from 'react';
import { CATEGORY_DATA } from '../constants';
import { ListingProperty } from '../types';

interface ListingTabsProps {
  onNavigate: (page: any, id?: number) => void;
  dynamicProperties?: ListingProperty[];
}

const ListingTabs: React.FC<ListingTabsProps> = ({ onNavigate, dynamicProperties }) => {
  const [activeTab, setActiveTab] = useState('buy_commercial');
  const categories = [
    { id: 'buy_commercial', label: 'Commercial' },
    { id: 'buy_residential', label: 'Residential' },
    { id: 'rent_commercial', label: 'Rentals' },
    { id: 'farm_house', label: 'Farm House' },
    { id: 'agri_land', label: 'Agricultural' },
  ];

  const items = dynamicProperties 
    ? dynamicProperties.filter(p => {
        if (activeTab === 'buy_commercial') return p.type === 'Commercial';
        if (activeTab === 'buy_residential') return p.type === 'Apartment' || p.type === 'Villa' || p.type === 'House';
        return true;
      })
    : CATEGORY_DATA[activeTab] || [];

  return (
    <section className="max-w-7xl mx-auto py-12 px-5 md:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">Premium <span className="text-blue-600">Assets</span></h2>
          <p className="text-slate-500 text-sm md:text-base mt-2">Everything you need at one place</p>
        </div>
        <button className="w-fit text-blue-600 font-black hover:underline text-[10px] md:text-xs uppercase tracking-widest flex items-center">
          List your property for free <span className="ml-2 bg-blue-50 w-6 h-6 rounded-full flex items-center justify-center">›</span>
        </button>
      </div>

      {/* Tabs - Mobile Horizontal Scroll */}
      <div className="flex overflow-x-auto space-x-2 md:space-x-3 mb-12 pb-4 hide-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`flex-shrink-0 px-6 py-3 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest transition-all shadow-sm ${
              activeTab === cat.id 
              ? 'bg-slate-900 text-white shadow-xl scale-105' 
              : 'bg-white border border-slate-100 text-slate-600 hover:border-slate-300'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {items.map((item) => (
          <div 
            key={item.id} 
            onClick={() => onNavigate('property', item.id)}
            className="bg-white rounded-[32px] overflow-hidden shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-pointer group border border-slate-50"
          >
            <div className="h-52 md:h-60 relative overflow-hidden">
              <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.title} />
              <div className="absolute top-5 left-5 flex gap-2">
                {item.isNew && <span className="bg-emerald-500 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">New</span>}
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); }}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/95 text-rose-500 flex items-center justify-center text-xl shadow-xl active:scale-75 transition-transform"
              >
                ♡
              </button>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xl font-black text-orange-600 tracking-tight">{item.priceLabel || `₹${item.priceLac} Lac`}</span>
                <span className="text-[10px] font-black text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">★ 4.8</span>
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-1 tracking-tight truncate">{item.title}</h3>
              <p className="text-xs text-slate-400 flex items-center mb-6">📍 {item.locationLabel}</p>
              <div className="flex justify-between pt-5 border-t border-slate-50 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                <div className="flex items-center gap-1.5"><span className="text-xs opacity-50">🛏</span> <span>{item.beds} BR</span></div>
                <div className="flex items-center gap-1.5"><span className="text-xs opacity-50">🛁</span> <span>{item.baths} BA</span></div>
                <div className="flex items-center gap-1.5"><span className="text-xs opacity-50">📐</span> <span>{item.sqft} SQFT</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ListingTabs;
