
import React, { useState } from 'react';
import { COMMUNITY_FAQS } from '../constants';

const CommunityAbout: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="bg-white border-y border-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-4xl">
          {/* About Section */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">About Al Naseem Community</h2>
            <div className="text-slate-600 space-y-4 text-sm md:text-base leading-relaxed">
              <p>
                Al Naseem Community by Modon Properties is an upcoming residential project on Al Hudayriyat Island. 
                Featuring 4 to 6-bedroom villas, Al Naseem provides spacious homes with two complementary façades: 
                Californian and Contemporary. Both designs offer elegant appeal and integrate seamlessly into the 
                attractive neighbourhood.
              </p>
              {isExpanded && (
                <div className="animate-in fade-in duration-500">
                  <p className="mt-4">
                    The luxury freehold homes at Al Naseem Community harmonise with natural spaces, featuring generous plots 
                    and open-plan living designed around a philosophy of spaciousness for evolving needs. These contemporary 
                    layouts offer ample space to breathe and reflect. The community is equipped with numerous amenities, 
                    including schools, parks, mosques, and retail outlets, ensuring all residents' needs are met in this 
                    thoughtfully crafted living environment.
                  </p>
                </div>
              )}
            </div>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-6 text-blue-600 font-bold hover:underline transition-all flex items-center gap-1"
            >
              {isExpanded ? 'Read Less' : 'Read More'}
              <span className={`text-[10px] transition-transform ${isExpanded ? 'rotate-180' : ''}`}>▼</span>
            </button>
          </div>

          {/* Community FAQ */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">FAQs about properties for sale in Al Naseem Community</h2>
            <div className="space-y-10">
              {COMMUNITY_FAQS.map((faq, idx) => (
                <div key={idx} className="group">
                  <h3 className="text-sm md:text-base font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed border-l-4 border-blue-500/20 pl-4 py-1">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityAbout;
