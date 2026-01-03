
import React, { useState } from 'react';
import { ListingProperty, UserRole, ConnectivityPoint } from '../types';
import { propertyApi } from '../bchekn/routes/propertyRoutes';
import { contentApi } from '../bchekn/routes/contentRoutes';
import { SiteContentModel } from '../bchekn/models/SiteContent';

interface AdminPageProps {
  role: UserRole;
  onLogout: () => void;
  properties: ListingProperty[];
  siteContent: SiteContentModel;
  onDataChange: () => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ role, onLogout, properties, siteContent, onDataChange }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'properties' | 'content'>('dashboard');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Content Editor State
  const [contentForm, setContentForm] = useState<SiteContentModel>(siteContent);

  const [formData, setFormData] = useState({
    title: '',
    priceLac: '',
    location: '',
    type: 'Apartment',
    beds: '',
    baths: '',
    sqft: '',
    image: 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80',
    description: 'Experience premium living with world-class amenities designed for your comfort.',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    masterPlanImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80',
    totalArea: '25.5 Acres',
    totalUnits: '180 Units',
    connectivity: [] as ConnectivityPoint[]
  });

  const handleSaveProperty = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: formData.title,
      priceLac: Number(formData.priceLac),
      locationLabel: formData.location,
      type: formData.type,
      beds: Number(formData.beds),
      baths: Number(formData.baths),
      sqft: Number(formData.sqft),
      image: formData.image,
      description: formData.description,
      videoUrl: formData.videoUrl,
      masterPlanImage: formData.masterPlanImage,
      totalArea: formData.totalArea,
      totalUnits: formData.totalUnits,
      connectivity: formData.connectivity,
      galleryImages: [formData.image, formData.masterPlanImage]
    };

    try {
      if (editingId) propertyApi.updateProperty(editingId, payload);
      else propertyApi.createProperty(payload);
      onDataChange();
      closeModal();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSaveContent = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      contentApi.updateContent(contentForm);
      onDataChange();
      alert("Site content updated successfully!");
    } catch (err) {
      alert("Failed to update content.");
    }
  };

  const closeModal = () => {
    setIsAddModalOpen(false);
    setEditingId(null);
    setFormData({ 
      title: '', priceLac: '', location: '', type: 'Apartment', beds: '', baths: '', sqft: '', 
      image: 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80',
      description: '', videoUrl: '', masterPlanImage: '', totalArea: '', totalUnits: '', connectivity: []
    });
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <aside className="w-64 bg-slate-950 text-white flex flex-col h-full shadow-2xl z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-lg">M</div>
            <h1 className="text-sm font-black tracking-widest uppercase">Admin Hub</h1>
          </div>
          <nav className="space-y-2">
            <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-900'}`}>📊 DASHBOARD</button>
            <button onClick={() => setActiveTab('properties')} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'properties' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-900'}`}>🏠 PROPERTIES</button>
            <button onClick={() => setActiveTab('content')} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'content' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-900'}`}>🖋️ SITE CONTENT</button>
          </nav>
        </div>
        <div className="mt-auto p-8 border-t border-slate-900">
           <button onClick={onLogout} className="w-full py-3 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl border border-slate-800 hover:bg-red-600 transition-all">Sign Out</button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-1">
              {activeTab === 'dashboard' && 'Market Stats'}
              {activeTab === 'properties' && 'Inventory Hub'}
              {activeTab === 'content' && 'Brand Editor'}
            </h2>
            <p className="text-slate-400 text-sm font-medium">Manage assets and dynamic site content.</p>
          </div>
          {activeTab === 'properties' && (
            <button onClick={() => setIsAddModalOpen(true)} className="bg-blue-600 text-white px-8 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-all">+ Add Asset</button>
          )}
        </header>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Active Listings', val: properties.length, color: 'text-blue-600' },
              { label: 'Platform Traffic', val: '12.4k', color: 'text-emerald-500' },
              { label: 'Site Content Health', val: 'Optimal', color: 'text-purple-500' },
              { label: 'System Uptime', val: '99.9%', color: 'text-amber-500' }
            ].map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-lg transition-all">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-2">{s.label}</p>
                <p className={`text-4xl font-black ${s.color}`}>{s.val}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'properties' && (
          <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-100">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-10 py-5 text-[10px] font-black uppercase text-slate-400">Property Details</th>
                  <th className="px-10 py-5 text-[10px] font-black uppercase text-slate-400">Commercial Specs</th>
                  <th className="px-10 py-5 text-[10px] font-black uppercase text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map(p => (
                  <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-10 py-6 flex items-center gap-5">
                      <img src={p.image} className="w-16 h-12 rounded-xl object-cover shadow-sm border border-slate-100" />
                      <div>
                        <p className="text-sm font-black text-slate-900">{p.title}</p>
                        <p className="text-xs text-slate-400 font-medium">📍 {p.locationLabel}</p>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <p className="text-sm font-black text-blue-700">{p.priceLabel}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{p.type} · {p.sqft} SQFT</p>
                    </td>
                    <td className="px-10 py-6 text-right space-x-3">
                      <button onClick={() => { setEditingId(p.id); setIsAddModalOpen(true); }} className="text-blue-600 font-bold text-xs hover:underline">Refine</button>
                      <button onClick={() => { propertyApi.deleteProperty(p.id); onDataChange(); }} className="text-red-500 font-bold text-xs hover:underline">Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="max-w-4xl">
            <form onSubmit={handleSaveContent} className="space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
                <h4 className="text-[11px] font-black text-blue-600 uppercase tracking-widest border-b pb-4">Home Hero Content</h4>
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Main Hero Title</label>
                    <input value={contentForm.heroTitle} onChange={e => setContentForm({...contentForm, heroTitle: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Hero Subtitle</label>
                    <textarea value={contentForm.heroSubtitle} onChange={e => setContentForm({...contentForm, heroSubtitle: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-medium h-24 resize-none" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
                <h4 className="text-[11px] font-black text-blue-600 uppercase tracking-widest border-b pb-4">Performance Statistics (About Page)</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Developed Area</label>
                    <input value={contentForm.statsDeveloped} onChange={e => setContentForm({...contentForm, statsDeveloped: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Employee Count</label>
                    <input value={contentForm.statsEmployees} onChange={e => setContentForm({...contentForm, statsEmployees: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Market Share</label>
                    <input value={contentForm.statsMarketShare} onChange={e => setContentForm({...contentForm, statsMarketShare: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
                <h4 className="text-[11px] font-black text-blue-600 uppercase tracking-widest border-b pb-4">Contact & Global Info</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Contact Email</label>
                    <input value={contentForm.contactEmail} onChange={e => setContentForm({...contentForm, contactEmail: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Contact Phone</label>
                    <input value={contentForm.contactPhone} onChange={e => setContentForm({...contentForm, contactPhone: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Footer Address</label>
                    <input value={contentForm.footerAddress} onChange={e => setContentForm({...contentForm, footerAddress: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" />
                  </div>
                </div>
              </div>

              <button type="submit" className="bg-blue-600 text-white px-12 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/20 hover:scale-105 transition-all">Synchronize Content</button>
            </form>
          </div>
        )}
      </main>

      {/* Property Modal Logic Remains Same */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[1000] bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className="bg-white w-full max-w-5xl rounded-[40px] shadow-3xl overflow-hidden animate-in zoom-in-95 h-[92vh] flex flex-col">
              <div className="bg-slate-900 p-8 flex justify-between items-center shrink-0">
                 <h3 className="text-xl font-black uppercase tracking-widest text-white">{editingId ? 'Refine Asset Details' : 'Establish New Listing'}</h3>
                 <button onClick={closeModal} className="text-white/40 hover:text-white transition-colors text-3xl">✕</button>
              </div>
              <form onSubmit={handleSaveProperty} className="flex-1 overflow-y-auto p-12 space-y-12 bg-slate-50/30">
                {/* Form Content - Same as previous version */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                  <h4 className="text-[11px] font-black text-blue-600 uppercase tracking-[0.2em] mb-8 border-b pb-4">1. Asset Identification & Pricing</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                     <div className="md:col-span-2 space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Listing Headline</label>
                       <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-base font-bold outline-none" />
                     </div>
                     <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Valuation (Lacs)</label>
                       <input type="number" required value={formData.priceLac} onChange={e => setFormData({...formData, priceLac: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-base font-bold outline-none" />
                     </div>
                  </div>
                </div>
              </form>
              <div className="p-10 bg-white border-t border-slate-100 flex justify-end gap-5 shrink-0">
                 <button onClick={closeModal} className="px-10 py-4 text-slate-500 text-xs font-black uppercase tracking-widest hover:text-slate-900 transition-all">Cancel</button>
                 <button onClick={handleSaveProperty} className="px-20 py-4 bg-blue-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-blue-600/30 hover:scale-105 transition-all">
                    {editingId ? 'Synchronize Data' : 'Launch Listing'}
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
