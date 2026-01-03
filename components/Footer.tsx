
import React from 'react';
import { SiteContentModel } from '../bchekn/models/SiteContent';

interface FooterProps {
  content: SiteContentModel;
  onNavigate: (page: any) => void;
}

const Footer: React.FC<FooterProps> = ({ content, onNavigate }) => {
  const quickLinks = [
    { label: 'About Us', page: 'about' },
    { label: 'Contact', page: 'contact' },
    { label: "FAQ's", page: 'home' },
    { label: 'Blog', page: 'blog' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Privacy Policy', page: 'home' }
  ];

  const locations = ['Mumbai', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata'];

  return (
    <footer className="bg-[#071a4b] text-white/80 py-16 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Logo & Subscribe */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-7 h-7 rounded-full border-2 border-amber-400 flex items-center justify-center text-[11px] text-amber-400 font-black">M</div>
              <span className="text-amber-400 font-black tracking-[0.2em] text-sm uppercase">MOON STAR</span>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Newsletter</h4>
              <form className="flex flex-col sm:flex-row gap-2" onSubmit={e => e.preventDefault()}>
                <input 
                  type="email" placeholder="Email address" 
                  className="bg-white/5 border border-white/10 rounded-xl px-5 h-12 text-xs text-white outline-none focus:border-amber-400/50 transition-colors w-full sm:w-auto flex-grow" 
                />
                <button className="h-12 px-8 bg-amber-400 text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-amber-400/10 active:scale-95 transition-transform shrink-0">
                  Join
                </button>
              </form>
              <p className="text-[10px] opacity-40 leading-relaxed font-medium uppercase tracking-wider">Updates on the latest premium properties.</p>
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-10">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Discover</h4>
              <ul className="space-y-3 text-[11px] font-medium tracking-wide">
                {locations.map(l => (
                  <li key={l}>
                    <button 
                      onClick={() => onNavigate('properties')} 
                      className="hover:text-amber-400 transition-colors text-left"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Quick Links</h4>
              <ul className="space-y-3 text-[11px] font-medium tracking-wide">
                {quickLinks.map(link => (
                  <li key={link.label}>
                    <button 
                      onClick={() => onNavigate(link.page)} 
                      className="hover:text-amber-400 transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 col-span-2 md:col-span-1">
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Contact Details</h4>
              <ul className="space-y-4 text-[11px] font-medium tracking-wide">
                <li><a href={`mailto:${content.contactEmail}`} className="hover:text-white block truncate">{content.contactEmail}</a></li>
                <li><a href={`tel:${content.contactPhone}`} className="hover:text-white block font-black text-white">{content.contactPhone}</a></li>
                <li className="pt-4 border-t border-white/5 opacity-60 leading-relaxed">
                  {content.footerAddress}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] font-black uppercase tracking-[0.3em] opacity-30 italic text-center md:text-left">
            © 2025 Moonstar Builders. Professional Excellence Since 1995.
          </p>
          <div className="flex gap-4">
            {[
              { label: 'f', url: content.socialFacebook },
              { label: 'ig', url: content.socialInstagram },
              { label: 'in', url: content.socialLinkedIn }
            ].map(s => (
              <a 
                key={s.label} 
                href={s.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[10px] hover:bg-white/10 transition-colors uppercase font-black"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
