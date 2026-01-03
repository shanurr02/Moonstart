
import React, { useState, useEffect, useRef } from 'react';
import { SiteContentModel } from '../bchekn/models/SiteContent';

// Static data for Journey
const JOURNEY_STEPS = [
  { year: '1976', title: 'Great Things Start Small', desc: 'With humble beginnings in India, our journey commenced when we set up our first interior decoration firm.', img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80' },
  { year: '1995', title: 'Royal Approval', desc: 'Through sheer perseverance and demonstrated excellence, the company went on to work for elite global royalty.', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' },
  { year: '1995', title: 'Establishing Moon Star', desc: 'Arun Kumar entered the premium market at a nascent stage when it was in dire need of quality construction.', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
  { year: '2003', title: 'City of Gold', desc: 'We expanded our footprint to the business capital of the Middle East, bringing unmatched craftsmanship.', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80' },
  { year: '2014', title: 'Homes that Inspire', desc: 'Developing world-class luxury homes and offices for over five decades, we decided the bar had to rise even higher.', img: 'https://images.unsplash.com/photo-1600607687920-4e2a534a9a2a?auto=format&fit=crop&w=800&q=80' },
  { year: '2016', title: 'Humanitarian Efforts', desc: 'Changing lives positively by giving back to the community in ways that uplift and propel them forward.', img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80' },
  { year: '2024', title: 'Recognition of Excellence', desc: 'Recognized globally for boundary-breaking confluence of sophisticated style and flawless quality.', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80' },
];

// Static data for Pillars
const PILLARS = [
  { title: 'Craftsmanship', img: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e01a?auto=format&fit=crop&w=400&q=80' },
  { title: 'Thoughtful Design', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80' },
  { title: 'Signature Quality', img: 'https://images.unsplash.com/photo-1600607687920-4e2a534a9a2a?auto=format&fit=crop&w=400&q=80' },
];

// Static data for Team
const TEAM_MEMBERS = [
  { name: 'Arun Kumar', role: 'Chairman & Founder', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80' },
  { name: 'Sanjay Mehra', role: 'Managing Director', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80' },
  { name: 'Ananya Sharma', role: 'Chief Architect', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
  { name: 'Vikram Singh', role: 'Head of Construction', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' },
];

interface AboutPageProps {
  content: SiteContentModel;
}

const AboutPage: React.FC<AboutPageProps> = ({ content }) => {
  const [activeAccordion, setActiveAccordion] = useState<string | null>('pillars');
  const [activeJourney, setActiveJourney] = useState(3);
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const handleAccordion = (id: string) => {
    setActiveAccordion(prev => prev === id ? null : id);
  };

  return (
    <div className="about-page-wrapper bg-white text-[#1a1a1a]">
      <style>{`
        .chronicle-font { font-family: "Georgia", serif; font-weight: 300; }
        .ringside-font { font-family: "Open Sans", sans-serif; font-weight: 400; }
        
        .s-story-about-banner-sec {
          background: #fdfcfb;
          overflow: hidden;
          position: relative;
          height: 85vh;
        }

        .s-about-text {
          position: absolute;
          left: 10%;
          top: 30%;
          z-index: 10;
        }

        .s-about-text h5 {
          font-size: 28px;
          font-style: italic;
          line-height: 1.2;
          color: #000;
        }

        .s-about-text .legacy-number {
          font-size: 120px;
          font-weight: 900;
          color: #f1f1f1;
          line-height: 0.8;
          margin-bottom: -10px;
        }

        .s-about-banner {
          clip-path: inset(5% 30% round 10px);
          transition: all 1.2s cubic-bezier(0.4, 0, 0.2, 1);
          height: 100%;
        }

        .s-about-banner:hover {
          clip-path: inset(0% 0% round 0px);
        }

        .company-counts-box {
          border-right: 1px solid #e5e5e5;
          padding: 20px 40px;
        }

        .journey-panel {
          transition: all 0.8s cubic-bezier(0.25, 1, 0.5, 1);
          overflow: hidden;
          position: relative;
          cursor: pointer;
        }

        .journey-panel img {
          filter: grayscale(100%);
          transition: filter 0.8s ease;
        }

        .journey-panel.active {
          flex: 5;
        }

        .journey-panel.active img {
          filter: grayscale(0%);
        }

        .journey-panel .year-label {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%) rotate(180deg);
          font-size: 24px;
          font-weight: bold;
          color: white;
          opacity: 1;
          transition: opacity 0.3s;
        }

        .journey-panel.active .year-label {
          opacity: 0;
        }

        .chairman-animation-sec {
          position: relative;
          height: 100vh;
          background: #000;
          overflow: hidden;
        }

        .chairman-animation-sec .overlay:after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.9) 80%, #fff 100%);
        }

        @keyframes zoom-slow {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="s-story-about-banner-sec flex flex-col md:flex-row items-center">
        <div className="s-about-text px-6 md:px-0">
          <div className="legacy-number ringside-font">28</div>
          <h5 className="chronicle-font">
            years of <br />
            <span className="uppercase text-amber-600 font-bold tracking-widest text-sm not-italic">Incredible Legacy</span>
          </h5>
        </div>
        
        <div className="s-about-banner w-full relative">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover animate-[zoom-slow_20s_infinite_alternate]" 
            alt="About Banner" 
          />
        </div>

        <div className="absolute right-[10%] bottom-[20%] max-w-[300px] z-10 hidden lg:block">
          <p className="text-sm text-slate-600 leading-relaxed border-l-2 border-amber-500 pl-6 ringside-font">
            Moon Star Builders was founded in 1995 by visionary entrepreneur Mr. Arun Kumar. 
            The entity is a multinational, multiproduct group with developments and investments in India and the UK.
          </p>
        </div>
      </section>

      {/* BUILDING EXCELLENCE */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-4">
            <h1 className="text-4xl md:text-5xl font-light chronicle-font text-slate-900 leading-tight">
              Building Excellence for Generations
            </h1>
          </div>
          <div className="md:col-span-8">
            <p className="text-lg text-slate-500 font-light ringside-font leading-relaxed mb-0">
              At Moon Star Builders, we pride ourselves on our uncompromising standards. Our focus on craftsmanship 
              and detailing is a part of our legacy, spanning nearly three decades. So while others may consider 
              minor details to be minor, we understand how these little aspects come together to create an 
              extraordinary living experience.
            </p>
          </div>
        </div>
      </section>

      {/* COMPANY COUNTS - DYNAMIC FROM SITE CONTENT */}
      <section ref={statsRef} className="bg-slate-50 py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3">
          <div className="company-counts-box flex items-center gap-6">
            <div className="text-4xl opacity-40">🏗️</div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold ringside-font text-slate-900">~{content.statsDeveloped}</h2>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Square Feet Developed</span>
            </div>
          </div>
          <div className="company-counts-box flex items-center gap-6">
            <div className="text-4xl opacity-40">👥</div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold ringside-font text-slate-900">~{content.statsEmployees}</h2>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Employees as of 2024</span>
            </div>
          </div>
          <div className="company-counts-box border-r-0 flex items-center gap-6">
            <div className="text-4xl opacity-40">💹</div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold ringside-font text-slate-900">~{content.statsMarketShare}</h2>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Market Share in Region</span>
            </div>
          </div>
        </div>
      </section>

      {/* ACCORDION SECTIONS */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="space-y-4">
          <div className="border-b border-slate-100">
            <button onClick={() => handleAccordion('vision')} className="w-full py-8 flex justify-between items-center group">
              <h2 className={`text-3xl md:text-8xl ringside-font font-light transition-colors ${activeAccordion === 'vision' ? 'text-amber-700' : 'text-slate-200'}`}>Our Vision</h2>
              <span className={`text-3xl transition-transform ${activeAccordion === 'vision' ? 'rotate-45' : ''}`}>+</span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ${activeAccordion === 'vision' ? 'max-h-[500px] pb-12 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80" className="rounded-2xl shadow-xl h-64 w-full object-cover" alt="Vision" />
                <p className="text-2xl chronicle-font text-slate-600 leading-relaxed italic">Moon Star Builders aspires to become the most trusted real estate developer both regionally and globally.</p>
              </div>
            </div>
          </div>

          <div className="border-b border-slate-100">
            <button onClick={() => handleAccordion('mission')} className="w-full py-8 flex justify-between items-center group">
              <h2 className={`text-3xl md:text-8xl ringside-font font-light transition-colors ${activeAccordion === 'mission' ? 'text-amber-700' : 'text-slate-200'}`}>Our Mission</h2>
              <span className={`text-3xl transition-transform ${activeAccordion === 'mission' ? 'rotate-45' : ''}`}>+</span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ${activeAccordion === 'mission' ? 'max-h-[500px] pb-12 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80" className="rounded-2xl shadow-xl h-64 w-full object-cover" alt="Mission" />
                <p className="text-2xl chronicle-font text-slate-600 leading-relaxed italic">By pioneering innovative global projects and transforming perceptions on quality, we work to enrich communities and societies at large.</p>
              </div>
            </div>
          </div>

          <div className="border-b border-slate-100">
            <button onClick={() => handleAccordion('pillars')} className="w-full py-8 flex justify-between items-center group">
              <h2 className={`text-3xl md:text-8xl ringside-font font-light transition-colors ${activeAccordion === 'pillars' ? 'text-amber-700' : 'text-slate-200'}`}>The Brand Pillars</h2>
              <span className={`text-3xl transition-transform ${activeAccordion === 'pillars' ? 'rotate-45' : ''}`}>+</span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ${activeAccordion === 'pillars' ? 'max-h-[800px] pb-12 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="text-center mb-12">
                 <h2 className="text-3xl font-bold ringside-font uppercase"><span className="font-light chronicle-font lowercase italic opacity-60">built on</span> 3 Key Pillars</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {PILLARS.map((pillar, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="overflow-hidden rounded-2xl shadow-lg mb-6">
                      <img src={pillar.img} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700" alt={pillar.title} />
                    </div>
                    <h3 className="text-xl font-bold text-center ringside-font uppercase tracking-widest">{pillar.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEET THE TEAM SECTION */}
      <section className="py-16 bg-[#fbfbfb]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl chronicle-font text-slate-900 mb-4">Meet Our Visionaries</h2>
            <p className="text-slate-500 uppercase tracking-[0.2em] text-xs font-bold">The faces behind our success</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {TEAM_MEMBERS.map((member, i) => (
              <div key={i} className="group flex flex-col items-center">
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-xl mb-6 transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
                  <img src={member.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={member.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <h3 className="text-xl font-bold ringside-font text-slate-900 mb-1">{member.name}</h3>
                <p className="text-xs font-black uppercase tracking-widest text-amber-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY SLIDER */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
           <h2 className="text-4xl md:text-5xl chronicle-font italic font-light">
             <span className="block text-sm not-italic uppercase tracking-[0.3em] font-bold text-slate-400 mb-3">Our Journey</span>
             A Journey Through <br /> <span className="font-bold ringside-font not-italic">The Times</span>
           </h2>
           <button className="px-10 py-3.5 border border-slate-900 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-slate-900 hover:text-white transition-all">Our Legacy</button>
        </div>

        <div className="flex h-[450px] w-full border-y border-slate-100 overflow-hidden">
           {JOURNEY_STEPS.map((step, idx) => (
             <div key={idx} onClick={() => setActiveJourney(idx)} className={`journey-panel h-full flex-1 border-r border-slate-100 relative group ${activeJourney === idx ? 'active' : ''}`}>
               <img src={step.img} className="absolute inset-0 w-full h-full object-cover" alt={step.year} />
               <div className={`absolute inset-0 transition-opacity duration-500 ${activeJourney === idx ? 'bg-slate-900/60' : 'bg-slate-900/80 group-hover:bg-slate-900/40'}`}></div>
               <div className="year-label ringside-font tracking-[0.5em]">{step.year}</div>
               <div className={`absolute inset-0 p-12 flex flex-col justify-center text-white transition-all duration-700 ${activeJourney === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
                  <div className="flex items-center gap-6 mb-8">
                     <span className="text-5xl md:text-7xl font-black opacity-30 italic">{step.year} -</span>
                     <h4 className="text-xl md:text-3xl font-bold ringside-font tracking-tight">{step.title}</h4>
                  </div>
                  <p className="text-base ringside-font font-light max-w-md leading-relaxed opacity-80">{step.desc}</p>
               </div>
             </div>
           ))}
        </div>
      </section>

      {/* CHAIRMAN QUOTE */}
      <section className="chairman-animation-sec">
        <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80" className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 scale-110" alt="Chairman Background" />
        <div className="overlay chairman-animation-overlay h-full w-full relative z-10">
           <div className="max-w-4xl mx-auto h-full px-6 flex flex-col justify-center items-center text-center">
              <div className="mb-12">
                 <span className="text-6xl text-amber-500 font-serif leading-none opacity-40">“</span>
                 <h2 className="text-3xl md:text-6xl chronicle-font italic font-light text-slate-800 leading-[1.1] mb-8">Perfection <br />is not a dream, <br />but a reality <br />that I strive <br />Towards <br />in my work</h2>
                 <span className="text-6xl text-amber-500 font-serif leading-none opacity-40 block">”</span>
              </div>
              <div className="space-y-3">
                 <div className="w-16 h-px bg-amber-500 mx-auto mb-6"></div>
                 <h4 className="text-sm font-bold ringside-font uppercase tracking-[0.4em] text-slate-900">Arun Kumar</h4>
                 <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-600">Chairman & Founder</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
