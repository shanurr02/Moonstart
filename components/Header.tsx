
import React, { useState, useEffect } from 'react';
import { SiteContentModel } from '../bchekn/models/SiteContent';

interface HeaderProps {
  onNavigate: (page: any) => void;
  currentPage: string;
  onAdminLogin: () => void;
  // Added content prop to match usage in App.tsx
  content: SiteContentModel;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage, onAdminLogin, content }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', page: 'home' },
    { 
      name: 'Properties', 
      page: 'properties', 
      dropdown: ['All Listings', 'Featured Properties', 'New Developments'] 
    },
    { 
      name: 'Members', 
      page: 'admin', 
      dropdown: ['Dashboard', 'Submit Property'] 
    },
    { name: 'Blog', page: 'blog' },
    { name: 'About', page: 'about' },
    { name: 'Contact', page: 'contact' },
    { name: 'Gallery', page: 'gallery' }
  ];

  const getLinkClass = (page: string) => {
    const isActive = currentPage === page;
    return `text-[11px] font-black tracking-widest transition-all duration-300 flex items-center gap-1.5 uppercase ${
      isActive ? 'text-amber-400' : 'text-white hover:text-amber-400'
    }`;
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[9998] transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#071a4b] shadow-2xl border-b border-white/5 h-16' 
          : 'bg-transparent border-transparent h-20'
      }`}>
        <div className="max-w-7xl mx-auto px-5 h-full flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => onNavigate('home')}>
            <img 
              src="./Images/logo.webp" 
              alt="Moon Star Builders" 
              className={`transition-all duration-300 ${isScrolled ? 'h-7 md:h-8' : 'h-9 md:h-10'} object-contain brightness-0 invert`} 
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name} className="relative group">
                  <button 
                    onClick={() => {
                      if (link.page === 'admin') onAdminLogin();
                      else if (link.page) onNavigate(link.page as any);
                    }}
                    className={getLinkClass(link.page)}
                  >
                    {link.name}
                    {link.dropdown && <span className="text-[8px] opacity-40">▼</span>}
                  </button>
                  {link.dropdown && (
                    <ul className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-slate-900 shadow-2xl rounded-2xl py-3 border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0">
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45 border-t border-l border-white/10"></div>
                      {link.dropdown.map(item => (
                        <li key={item}>
                          <button 
                            onClick={() => {
                              if (link.page === 'admin') onAdminLogin();
                              else if (link.page) onNavigate(link.page as any);
                            }}
                            className="block w-full text-left px-5 py-2 text-[10px] font-bold text-white/70 hover:bg-white/5 hover:text-amber-400 transition-colors uppercase tracking-wider"
                          >
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Side Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-white bg-white/5">
              <span className="text-xs">📞</span>
              <span className="text-[10px] font-black tracking-widest">{content.contactPhone}</span>
            </div>
            <button 
              onClick={onAdminLogin}
              className="text-[9px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full transition-all shadow-xl active:scale-95 bg-white text-slate-900 hover:bg-amber-400"
            >
              Sign In
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(true)} 
            className="lg:hidden p-2.5 rounded-xl transition-colors text-white bg-white/10 hover:bg-white/20"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay - Solid Deep Blue to hide content behind */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#071a4b] z-[9999] p-6 flex flex-col animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex justify-between items-center mb-10 h-16 shrink-0">
            <img src="./Images/logo.webp" alt="Logo" className="h-8 brightness-0 invert" />
            <button 
              onClick={() => setMobileMenuOpen(false)} 
              className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <nav className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <ul className="space-y-6">
              {navLinks.map(link => (
                <li key={link.name}>
                  <button 
                    onClick={() => {
                      if (link.page === 'admin') onAdminLogin();
                      else if (link.page) onNavigate(link.page as any);
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left font-black text-2xl uppercase tracking-widest transition-colors ${
                      currentPage === link.page ? 'text-amber-400' : 'text-white/90 active:text-amber-400'
                    }`}
                  >
                    {link.name}
                  </button>
                  {link.dropdown && (
                    <div className="mt-2 pl-4 flex flex-wrap gap-2">
                      {link.dropdown.slice(0, 2).map(item => (
                        <span key={item} className="text-[9px] font-bold text-white/30 uppercase tracking-widest">{item}</span>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-8 border-t border-white/10 space-y-5 shrink-0">
             <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-xl shadow-inner">📞</div>
                <div>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-0.5">Contact Expert</p>
                  <p className="text-base font-black tracking-widest">{content.contactPhone}</p>
                </div>
             </div>
             <button 
               onClick={() => { onAdminLogin(); setMobileMenuOpen(false); }} 
               className="w-full py-4 bg-amber-400 text-slate-950 font-black uppercase tracking-widest rounded-2xl shadow-2xl shadow-amber-400/20 active:scale-[0.98] transition-all"
             >
               Member Access
             </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
