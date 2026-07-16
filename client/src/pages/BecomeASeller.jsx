import React, { useState } from 'react';
import { ArrowLeft, Package, TrendingUp, BarChart2, ShieldCheck, Star } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categories';

const BENEFITS = [
  { emoji: '🏪', title: 'Your Own Storefront', desc: 'Get a dedicated product page visible to thousands of buyers.' },
  { emoji: '📦', title: 'Easy Inventory Management', desc: 'Add, edit, and manage your stock from a simple dashboard.' },
  { emoji: '📊', title: 'Real-time Analytics', desc: 'Track views, sales, and revenue with detailed reports.' },
  { emoji: '🧾', title: 'GST Invoice Support', desc: 'Automated GST-compliant invoices for every sale.' },
  { emoji: '🚀', title: 'Zero Commission — 3 Months', desc: 'Sell for free for your first 3 months on the platform.' },
  { emoji: '📞', title: 'Dedicated Account Manager', desc: 'Get personal support to grow your business on DTC.' },
];

export default function BecomeASeller({ setCurrentPage }) {
  const [form, setForm] = useState({ name: '', business: '', phone: '', email: '', gst: '', category: '', city: '', type: 'retailer' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('http://localhost:5000/api/service-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name, phone: form.phone, pincode: '000000',
          serviceType: 'Seller Registration',
          propertyDetails: `Business: ${form.business} | GST: ${form.gst} | Category: ${form.category} | Type: ${form.type}`,
          budgetRange: 'N/A',
        }),
      });
    } catch {}
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-6xl mb-4">🎉</div>
      <h2 className="text-2xl font-black text-slate-900 mb-2">Application Received!</h2>
      <p className="text-slate-500 text-sm max-w-sm">Our seller onboarding team will contact you within 24 hours to complete your setup.</p>
      <button onClick={() => { setSubmitted(false); setCurrentPage('home'); }}
        className="mt-6 bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-xl transition">Back to Home</button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 font-sans">
      <button onClick={() => setCurrentPage('back')} className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-700 to-primary-900 rounded-3xl p-8 md:p-12 text-white mb-10 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-5 text-[200px] leading-none">🏪</div>
        <div className="relative z-10 max-w-xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-200 bg-blue-200/10 border border-blue-200/20 px-3 py-1 rounded-full">Sell on DTC</span>
          <h1 className="text-3xl md:text-4xl font-black mt-4">Grow Your Business<br/>on DTC Marketplace</h1>
          <p className="text-blue-200 text-sm mt-3 leading-relaxed">
            Join hundreds of sellers already reaching construction companies, contractors, and homeowners across Hyderabad. Easy setup, powerful tools, zero hassle.
          </p>
        </div>
      </div>

      {/* Benefits */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {BENEFITS.map(b => (
          <div key={b.title} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all">
            <div className="text-3xl mb-3">{b.emoji}</div>
            <h4 className="font-bold text-slate-900 text-sm">{b.title}</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{b.desc}</p>
          </div>
        ))}
      </div>

      {/* Registration form */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <h2 className="font-black text-slate-900 text-xl mb-1">Seller Registration</h2>
        <p className="text-slate-500 text-sm mb-6">Complete your application and we'll reach out within 24 hours.</p>
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Full Name *', key: 'name', placeholder: 'Your name', type: 'text', required: true },
            { label: 'Business Name *', key: 'business', placeholder: 'Company / shop name', type: 'text', required: true },
            { label: 'Phone Number *', key: 'phone', placeholder: '+91 XXXXX XXXXX', type: 'tel', required: true },
            { label: 'Email Address', key: 'email', placeholder: 'email@business.com', type: 'email', required: false },
            { label: 'GST Number', key: 'gst', placeholder: 'GSTIN (if available)', type: 'text', required: false },
            { label: 'City / Location *', key: 'city', placeholder: 'e.g. Secunderabad', type: 'text', required: true },
          ].map(f => (
            <div key={f.key}>
              <label className="text-xs font-bold text-slate-600 mb-1 block">{f.label}</label>
              <input required={f.required} type={f.type} value={form[f.key]}
                onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                placeholder={f.placeholder}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition" />
            </div>
          ))}
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1 block">Main Product Category *</label>
            <select required value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary-500 transition bg-white">
              <option value="">Select category</option>
              {PRODUCT_CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.emoji} {c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1 block">Seller Type *</label>
            <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary-500 transition bg-white">
              <option value="retailer">Retailer</option>
              <option value="wholesaler">Wholesaler</option>
              <option value="manufacturer">Manufacturer</option>
              <option value="distributor">Distributor</option>
              <option value="brand">Brand</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={loading}
              className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-300 text-white font-black py-3.5 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-lg">
              {loading ? 'Submitting...' : <><Package className="w-4.5 h-4.5" /> Apply to Become a Seller</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
