
import React, { useState, useEffect } from 'react';
import { GALLERY_PROJECTS } from '../constants';

const GalleryPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<keyof typeof GALLERY_PROJECTS | null>(null);
  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  const openModal = (id: keyof typeof GALLERY_PROJECTS) => {
    setCurrentProject(id);
    setCurrentImgIdx(0);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalOpen(false);
    setCurrentProject(null);
    document.body.style.overflow = 'auto';
  };

  const nextImg = () => {
    if (!currentProject) return;
    setCurrentImgIdx((prev) => (prev + 1) % GALLERY_PROJECTS[currentProject].images.length);
  };

  const prevImg = () => {
    if (!currentProject) return;
    const len = GALLERY_PROJECTS[currentProject].images.length;
    setCurrentImgIdx((prev) => (prev - 1 + len) % len);
  };

  // Auto-play modal slider
  useEffect(() => {
    let timer: any;
    if (modalOpen) {
      timer = setInterval(nextImg, 3000);
    }
    return () => clearInterval(timer);
  }, [modalOpen, currentImgIdx]);

  return (
    <div className="bg-[#020617] text-white min-h-screen font-sans">
      <style>{`
        @keyframes zoomBg {
          from { transform: scale(1.05); }
          to { transform: scale(1.15); }
        }
        .animate-zoom {
          animation: zoomBg 18s ease-in-out infinite alternate;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden px-4 py-24">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/35 to-[#020617]/90 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80" 
            className="w-full h-full object-cover animate-zoom" 
            alt="Hero Background" 
          />
        </div>

        <div className="relative z-20 text-center max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className="inline-block px-5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-bold tracking-[0.15em] uppercase mb-6 text-orange-500">
            Moonstar Builders
          </span>
          <h1 className="text-4xl md:text-7xl font-black leading-[1.1] mb-6 tracking-tight">
            Crafting Iconic Spaces<br />That Define Lifestyles
          </h1>
          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-10">
            Premium residential, commercial, and hospitality developments built
            with innovation, elegance, and precision.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#projects" className="px-8 py-3.5 bg-[#f97316] text-white rounded-full font-bold shadow-[0_10px_40px_rgba(249,115,22,0.45)] hover:-translate-y-1 transition-all active:scale-95">
              View Projects
            </a>
            <button className="px-8 py-3.5 border border-white/35 rounded-full font-bold backdrop-blur-md hover:bg-white/10 transition-all active:scale-95">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* PROJECT GRID */}
      <section id="projects" className="max-w-[1300px] mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(Object.entries(GALLERY_PROJECTS) as [keyof typeof GALLERY_PROJECTS, any][]).map(([id, p]) => (
            <div 
              key={id} 
              onClick={() => openModal(id)}
              className="group relative rounded-[20px] overflow-hidden bg-[#111827] shadow-2xl cursor-pointer hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500"
            >
              <div className="h-[280px] md:h-[340px] overflow-hidden">
                <img src={p.mainImg} className="w-full h-full object-cover group-hover:scale-105 group-hover:brightness-[0.4] transition-all duration-700" alt={p.title} />
              </div>
              
              <div className="absolute inset-x-3 bottom-3 p-4 rounded-xl bg-[#0f172a]/90 backdrop-blur-md border border-white/10 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 md:relative md:inset-x-0 md:bottom-0 md:rounded-none md:bg-transparent md:border-0 md:opacity-100 md:translate-y-0">
                <h3 className="text-lg font-bold mb-0.5">{p.title}</h3>
                <span className="text-xs font-medium text-white/70">{p.type} · {p.images.length} Photos</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {modalOpen && currentProject && (
        <div className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-5xl">
            {/* Close */}
            <button onClick={closeModal} className="absolute -top-12 right-0 md:top-4 md:-right-12 text-3xl text-white/70 hover:text-white transition-colors">✕</button>
            
            {/* Carousel Content */}
            <div className="relative group">
              {/* Image */}
              <div className="h-[40vh] md:h-[60vh] lg:h-[70vh] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={GALLERY_PROJECTS[currentProject].images[currentImgIdx]} 
                  className="w-full h-full object-contain md:object-cover animate-in fade-in zoom-in-95 duration-500" 
                  alt="Gallery content" 
                />
              </div>

              {/* Navigation */}
              <button 
                onClick={(e) => { e.stopPropagation(); prevImg(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md text-2xl flex items-center justify-center text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ❮
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); nextImg(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md text-2xl flex items-center justify-center text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ❯
              </button>
            </div>

            {/* Modal Info */}
            <div className="mt-6 text-center">
              <h3 className="text-xl font-bold">{GALLERY_PROJECTS[currentProject].title}</h3>
              <p className="text-sm text-white/50">{currentImgIdx + 1} / {GALLERY_PROJECTS[currentProject].images.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
