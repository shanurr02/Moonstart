
import React, { useState } from 'react';
import { SiteContentModel } from '../bchekn/models/SiteContent';

interface HeroProps {
  content: SiteContentModel;
  onNavigate?: (page: any, id?: number, filters?: any) => void;
}

const Hero: React.FC<HeroProps> = ({ content, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  
  // Search Form State
  const [location, setLocation] = useState('');
  const [propType, setPropType] = useState('');
  const [budget, setBudget] = useState('500');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('properties', undefined, {
        city: location,
        type: propType,
        maxPrice: Number(budget)
      });
    }
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 md:pt-32 md:pb-16 px-4">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80" 
          alt="Premium Real Estate" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl text-center text-white">
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
          <button className="px-5 md:px-8 py-2 border border-white/20 rounded-full bg-white/5 backdrop-blur-md text-[8px] md:text-[11px] font-black tracking-[0.2em] uppercase mb-4 md:mb-6 hover:bg-white hover:text-black transition-all">
            Property Experts India
          </button>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-extrabold mb-3 md:mb-4 leading-tight drop-shadow-2xl uppercase tracking-tighter">
            {content.heroTitle.split('\n').map((line, i) => (
              <React.Fragment key={i}>{line}<br className="hidden md:block" /></React.Fragment>
            ))}
          </h1>
          <p className="text-xs md:text-xl font-medium opacity-80 mb-6 md:mb-10 max-w-2xl mx-auto leading-relaxed px-4">
            {content.heroSubtitle}
          </p>
        </div>

        <div className="bg-white rounded-[24px] md:rounded-[40px] p-5 md:p-10 shadow-3xl text-gray-800 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
          <div className="flex space-x-6 md:space-x-10 mb-6 px-1 border-b border-gray-100">
            {(['buy', 'sell'] as const).map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[9px] md:text-[11px] font-black tracking-[0.2em] uppercase pb-3 md:pb-5 relative transition-all ${
                  activeTab === tab 
                    ? 'text-blue-900 after:absolute after:bottom-[-1px] after:left-0 after:right-0 after:h-0.5 after:bg-blue-800' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="text-left space-y-1 group">
              <label className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Location</label>
              <select 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 text-xs md:text-sm font-bold appearance-none outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="">All Cities</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
              </select>
            </div>
            <div className="text-left space-y-1 group">
              <label className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Property Type</label>
              <select 
                value={propType}
                onChange={(e) => setPropType(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 text-xs md:text-sm font-bold appearance-none outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Any Type</option>
                <option value="Apartment">Apartments</option>
                <option value="Villa">Villas</option>
                <option value="House">Houses</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
            <div className="text-left space-y-1 group">
              <label className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Max Budget</label>
              <select 
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 text-xs md:text-sm font-bold appearance-none outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="50">₹50 Lac</option>
                <option value="100">₹1 Crore</option>
                <option value="150">₹1.5 Crores</option>
                <option value="300">₹3 Crores</option>
                <option value="500">₹5 Crores+</option>
              </select>
            </div>
            <div className="flex items-end">
              <button type="submit" className="w-full bg-blue-900 text-white rounded-xl h-[48px] md:h-[50px] font-black uppercase tracking-widest text-[11px] shadow-xl hover:bg-blue-800 transition-colors active:scale-95">Search Assets</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;
