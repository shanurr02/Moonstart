
import React, { useState } from 'react';
import { SiteContentModel } from '../bchekn/models/SiteContent';

interface ContactPageProps {
  content: SiteContentModel;
}

const ContactPage: React.FC<ContactPageProps> = ({ content }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const contactFaqs = [
    { q: "How soon can I expect a reply?", a: "Our support team typically responds to all inquiries within 2-4 business hours during our operational window." },
    { q: "Can I schedule a site visit through this form?", a: "Yes! Simply mention your preferred date and property name in the message, and our sales executive will confirm the appointment." },
    { q: "Do you offer investment consultation?", a: "Absolutely. We provide one-on-one consultations for both local and NRI investors looking for high-growth property hubs." }
  ];

  return (
    <div className="font-sans text-slate-900 bg-white">
      
      {/* SECTION 1: HERO */}
      <section className="w-full py-16 md:py-24 px-5 text-center bg-gradient-to-r from-[#f8faff] via-[#fff7f7] to-[#f8fff8]">
        <div className="max-w-4xl mx-auto animate-reveal-up">
          <span className="inline-block bg-[#ffeec2] text-[#444] px-4 py-1.5 rounded-full text-[10px] font-black mb-5 tracking-[0.2em] uppercase">
            Connect With Us
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-[#0a3d34] leading-[1.1] mb-6 tracking-tight uppercase">
            Let's Build Your <br /> <span className="text-[#f97316]">Dream Home</span>
          </h1>
          <p className="text-sm md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10 font-medium">
            Have questions about our upcoming layouts or premium villas? 
            Our team is ready to provide you with expert guidance and transparent information.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => window.open(`https://wa.me/${content.whatsappNumber}`, '_blank')} 
              className="bg-[#25D366] text-white hover:-translate-y-1 transition-all px-8 py-4 rounded-full text-xs font-black shadow-xl flex items-center gap-3 uppercase tracking-widest"
            >
              💬 WhatsApp Chat
            </button>
            <a 
              href={`tel:${content.contactPhone}`}
              className="bg-white border border-gray-200 hover:-translate-y-1 transition-all px-8 py-4 rounded-full text-xs font-black shadow-sm flex items-center gap-3 uppercase tracking-widest"
            >
              📞 {content.contactPhone}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: FORM & INFO */}
      <section className="py-16 md:py-24 px-4 md:px-10 bg-white">
        <div className="max-w-[1120px] mx-auto flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Form Card */}
          <div className="flex-1 bg-white rounded-[32px] shadow-2xl p-8 md:p-12 border border-gray-50 animate-reveal-up stagger-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-xl">✉️</div>
              <h3 className="text-2xl font-black tracking-tight uppercase">Send an Inquiry</h3>
            </div>
            <p className="text-sm text-slate-400 mb-10 font-medium tracking-wide">Provide your details and we'll connect with you shortly.</p>
            
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name *</label>
                  <input type="text" placeholder="Your name" className="w-full px-5 py-4 bg-[#f9fafb] border border-gray-100 rounded-2xl focus:ring-2 focus:ring-amber-200 outline-none text-sm font-bold transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address *</label>
                  <input type="email" placeholder="example@email.com" className="w-full px-5 py-4 bg-[#f9fafb] border border-gray-100 rounded-2xl focus:ring-2 focus:ring-amber-200 outline-none text-sm font-bold transition-all" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interest Area</label>
                <div className="relative">
                  <select className="w-full px-5 py-4 bg-[#f9fafb] border border-gray-100 rounded-2xl appearance-none outline-none text-sm font-bold focus:ring-2 focus:ring-amber-200 cursor-pointer">
                    <option>Select property type</option>
                    <option>Residential Villa</option>
                    <option>Commercial Layout</option>
                    <option>Investment Plots</option>
                    <option>Joint Development</option>
                  </select>
                  <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">▼</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Message *</label>
                <textarea rows={4} placeholder="Tell us more about your requirement..." className="w-full px-5 py-4 bg-[#f9fafb] border border-gray-100 rounded-2xl focus:ring-2 focus:ring-amber-200 outline-none text-sm font-medium transition-all resize-none"></textarea>
              </div>

              <button className="w-full py-5 bg-[#071a4b] text-white font-black rounded-2xl shadow-xl shadow-blue-900/10 flex items-center justify-center gap-3 uppercase tracking-widest text-xs hover:bg-[#0a266a] transition-all active:scale-95">
                🚀 Submit Request
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="w-full lg:w-[420px] flex flex-col gap-10 animate-reveal-up stagger-2">
            <div>
              <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">Direct Contact</h3>
              <p className="text-slate-400 text-sm mb-8 font-medium">Reach our experts across these channels.</p>
              
              <div className="space-y-8">
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-xl shrink-0 shadow-sm">📧</div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email Inquiry</p>
                    <a href={`mailto:${content.contactEmail}`} className="text-base font-black text-blue-600 hover:underline">{content.contactEmail}</a>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-xl shrink-0 shadow-sm">📞</div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Phone Numbers</p>
                    <p className="text-base font-black text-slate-800">{content.contactPhone}</p>
                    <p className="text-base font-black text-slate-800">+91 99009 03886</p>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-xl shrink-0 shadow-sm">📍</div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Main Office</p>
                    <p className="text-base font-black text-slate-800 leading-tight">{content.footerAddress}</p>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-xl shrink-0 shadow-sm">⏰</div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Office Hours</p>
                    <p className="text-base font-black text-slate-800">10:00 AM - 6:00 PM</p>
                    <p className="text-[10px] text-rose-500 font-black uppercase tracking-widest mt-1">Tuesday Weekly Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#f9fafb] rounded-3xl p-8 border border-gray-100">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-6">Our Digital Presence</h4>
              <div className="flex gap-4">
                {[
                  { label: 'LinkedIn', url: content.socialLinkedIn, color: 'bg-[#0077B5]' },
                  { label: 'Facebook', url: content.socialFacebook, color: 'bg-[#1877F2]' },
                  { label: 'Instagram', url: content.socialInstagram, color: 'bg-[#E4405F]' }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`w-11 h-11 rounded-2xl ${social.color} text-white flex items-center justify-center text-[10px] font-black uppercase shadow-lg hover:scale-110 transition-all`}
                  >
                    {social.label.substring(0, 2)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE MAP */}
      <section className="w-full h-[450px] bg-slate-100 animate-reveal-up">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3882.2!2d78.0!3d13.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDI0JzAwLjAiTiA3OMKwMDAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1" 
          className="w-full h-full grayscale hover:grayscale-0 transition-all duration-1000 border-0" 
          allowFullScreen={true} 
          loading="lazy"
        ></iframe>
      </section>

      {/* SECTION 4: CONTACT FAQ */}
      <section className="py-20 px-4 bg-[#f8f9fc]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Support <span className="text-blue-600">FAQ</span></h2>
            <p className="text-slate-400 font-medium">Common questions about connecting with our team.</p>
          </div>
          
          <div className="space-y-4">
            {contactFaqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left group"
                >
                  <span className={`text-[15px] font-bold transition-colors ${openFaq === i ? 'text-blue-600' : 'text-slate-800 group-hover:text-blue-600'}`}>
                    {faq.q}
                  </span>
                  <span className={`text-xl transition-transform duration-300 ${openFaq === i ? 'rotate-45 text-blue-600' : 'text-slate-300'}`}>+</span>
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${openFaq === i ? 'max-h-32 opacity-100 border-t border-slate-50' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 py-5 text-sm text-slate-500 leading-relaxed bg-slate-50/30 font-medium">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: DARK CALL TO ACTION */}
      <section className="py-20 px-6 text-center text-white bg-gradient-to-br from-[#071a4b] via-[#111827] to-[#0a192f] animate-reveal-up">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight leading-tight">Ready to find your <br /> <span className="text-amber-400">future home?</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-sm md:text-base font-medium leading-relaxed">
            We have a range of premium residential and commercial layouts waiting for you. 
            Schedule a site visit today and see the quality for yourself.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => window.open(`https://wa.me/${content.whatsappNumber}`, '_blank')} 
              className="bg-amber-400 text-[#071a4b] px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:scale-105 transition-all shadow-2xl shadow-amber-400/20"
            >
              ⚡ Chat on WhatsApp
            </button>
            <button className="border border-white/20 hover:bg-white/5 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">
              Explore Our Listings
            </button>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] mt-12 opacity-30 italic">
            Moonstar Builders - Professional Excellence Since 1995.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
