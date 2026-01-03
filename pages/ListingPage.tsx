
import React, { useState, useMemo, useEffect } from 'react';
import { ListingProperty } from '../types';
import { COMMUNITY_FAQS } from '../constants';

const PAGE_SIZE = 6;

interface ListingPageProps {
  onNavigate: (page: any, id?: number) => void;
  properties: ListingProperty[];
  initialFilters?: {
    city?: string;
    type?: string;
    maxPrice?: number;
  };
}

const ListingPage: React.FC<ListingPageProps> = ({ onNavigate, properties, initialFilters }) => {
  // Filter States
  const [city, setCity] = useState(initialFilters?.city || '');
  const [maxPrice, setMaxPrice] = useState(initialFilters?.maxPrice || 500);
  const [propertyType, setPropertyType] = useState(initialFilters?.type || '');
  const [bedroomFilter, setBedroomFilter] = useState('');
  const [furnishing, setFurnishing] = useState('');
  const [amenities, setAmenities] = useState<string[]>([]);
  
  // UI States
  const [sort, setSort] = useState('newest');
  const [listView, setListView] = useState(false);
  const [activePage, setActivePage] = useState(1);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  
  // Bottom Section States
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  // Apply initial filters if they change (e.g., searching again from another context)
  useEffect(() => {
    if (initialFilters) {
      if (initialFilters.city !== undefined) setCity(initialFilters.city);
      if (initialFilters.type !== undefined) setPropertyType(initialFilters.type);
      if (initialFilters.maxPrice !== undefined) setMaxPrice(initialFilters.maxPrice);
      setActivePage(1);
    }
  }, [initialFilters]);

  const toggleAmenity = (val: string) => {
    setAmenities(prev => prev.includes(val) ? prev.filter(a => a !== val) : [...prev, val]);
  };

  const toggleFavorite = (id: number) => {
    const next = new Set(favorites);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setFavorites(next);
  };

  const filteredItems = useMemo(() => {
    let list = properties.filter(p => p.priceLac <= maxPrice);
    if (city) list = list.filter(p => p.city === city);
    if (propertyType) list = list.filter(p => p.type === propertyType);
    if (furnishing) list = list.filter(p => p.furnishing === furnishing);
    if (bedroomFilter) {
      if (bedroomFilter === "4+") list = list.filter(p => p.beds >= 4);
      else list = list.filter(p => p.beds === Number(bedroomFilter));
    }
    if (amenities.length) {
      list = list.filter(p => amenities.every(a => p.amenities.includes(a)));
    }

    if (sort === 'priceLow') list.sort((a, b) => a.priceLac - b.priceLac);
    else if (sort === 'priceHigh') list.sort((a, b) => b.priceLac - a.priceLac);
    else list.sort((a, b) => b.createdAt - a.createdAt);

    return list;
  }, [properties, city, maxPrice, propertyType, bedroomFilter, furnishing, amenities, sort]);

  const totalPages = Math.ceil(filteredItems.length / PAGE_SIZE);
  const pageItems = filteredItems.slice((activePage - 1) * PAGE_SIZE, activePage * PAGE_SIZE);

  return (
    <div className="bg-[#f5f5f8] min-h-screen font-sans pb-20">
      <div className="max-w-[1180px] mx-auto px-4 py-8 lg:grid lg:grid-cols-[280px_1fr] gap-6">
        
        {/* FILTERS PANEL */}
        <aside className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 flex flex-col gap-5 h-fit self-start mb-8 lg:mb-0 animate-reveal-up">
          <div className="text-sm font-bold text-gray-900 mb-1 uppercase tracking-widest">Filters</div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-semibold text-gray-800">Location</label>
            <div className="relative">
              <select 
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#f9fafb] border border-gray-200 rounded-lg p-2 text-sm appearance-none outline-none focus:ring-2 focus:ring-slate-200"
              >
                <option value="">Select city</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none w-2 h-2 border-r border-b border-gray-400 rotate-45"></div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-semibold text-gray-800">Price Range</label>
            <div className="flex justify-between text-[11px] text-gray-500 mb-1">
              <span>₹10 Lac</span>
              <span className="text-gray-900 font-bold">₹{maxPrice} Lac</span>
            </div>
            <input 
              type="range" min="10" max="500" value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1 bg-gray-900 rounded-lg appearance-none outline-none cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-semibold text-gray-800">Property Type</label>
            <div className="space-y-1.5">
              {[
                { label: 'Any', value: '' },
                { label: 'Apartment', value: 'Apartment' },
                { label: 'Villa', value: 'Villa' },
                { label: 'House', value: 'House' },
                { label: 'Commercial', value: 'Commercial' }
              ].map(opt => (
                <label key={opt.label} className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                  <input 
                    type="radio" name="ptype" value={opt.value}
                    checked={propertyType === opt.value}
                    onChange={() => setPropertyType(opt.value)}
                    className="w-3 h-3 accent-gray-900" 
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-semibold text-gray-800">Bedrooms</label>
            <div className="flex gap-1.5">
              {['', '1', '2', '3', '4+'].map(bed => (
                <button 
                  key={bed}
                  onClick={() => setBedroomFilter(bed)}
                  className={`flex-1 text-center py-1.5 text-[11px] rounded-full border transition-all ${
                    bedroomFilter === bed ? 'bg-gray-900 text-white border-gray-900' : 'bg-[#f9fafb] border-gray-200 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  {bed || 'Any'}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => { setCity(''); setMaxPrice(500); setPropertyType(''); setBedroomFilter(''); setFurnishing(''); setAmenities([]); setActivePage(1); }}
            className="w-full py-2.5 bg-gray-900 text-white rounded-full text-xs font-semibold mt-2 hover:bg-gray-800 transition-colors"
          >
            Reset Filters
          </button>
        </aside>

        {/* RESULTS PANEL */}
        <main className="flex flex-col gap-4">
          <div className="flex items-center justify-between mb-1 animate-reveal-down">
            <div className="text-sm text-gray-500">
              Showing <span className="font-bold text-gray-900">{filteredItems.length} properties</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select 
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-white border border-gray-200 rounded-full px-4 py-1.5 text-xs font-semibold appearance-none outline-none cursor-pointer pr-8"
                >
                  <option value="newest">Newest First</option>
                  <option value="priceLow">Price: Low to High</option>
                  <option value="priceHigh">Price: High to Low</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none w-1.5 h-1.5 border-r border-b border-gray-400 rotate-45"></div>
              </div>

              <div className="flex bg-white border border-gray-200 rounded-full overflow-hidden">
                <button 
                  onClick={() => setListView(false)}
                  className={`p-1.5 transition-colors ${!listView ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-gray-50'}`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                    <rect x="1" y="1" width="5" height="5" rx="1" />
                    <rect x="10" y="1" width="5" height="5" rx="1" />
                    <rect x="1" y="10" width="5" height="5" rx="1" />
                    <rect x="10" y="10" width="5" height="5" rx="1" />
                  </svg>
                </button>
                <button 
                  onClick={() => setListView(true)}
                  className={`p-1.5 transition-colors ${listView ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-gray-50'}`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                    <rect x="1" y="2" width="14" height="2" rx="1" />
                    <rect x="1" y="7" width="14" height="2" rx="1" />
                    <rect x="1" y="12" width="14" height="2" rx="1" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className={`grid gap-4 ${listView ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'}`}>
            {pageItems.length > 0 ? pageItems.map((p, idx) => (
              <article 
                key={p.id} 
                onClick={() => onNavigate('property', p.id)}
                className={`bg-white rounded-xl p-2.5 shadow-md flex flex-col gap-2 group border border-gray-50 hover:shadow-xl transition-all cursor-pointer animate-reveal-up stagger-${(idx % 5) + 1} ${listView ? 'md:flex-row md:items-start' : ''}`}
              >
                <div className={`relative rounded-lg overflow-hidden ${listView ? 'md:w-1/3 h-44' : 'h-44'}`}>
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={p.title} />
                  <div className="absolute top-2 left-2 flex justify-between w-[calc(100%-16px)]">
                    {p.isNew ? <span className="bg-emerald-50 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">New</span> : <span></span>}
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(p.id); }}
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-sm transition-all active:scale-75 ${favorites.has(p.id) ? 'bg-rose-50 text-white' : 'bg-white/80 text-gray-400 hover:text-rose-500'}`}
                    >
                      {favorites.has(p.id) ? '♥' : '♡'}
                    </button>
                  </div>
                </div>

                <div className={`flex flex-col p-1 ${listView ? 'md:flex-1' : ''}`}>
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className="text-[13px] font-bold text-gray-900 truncate pr-2">{p.title}</h3>
                    <span className="text-[13px] font-extrabold text-gray-950 whitespace-nowrap">₹{p.priceLac} Lac</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mb-2">📍 {p.locationLabel}</p>
                  
                  <div className="flex flex-wrap gap-2 text-[11px] text-gray-500 mb-4">
                    <span>{p.sqft} sqft</span>
                    <span className="before:content-['•'] before:mr-2">{p.beds} Beds</span>
                    <span className="before:content-['•'] before:mr-2">{p.baths} Baths</span>
                  </div>

                  <div className="mt-auto">
                    <button className="w-full py-2 bg-gray-900 text-white rounded-full text-[11px] font-semibold hover:bg-gray-800 transition-all active:scale-95 shadow-md">
                      View Details
                    </button>
                  </div>
                </div>
              </article>
            )) : (
              <div className="col-span-full py-16 text-center text-gray-400 animate-fade-scale">No properties match your filters.</div>
            )}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-end items-center gap-2 mt-4 text-[11px] text-gray-500 animate-reveal-up">
              <button 
                disabled={activePage === 1}
                onClick={() => setActivePage(prev => prev - 1)}
                className="px-3 h-7 rounded-full border border-gray-200 bg-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActivePage(i + 1)}
                  className={`w-7 h-7 rounded-full border transition-all ${activePage === i + 1 ? 'bg-gray-900 text-white border-gray-900' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                >
                  {i + 1}
                </button>
              ))}
              <button 
                disabled={activePage === totalPages}
                onClick={() => setActivePage(prev => prev + 1)}
                className="px-3 h-7 rounded-full border border-gray-200 bg-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>

      {/* ADDITIONAL SECTIONS RESTORED */}
      <div className="max-w-[1180px] mx-auto px-4 mt-16 space-y-16 animate-reveal-up">
        {/* ABOUT US SECTION */}
        <section className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">About Our Premium Community</h2>
          <div className="text-sm text-gray-600 leading-relaxed max-w-4xl">
            <p className="mb-4">
              At Moon Star Builders, we define our projects by location, luxury, and legacy. Our featured properties represent the pinnacle of urban living, carefully selected to offer both immediate comfort and long-term appreciation.
            </p>
            <div className={`overflow-hidden transition-all duration-500 ${aboutExpanded ? 'max-h-[500px] opacity-100 mb-4' : 'max-h-0 opacity-0'}`}>
              <p>
                Whether it's an upcoming residential project on Al Hudayriyat Island or a luxury villa in the heart of Mumbai, each development features spacious homes designed with elegant appeal. We integrate natural spaces and modern amenities like schools, parks, and retail hubs to create a hollistic living environment that evolves with your needs.
              </p>
            </div>
            <button 
              onClick={() => setAboutExpanded(!aboutExpanded)}
              className="text-blue-600 font-bold hover:underline"
            >
              {aboutExpanded ? 'Read Less' : 'Read More'}
            </button>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Community FAQ</h2>
            <p className="text-sm text-gray-500">Frequently asked questions about properties in our major hubs.</p>
          </div>
          
          <div className="space-y-3">
            {COMMUNITY_FAQS.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
                <button 
                  onClick={() => setActiveFaqIndex(activeFaqIndex === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left group transition-colors"
                >
                  <span className={`text-[15px] font-bold transition-colors ${activeFaqIndex === idx ? 'text-blue-600' : 'text-gray-900 group-hover:text-blue-600'}`}>
                    {faq.question}
                  </span>
                  <span className={`text-xl transition-transform duration-300 ${activeFaqIndex === idx ? 'rotate-45 text-blue-600' : 'text-gray-400 group-hover:text-blue-600'}`}>+</span>
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${activeFaqIndex === idx ? 'max-h-40 opacity-100 border-t border-gray-50' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 py-5 text-sm text-gray-500 leading-relaxed bg-gray-50/30">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ListingPage;
