
import React, { useState, useEffect } from 'react';
import { ListingProperty } from '../types';

interface SinglePropertyPageProps {
  property: ListingProperty;
}

const SinglePropertyPage: React.FC<SinglePropertyPageProps> = ({ property }) => {
  // Hero Slider State
  const [lsIndex, setLsIndex] = useState(0);
  const heroSlides = property.galleryImages?.slice(0, 3).map(img => ({
    bg: img,
    title: property.title,
    subtitle: "Premium Properties",
    cta: "Explore Layout",
    card: {
      mapLink: "View larger map",
      badge: `${property.totalUnits || '10+'} Units`,
      mapImg: property.masterPlanImage || property.image,
      location: property.locationLabel,
      meta: property.type,
      price: property.priceLabel,
      unit: ""
    }
  })) || [{
    bg: property.image,
    title: property.title,
    subtitle: "Premium Properties",
    cta: "Explore Layout",
    card: {
      mapLink: "View larger map",
      badge: "Available",
      mapImg: property.image,
      location: property.locationLabel,
      meta: property.type,
      price: property.priceLabel,
      unit: ""
    }
  }];

  // Gallery State
  const [galleryIdx, setGalleryIdx] = useState(0);
  const galleryItems = property.galleryImages || [property.image];

  // Other Layouts Slider State
  const [olIndex, setOlIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLsIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="bg-white font-sans text-gray-900">
      {/* 1. HERO SLIDER SECTION */}
      <section className="relative w-full h-[520px] overflow-hidden bg-black text-white">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
          style={{ backgroundImage: `url('${heroSlides[lsIndex].bg}')` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 to-black/75"></div>

        {/* Centered Content */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-5xl font-bold tracking-[0.1em] uppercase mb-3">
              {heroSlides[lsIndex].title}
            </h1>
            <p className="text-sm md:text-base mb-8 opacity-90 tracking-widest">{heroSlides[lsIndex].subtitle}</p>
            <button className="px-8 py-3 bg-[#ffc94b] text-[#111827] rounded-full font-bold shadow-2xl hover:scale-105 transition-all">
              {heroSlides[lsIndex].cta}
            </button>
          </div>
        </div>

        {/* Floating Property Card */}
        <div className="absolute right-4 md:right-16 bottom-4 md:bottom-10 z-20 hidden sm:block">
          <div className="w-64 bg-white rounded-2xl p-4 shadow-3xl text-[#111827] text-xs">
            <div className="flex justify-between items-center mb-2">
              <span className="text-blue-600 font-bold">View larger map</span>
              <span className="bg-[#111827] text-white px-2.5 py-1 rounded-full text-[10px] font-bold">
                {heroSlides[lsIndex].card.badge}
              </span>
            </div>
            <div className="h-32 w-full rounded-lg overflow-hidden mb-3">
              <img src={heroSlides[lsIndex].card.mapImg} className="w-full h-full object-cover" alt="Map" />
            </div>
            <div>
              <p className="font-bold mb-1">{heroSlides[lsIndex].card.location}</p>
              <p className="text-gray-500 mb-2">{heroSlides[lsIndex].card.meta}</p>
              <p className="text-sm font-extrabold">{heroSlides[lsIndex].card.price} {heroSlides[lsIndex].card.unit}</p>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <button onClick={() => setLsIndex((p) => (p - 1 + heroSlides.length) % heroSlides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-2xl bg-black/20 hover:bg-black/40 transition-all z-20">‹</button>
        <button onClick={() => setLsIndex((p) => (p + 1) % heroSlides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-2xl bg-black/20 hover:bg-black/40 transition-all z-20">›</button>
      </section>

      {/* 2. 3D LAYOUT VIDEO */}
      <section className="py-20 px-4 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">3D Layout Drive-Through</h2>
          <p className="text-sm text-gray-500 mb-8">Experience our layout through an immersive 3D animation walkthrough</p>
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-2xl">
            {property.videoUrl ? (
              <iframe 
                src={property.videoUrl.replace("watch?v=", "embed/")} 
                className="w-full h-full border-0" 
                allow="autoplay; encrypted-media" 
                allowFullScreen
              ></iframe>
            ) : (
              <div className="h-full flex items-center justify-center text-white/50 italic">Virtual tour not available</div>
            )}
          </div>
          <p className="text-[10px] text-gray-400 mt-6 uppercase tracking-widest">Take a virtual tour of our thoughtfully designed layout</p>
        </div>
      </section>

      {/* 3. PROPERTY GALLERY */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold tracking-[0.2em] uppercase text-gray-900 mb-2">GALLERY</h2>
            <p className="text-sm text-gray-500">Explore our stunning property collection</p>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-3xl mb-4 group h-[450px]">
            <img src={galleryItems[galleryIdx]} className="w-full h-full object-cover transition-all duration-700 animate-in fade-in" alt="Gallery Main" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="font-bold text-lg">{property.title} View</p>
            </div>
            <div className="absolute bottom-6 right-6 text-white/70 text-xs font-bold">
              {galleryIdx + 1} of {galleryItems.length}
            </div>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
            {galleryItems.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setGalleryIdx(i)}
                className={`flex-shrink-0 w-44 h-28 rounded-xl overflow-hidden border-2 transition-all ${galleryIdx === i ? 'border-blue-600 shadow-lg scale-95' : 'border-gray-200'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt={`Thumb ${i}`} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AMENITIES & FACILITIES (Exact 45-degree UI) */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Amenities & Facilities</h2>
          <p className="text-sm text-gray-500 mb-12">Discover the premium amenities designed to enhance your lifestyle</p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
            {property.amenities.map((amen, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-md flex flex-col items-center group hover:-translate-y-1 transition-all">
                <div className="w-14 h-14 mb-4 relative">
                  <div className="w-full h-full border-2 border-slate-900 rounded-2xl rotate-45 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
                    <span className="-rotate-45 text-2xl">✨</span>
                  </div>
                </div>
                <p className="text-[13px] font-bold text-gray-900 mb-1">{amen}</p>
                <p className="text-[11px] text-gray-500">Premium quality</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto bg-slate-950 text-white p-8 rounded-2xl shadow-3xl">
             <h4 className="font-bold mb-2">Premium Living Experience</h4>
             <p className="text-xs leading-relaxed text-gray-400">{property.description}</p>
          </div>
        </div>
      </section>

      {/* 5. MASTER PLAN */}
      <section className="py-20 px-4 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Master Plan</h2>
            <p className="text-sm text-gray-500">Comprehensive layout design with strategic planning</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.75fr_1fr] gap-6">
            <div className="bg-white p-4 rounded-[32px] shadow-lg border border-gray-100 flex items-center justify-center overflow-hidden">
               <img src={property.masterPlanImage || property.image} className="w-full h-auto rounded-2xl" alt="Master Plan" />
            </div>
            <div className="bg-white p-8 rounded-[32px] shadow-lg border border-gray-100">
               <h4 className="font-bold text-sm mb-6">Legend & Details</h4>
               <div className="space-y-4 mb-8">
                  {[
                    { label: 'R1', desc: 'Residential Plots', color: 'bg-blue-600' },
                    { label: 'G1', desc: 'Green Spaces', color: 'bg-green-600' },
                    { label: 'C1', desc: 'Commercial Area', color: 'bg-orange-500' },
                    { label: 'CH', desc: 'Club House', color: 'bg-red-600' },
                    { label: 'SG', desc: 'Security Gate', color: 'bg-slate-900' }
                  ].map(item => (
                    <div key={item.label} className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${item.color}`}></span>
                      <span className="font-bold text-[11px] w-6">{item.label}</span>
                      <span className="text-gray-500 text-[11px]">{item.desc}</span>
                    </div>
                  ))}
               </div>
               <div className="pt-6 border-t border-gray-100 space-y-2">
                 <div className="flex justify-between text-[11px]">
                   <span className="text-gray-500">Total Area:</span>
                   <span className="font-bold">{property.totalArea || '25.5 Acres'}</span>
                 </div>
                 <div className="flex justify-between text-[11px]">
                   <span className="text-gray-500">Total Units:</span>
                   <span className="font-bold">{property.totalUnits || '180 Units'}</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. KEY TRANSPORT & ADDRESS */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Key Transport & Address</h2>
            <p className="text-sm text-gray-500">Strategically located with excellent connectivity</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col">
               <div className="relative h-[400px]">
                 <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5!2d77.6!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA3N8KwMzYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1" className="w-full h-full border-0"></iframe>
                 <div className="absolute top-4 left-4 bg-slate-950 text-white px-4 py-2 rounded-full text-[10px] font-bold shadow-2xl flex items-center gap-2">
                    <span className="bg-blue-600 w-2 h-2 rounded-full"></span> {property.locationLabel}
                 </div>
               </div>
               <div className="p-6 bg-white border-t border-gray-100">
                  <h4 className="font-bold text-sm mb-2">Property Address</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{property.locationLabel}, {property.city}</p>
               </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col">
               <h4 className="font-bold text-sm mb-6">Nearby Facilities</h4>
               <div className="space-y-6">
                 {property.connectivity?.map((conn, idx) => (
                   <div key={idx} className="flex gap-4 items-start">
                     <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-lg shadow-sm border border-gray-100">{conn.icon}</div>
                     <div>
                       <p className="text-xs font-bold text-gray-900">{conn.title}</p>
                       <p className="text-[10px] text-gray-500">{conn.dist} • {conn.time} drive</p>
                     </div>
                   </div>
                 )) || (
                   <p className="text-xs text-gray-400 italic">No facility info available</p>
                 )}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ENQUIRY FORM */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold tracking-[0.2em] uppercase text-gray-900 mb-2">SEND ENQUIRY</h2>
            <p className="text-sm text-gray-500">Get in touch with us for more information</p>
          </div>

          <div className="bg-white rounded-2xl shadow-3xl overflow-hidden border border-gray-50">
             <div className="bg-gradient-to-br from-[#021634] via-[#06448c] to-[#1d9bf0] p-6 text-center text-white">
                <h4 className="font-bold text-sm mb-1">Contact Our Team</h4>
                <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Personalized Property Guidance</p>
             </div>
             
             <form className="p-8 space-y-6" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Full Name *</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-xs font-bold focus:ring-2 focus:ring-blue-100 outline-none" placeholder="Enter name" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Mobile *</label>
                    <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-xs font-bold focus:ring-2 focus:ring-blue-100 outline-none" placeholder="+91 XXXXX" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Email Address *</label>
                  <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-xs font-bold focus:ring-2 focus:ring-blue-100 outline-none" placeholder="hello@company.com" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Message</label>
                  <textarea rows={3} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-xs font-medium focus:ring-2 focus:ring-blue-100 outline-none resize-none" placeholder="Inquiry details..."></textarea>
                </div>
                <button className="w-full py-4 bg-[#ffc94b] text-[#111827] font-black uppercase tracking-widest text-[11px] rounded-lg shadow-xl active:scale-95 transition-all">Submit Enquiry</button>
             </form>
             
             <div className="p-8 pt-0 border-t border-gray-50 grid grid-cols-2 gap-4 text-center">
                <div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Call Us</p>
                   <p className="text-[11px] font-black text-slate-900">+91 99168 52260</p>
                   <p className="text-[11px] font-black text-slate-900">+91 99009 03886</p>
                </div>
                <div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Visit Us</p>
                   <p className="text-[11px] font-black text-slate-900">Mon - Sat</p>
                   <p className="text-[10px] font-bold text-rose-500 uppercase tracking-tighter">Tue Closed</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 8. OTHER LAYOUTS */}
      <section className="py-20 px-8 bg-gray-50 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Other Layouts</h2>
              <p className="text-sm text-gray-500">Explore our diverse portfolio</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setOlIndex(p => Math.max(0, p - 1))} className="w-9 h-9 rounded-full border border-gray-300 bg-white flex items-center justify-center text-lg hover:bg-gray-50">‹</button>
              <button onClick={() => setOlIndex(p => Math.min(2, p + 1))} className="w-9 h-9 rounded-full border border-gray-300 bg-white flex items-center justify-center text-lg hover:bg-gray-50">›</button>
            </div>
          </div>

          <div 
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${olIndex * 33.33}%)` }}
          >
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex-shrink-0 w-full md:w-[calc(33.333%-16px)] bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <div className="relative h-44 overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=600&q=80`} className="w-full h-full object-cover" alt="Other" />
                  <span className="absolute top-4 right-4 bg-orange-500 text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase">New</span>
                </div>
                <div className="p-5 flex flex-col gap-3">
                  <div>
                    <p className="font-bold text-sm">Singapore Layout</p>
                    <p className="text-[10px] text-gray-400">International style community</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Modern', 'Security', 'ROI'].map(t => <span key={t} className="bg-gray-50 px-2 py-1 rounded-full text-[9px] font-bold text-gray-400 uppercase">{t}</span>)}
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                    <span className="font-bold text-xs text-blue-700">₹45 Lac+</span>
                    <button className="text-[10px] font-black uppercase text-slate-900 border-b-2 border-slate-900">Details →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SinglePropertyPage;
