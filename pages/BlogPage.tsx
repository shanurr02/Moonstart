
import React, { useState, useEffect } from 'react';

// --- DATA ---
const LATEST_POSTS = [
  { tag: "BUYING GUIDE", title: "Top 5 Luxury Villas to Invest in 2024", text: "Explore exceptional villa options that combine luxury living with investment potential in today's dynamic real estate market." },
  { tag: "MARKET TRENDS", title: "10 Tips for First-Time Home Buyers", text: "Essential advice and insights for navigating your first home purchase with confidence and informed decision-making." },
  { tag: "MARKET TRENDS", title: "Is Now the Right Time to Sell Your Home?", text: "Understand market indicators and timing strategies before listing your property for sale." },
  { tag: "LIFESTYLE", title: "Design Ideas to Maximise Small Spaces", text: "Smart interior solutions to create spacious-feeling, functional living spaces." },
  { tag: "INVESTMENT", title: "How to Build a Profitable Rental Portfolio", text: "A step-by-step guide to selecting and managing rental properties for long-term gains." }
];

const IMAGE_CARDS = [
  { title: "Home Buying Guide", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80", subtitle: "Future trends in Mumbai real estate what to expect for urban living", text: "Complete guides and tips for first-time and experienced home buyers.", date: "Dec 18, 2024" },
  { title: "Real Estate Trends", image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80", subtitle: "Future trends in Mumbai real estate what to expect for urban living", text: "Stay updated with the latest price movements, trends & opportunities.", date: "Dec 18, 2024" },
  { title: "Investment Strategies", image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80", subtitle: "Future trends in Mumbai real estate what to expect for urban living", text: "Learn about powerful real estate investment & diversification strategies.", date: "Dec 18, 2024" },
  { title: "Interior Design Ideas", image: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80", subtitle: "Create warm, modern spaces in your new home", text: "Design inspiration and layout tips to make the most of every room.", date: "Dec 12, 2024" }
];

const HERO_SLIDES = [
  { title: "How to Budget for Buying a New Home", category: "HOME BUYING", date: "December 20, 2024", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=2000&q=80" },
  { title: "Top 5 Luxury Villas to Invest in 2024", category: "LUXURY REAL ESTATE", date: "November 02, 2024", image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2000&q=80" },
  { title: "Real Estate Trends You Should Know", category: "MARKET TRENDS", date: "October 12, 2024", image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=2000&q=80" }
];

const MARKET_SLIDES = [
  { title: "Chennai Real Estate Market 2025-26: Trends, Prices & Investment Hotspots", tag: "Market Analysis", date: "December 22, 2024", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=2000&q=80" },
  { title: "Why Whitefield is the Next Big Hub for Premium Living", tag: "Location Insight", date: "December 18, 2024", image: "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=2000&q=80" }
];

interface BlogPageProps {
  onNavigate: (page: any) => void;
}

const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
  // Slider Indices
  const [latestIdx, setLatestIdx] = useState(0);
  const [imageIdx, setImageIdx] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);
  const [marketIdx, setMarketIdx] = useState(0);

  // Auto-play effects
  useEffect(() => {
    const timer = setInterval(() => setHeroIdx(p => (p + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setMarketIdx(p => (p + 1) % MARKET_SLIDES.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      
      {/* SECTION 1: BLOG HERO */}
      <section className="relative w-full h-[300px] md:h-[400px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
             src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80" 
             className="w-full h-full object-cover" 
             alt="Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20"></div>
        </div>
        <div className="relative z-10 w-full max-w-[1180px] px-6 md:px-10 flex items-center justify-center md:justify-start h-full">
          <div className="flex gap-2 md:gap-4 scale-75 md:scale-100">
            {['B','L','O','G'].map((char, i) => (
              <span key={i} className={`flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-[#fbe6aa] rounded-xl text-3xl md:text-5xl font-black tracking-widest text-[#b45309] shadow-2xl transition-transform ${i%2===0 ? 'rotate-[-6deg] translate-y-2' : 'rotate-[4deg] -translate-y-2'}`}>
                {char}
              </span>
            ))}
          </div>
          
          <article 
            onClick={() => onNavigate('single-blog')}
            className="absolute right-[5%] md:right-[13%] bottom-[10%] md:bottom-[16%] w-[260px] md:w-[320px] bg-white rounded-2xl p-5 shadow-2xl hidden lg:block border border-gray-100 cursor-pointer hover:-translate-y-2 hover:shadow-xl transition-all duration-500"
          >
            <div className="inline-block px-3 py-1 rounded-full bg-slate-100 text-[9px] font-black text-slate-500 mb-3 uppercase tracking-[0.2em]">Real Estate</div>
            <h3 className="text-base font-black leading-tight text-slate-900 mb-2">Upcoming Property Viewings: Exceptional Spaces...</h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">Discover the most sought-after properties in your area with our expert guidance.</p>
            <button className="bg-[#f59e0b] text-white text-[10px] font-black px-5 py-2.5 rounded-xl shadow-lg hover:brightness-105 transition-all uppercase tracking-widest">Read More</button>
          </article>
        </div>
      </section>

      {/* SECTION 2: LATEST BLOG POSTS */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-[1180px] mx-auto relative md:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">Our Latest <span className="text-amber-500">Updates</span></h2>
            <div className="flex gap-2">
              <button onClick={() => setLatestIdx(p => Math.max(0, p - 1))} className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-xl shadow-sm hover:bg-slate-50 transition-colors">‹</button>
              <button onClick={() => setLatestIdx(p => Math.min(LATEST_POSTS.length - 1, p + 1))} className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-xl shadow-sm hover:bg-slate-50 transition-colors">›</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LATEST_POSTS.slice(latestIdx, latestIdx + 3).map((post, i) => (
              <article 
                key={i} 
                onClick={() => onNavigate('single-blog')}
                className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 flex flex-col items-start transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer"
              >
                <div className="inline-block px-3 py-1 bg-amber-50 text-[9px] font-black text-amber-600 rounded-full mb-4 tracking-widest uppercase">{post.tag}</div>
                <h3 className="text-lg font-black text-slate-900 mb-3 leading-tight tracking-tight">{post.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6 line-clamp-3">{post.text}</p>
                <button className="text-amber-600 text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">Read Story <span>→</span></button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: IMAGE CARDS SLIDER */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-[1180px] mx-auto relative">
          <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-6 md:pb-0 hide-scrollbar">
            {IMAGE_CARDS.map((post, i) => (
              <article 
                key={i} 
                onClick={() => onNavigate('single-blog')}
                className="min-w-[280px] md:min-w-0 flex-1 bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-50 group cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={post.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={post.title} />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent"></div>
                  <h3 className="absolute top-5 left-5 text-white text-xs font-black uppercase tracking-widest drop-shadow-lg">{post.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-[14px] font-black text-slate-900 leading-snug mb-2 uppercase tracking-tight line-clamp-2">{post.subtitle}</p>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6 line-clamp-2">{post.text}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                    <button className="text-[10px] font-black text-slate-900 uppercase tracking-widest bg-slate-50 px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors">Know More</button>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: HERO BLOG SLIDER */}
      <section className="max-w-[1180px] mx-auto py-10 px-4">
        <div 
          onClick={() => onNavigate('single-blog')}
          className="relative h-[300px] md:h-[400px] rounded-[32px] overflow-hidden group shadow-2xl cursor-pointer"
        >
          <div 
             className="absolute inset-0 bg-center bg-cover transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100" 
             style={{ backgroundImage: `url('${HERO_SLIDES[heroIdx].image}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20"></div>
          </div>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 md:p-12 text-white">
            <div className="text-[10px] font-black opacity-90 mb-3 flex flex-wrap justify-center items-center gap-3 tracking-[0.2em] uppercase">
              {HERO_SLIDES[heroIdx].date}
              <span className="bg-amber-400 text-slate-900 px-3 py-1 rounded-full text-[9px]">{HERO_SLIDES[heroIdx].category}</span>
            </div>
            <h2 className="text-2xl md:text-5xl font-black uppercase tracking-tighter mb-8 leading-tight max-w-3xl drop-shadow-2xl">{HERO_SLIDES[heroIdx].title}</h2>
            <button className="bg-white text-slate-900 text-[11px] font-black px-10 py-4 rounded-2xl shadow-2xl active:scale-95 transition-transform uppercase tracking-widest">Read Article</button>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button key={i} onClick={(e) => { e.stopPropagation(); setHeroIdx(i); }} className={`h-1.5 rounded-full transition-all duration-500 ${heroIdx === i ? 'bg-amber-400 w-8' : 'bg-white/30 w-4'}`}></button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: 2 IMAGE BLOG CARDS (STACK ON MOBILE) */}
      <section className="bg-slate-50 py-20 px-4">
        <div className="max-w-4xl mx-auto flex flex-col gap-10">
          <article 
            onClick={() => onNavigate('single-blog')}
            className="flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-lg h-auto md:h-60 group border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 cursor-pointer"
          >
            <div className="w-full md:w-[45%] h-52 md:h-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Whitefield" />
            </div>
            <div className="w-full md:w-[55%] p-8 md:p-10 flex flex-col justify-center">
              <h2 className="text-xl md:text-2xl font-black text-slate-900 leading-tight mb-4 tracking-tight">Why Whitefield is a Top Choice for Luxury</h2>
              <div className="flex gap-5 items-center text-[10px] text-slate-400 font-black uppercase tracking-widest">
                <span>Dec 10, 2024</span>
                <span className="flex items-center gap-1.5 text-blue-500">👁️ 1.2k views</span>
              </div>
            </div>
          </article>

          <article 
            onClick={() => onNavigate('single-blog')}
            className="flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-lg h-auto md:h-60 group border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 cursor-pointer"
          >
            <div className="w-full md:w-[45%] h-52 md:h-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1502673530728-f79b4cab31b1?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Prestige" />
            </div>
            <div className="w-full md:w-[55%] p-8 md:p-10 flex flex-col justify-center">
              <h2 className="text-xl md:text-2xl font-black text-slate-900 leading-tight mb-4 tracking-tight">Wellness Living at Prestige Icon Residences</h2>
              <div className="flex gap-5 items-center text-[10px] text-slate-400 font-black uppercase tracking-widest">
                <span>Dec 08, 2024</span>
                <span className="flex items-center gap-1.5 text-blue-500">👁️ 896 views</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 6: MARKET SLIDER (RESIZED FOR MOBILE) */}
      <section className="max-w-[1180px] mx-auto py-16 px-4">
        <div 
          onClick={() => onNavigate('single-blog')}
          className="relative h-[240px] md:h-[320px] rounded-[32px] overflow-hidden shadow-2xl group cursor-pointer"
        >
          <div 
            className="absolute inset-0 bg-center bg-cover transition-opacity duration-500"
            style={{ backgroundImage: `url('${MARKET_SLIDES[marketIdx].image}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
          </div>
          
          <div className="absolute bottom-8 left-8 right-8 md:right-40 text-white">
            <div className="flex flex-wrap items-center gap-3 text-[9px] md:text-[10px] font-black uppercase tracking-widest mb-3 opacity-90">
              <span>{MARKET_SLIDES[marketIdx].date}</span>
              <span className="bg-blue-600 px-3 py-1 rounded-full">{MARKET_SLIDES[marketIdx].tag}</span>
            </div>
            <h2 className="text-xl md:text-3xl font-black leading-tight max-w-2xl tracking-tight uppercase">{MARKET_SLIDES[marketIdx].title}</h2>
          </div>

          <div className="absolute top-8 right-8 flex gap-2">
            <button onClick={(e) => { e.stopPropagation(); setMarketIdx(p => (p - 1 + MARKET_SLIDES.length) % MARKET_SLIDES.length)}} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 flex items-center justify-center hover:bg-white/40 transition-all">‹</button>
            <button onClick={(e) => { e.stopPropagation(); setMarketIdx(p => (p + 1) % MARKET_SLIDES.length)}} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 flex items-center justify-center hover:bg-white/40 transition-all">›</button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default BlogPage;
