
import React, { useState } from 'react';
import { FAQS } from '../constants';

const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="max-w-3xl mx-auto py-20 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Frequently <span className="text-orange-600">Asked Questions</span></h2>
        <p className="text-slate-500">Find answers to common questions about our services and process.</p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="border-b border-slate-200">
            <button 
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full py-5 flex items-center justify-between group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-4 h-4 rounded bg-orange-400 rotate-45 group-hover:bg-orange-500 transition-colors shadow-sm"></div>
                <span className={`text-lg transition-all ${openIdx === idx ? 'text-orange-600 font-bold' : 'text-slate-700 font-semibold'}`}>
                  {faq.question}
                </span>
              </div>
              <span className={`text-2xl transition-transform duration-300 ${openIdx === idx ? 'rotate-45' : ''}`}>+</span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${openIdx === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
              <p className="text-slate-500 pl-8 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
