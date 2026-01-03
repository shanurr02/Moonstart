
import React, { useState, useMemo, useEffect } from 'react';
import { PROPERTIES } from '../constants';
import { ListingProperty } from '../types';

const PAGE_SIZE = 6;

const PropertiesListing: React.FC = () => {
  // Filters State
  const [city, setCity] = useState('');
  const [maxPrice, setMaxPrice] = useState(500);
  const [propertyType, setPropertyType] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [furnishing, setFurnishing] = useState('');
  const [amenities, setAmenities] = useState<string[]>([]);
  
  // UI State
  const [sort, setSort] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activePage, setActivePage] = useState(1);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  // Load favorites
  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(new Set(JSON.parse(saved)));
  }, []);

  const toggleFavorite = (id: number) => {
    const next = new Set(favorites);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setFavorites(next);
    localStorage.setItem('favorites', JSON.stringify(Array.from(next)));
  };

  const filteredProperties = useMemo(() => {
    let list = PROPERTIES.filter(p => p.priceLac <= maxPrice);

    if (city) list = list.filter(p => p.city === city);
    if (propertyType) list = list.filter(p => p.type === propertyType);
    if (furnishing) list = list.filter(p => p.furnishing === furnishing);

    if (bedrooms) {
      if (bedrooms === "4+") list = list.filter(p => p.beds >= 4);
      else list = list.filter(p => p.beds === Number(bedrooms));
    }

    if (amenities.length > 0) {
      list = list.filter(p => amenities.every(a => p.amenities.includes(a)));
    }

    if (sort === 'priceLow') list.sort((a, b) => a.priceLac - b.priceLac);
    else if (sort === 'priceHigh') list.sort((a, b) => b.priceLac - a.priceLac);
    else list.sort((a, b) => b.createdAt - a.createdAt);

    return list;
  }, [city, maxPrice, propertyType, bedrooms, furnishing, amenities, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));
  const pageItems = filteredProperties.slice((activePage - 1) * PAGE_SIZE, activePage * PAGE_SIZE);

  const toggleAmenity = (val: string) => {
    setAmenities(prev => prev.includes(val) ? prev.filter(a => a !== val) : [...prev, val]);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col lg:grid lg:grid-cols-[280px_1fr] gap-8">
        
        {/* FILTERS SIDEBAR */}
        <aside className="bg-white rounded-2xl p-6 shadow-sm h-fit border border-slate-100 flex flex-col gap-6">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Filters</h3>
            
            {/* Location */}
            <div className="space-y-1.5 mb-6">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Location</label>
              <select 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="">Select City</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
              </select>
            </div>

            {/* Price */}
            <div className="space-y-1.5 mb-6">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                <span>₹10 Lac</span>
                <span className="text-blue-600 font-extrabold">₹{maxPrice} Lac</span>
              </div>
              <input 
                type="range" min="10" max="500" step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Property Type */}
            <div className="space-y-3 mb-6">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Property Type</label>
              <div className="space-y-2">
                {['Any', 'Apartment', 'Villa', 'House', 'Commercial'].map(t => (
                  <label key={t} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" name="ptype" 
                      checked={(t === 'Any' && propertyType === '') || propertyType === t}
                      onChange={() => setPropertyType(t === 'Any' ? '' : t)}
                      className="w-4 h-4 accent-blue-600" 
                    />
                    <span className="text-sm text-slate-600 group-hover:text-blue-600 transition-colors">{t}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Bedrooms */}
            <div className="space-y-3 mb-6">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Bedrooms</label>
              <div className="grid grid-cols-5 gap-1.5">
                {['', '1', '2', '3', '4+'].map(b => (
                  <button 
                    key={b}
                    onClick={() => setBedrooms(b)}
                    className={`h-8 rounded-lg text-xs font-bold transition-all ${
                      bedrooms === b ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-slate-400'
                    }`}
                  >
                    {b || 'Any'}
                  </button>
                ))}
              </div>
            </div>

            {/* Furnishing */}
            <div className="space-y-1.5 mb-6">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Furnishing</label>
              <select 
                value={furnishing}
                onChange={(e) => setFurnishing(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="">Any</option>
                <option value="Furnished">Furnished</option>
                <option value="Semi Furnished">Semi Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>

            {/* Amenities */}
            <div className="space-y-3 mb-6">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Amenities</label>
              <div className="space-y-2">
                {['Parking', 'Lift', 'Gym', 'Swimming Pool', 'Garden', 'Security'].map(a => (
                  <label key={a} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={amenities.includes(a)}
                      onChange={() => toggleAmenity(a)}
                      className="w-4 h-4 accent-blue-600 rounded" 
                    />
                    <span className="text-sm text-slate-600 group-hover:text-blue-600 transition-colors">{a}</span>
                  </label>
                ))}
              </div>
            </div>

            <button 
              onClick={() => { setCity(''); setMaxPrice(500); setPropertyType(''); setBedrooms(''); setFurnishing(''); setAmenities([]); setActivePage(1); }}
              className="w-full py-3 bg-slate-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg active:scale-95"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* RESULTS GRID */}
        <main className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-sm text-slate-500">
              Showing <span className="text-slate-900 font-bold">{filteredProperties.length} properties</span>
            </h2>
            
            <div className="flex items-center gap-4">
              <select 
                value={sort}
                onChange={(e) => { setSort(e.target.value); setActivePage(1); }}
                className="bg-white border border-slate-200 rounded-full px-4 py-2 text-[12px] font-bold focus:outline-none shadow-sm cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
              </select>

              <div className="hidden sm:flex bg-white border border-slate-200 rounded-full p-1 shadow-sm">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-full transition-all ${viewMode === 'grid' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                    <rect x="1" y="1" width="5" height="5" rx="1" />
                    <rect x="10" y="1" width="5" height="5" rx="1" />
                    <rect x="1" y="10" width="5" height="5" rx="1" />
                    <rect x="10" y="10" width="5" height="5" rx="1" />
                  </svg>
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-full transition-all ${viewMode === 'list' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                    <rect x="1" y="2" width="14" height="2" rx="1" />
                    <rect x="1" y="7" width="14" height="2" rx="1" />
                    <rect x="1" y="12" width="14" height="2" rx="1" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
            {pageItems.length > 0 ? pageItems.map(p => (
              <article key={p.id} className={`bg-white rounded-2xl p-3 border border-slate-100 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 group ${viewMode === 'list' ? 'flex flex-col sm:flex-row gap-6' : ''}`}>
                <div className={`relative overflow-hidden rounded-xl ${viewMode === 'list' ? 'sm:w-1/3 h-52' : 'h-48'}`}>
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {p.isNew && <span className="bg-emerald-100 text-emerald-700 text-[9px] font-bold px-2 py-1 rounded-full uppercase">New</span>}
                  </div>
                  <button 
                    onClick={() => toggleFavorite(p.id)}
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full shadow-lg flex items-center justify-center transition-all active:scale-75 ${favorites.has(p.id) ? 'bg-rose-500 text-white' : 'bg-white/90 text-slate-400 hover:text-rose-500'}`}
                  >
                    {favorites.has(p.id) ? '♥' : '♡'}
                  </button>
                </div>

                <div className={`flex flex-col p-2 ${viewMode === 'list' ? 'sm:flex-1' : ''}`}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-bold text-slate-800 line-clamp-1">{p.title}</h3>
                    <span className="text-sm font-extrabold text-blue-700 whitespace-nowrap">{p.priceLabel}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mb-3">📍 {p.locationLabel}</p>
                  
                  <div className="flex flex-wrap gap-3 text-[10px] font-bold text-slate-500 uppercase mb-4">
                    <span>📐 {p.sqft} sqft</span>
                    {p.beds > 0 && <span>🛏 {p.beds} Beds</span>}
                    <span>🛁 {p.baths} Baths</span>
                  </div>

                  <div className="flex gap-2 mt-auto">
                    <button className="flex-1 py-2.5 bg-slate-900 text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-md">View Details</button>
                    <button className="flex-1 py-2.5 bg-slate-100 text-slate-800 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-slate-200 transition-all border border-slate-200">Contact</button>
                  </div>
                </div>
              </article>
            )) : (
              <div className="col-span-full py-20 text-center">
                <p className="text-slate-400 font-medium">No properties match your filters.</p>
                <button onClick={() => setCity('')} className="mt-4 text-blue-600 font-bold hover:underline">Clear all filters</button>
              </div>
            )}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-end items-center gap-2 mt-8">
              <button 
                disabled={activePage === 1}
                onClick={() => setActivePage(prev => prev - 1)}
                className="h-9 px-4 rounded-full border border-slate-200 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
              >
                Previous
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActivePage(i + 1)}
                  className={`w-9 h-9 rounded-full text-xs font-bold transition-all ${activePage === i + 1 ? 'bg-slate-900 text-white shadow-lg scale-110' : 'border border-slate-200 hover:bg-slate-50'}`}
                >
                  {i + 1}
                </button>
              ))}
              <button 
                disabled={activePage === totalPages}
                onClick={() => setActivePage(prev => prev + 1)}
                className="h-9 px-4 rounded-full border border-slate-200 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>
    </section>
  );
};

export default PropertiesListing;
