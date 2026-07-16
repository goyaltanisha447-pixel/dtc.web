import React, { useState } from 'react';
import { ArrowLeft, Package, CheckCircle, Truck, FileText, Users, Phone } from 'lucide-react';
import { PRODUCT_CATEGORIES, BULK_TARGETS } from '../data/categories';

export default function BulkOrders({ setCurrentPage }) {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', category: '', product: '', qty: '', unit: 'units', note: '' });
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
          serviceType: 'Bulk Order',
          propertyDetails: `Company: ${form.company} | Category: ${form.category} | Product: ${form.product} | Qty: ${form.qty} ${form.unit} | Note: ${form.note}`,
          budgetRange: 'Bulk Pricing',
        }),
      });
    } catch {}
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-6xl mb-4">📦</div>
      <h2 className="text-2xl font-black text-slate-900 mb-2">Bulk Inquiry Received!</h2>
      <p className="text-slate-500 text-sm max-w-sm">Our B2B team will contact you within 2 hours with the best pricing and availability.</p>
      <button onClick={() => { setSubmitted(false); setCurrentPage('home'); }}
        className="mt-6 bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-xl transition">Back to Home</button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 font-sans">
      <button onClick={() => setCurrentPage('back')} className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 text-white mb-10 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-5 text-[220px] leading-none">🏗️</div>
        <div className="relative z-10 max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full">
            B2B Bulk Orders
          </span>
          <h1 className="text-3xl md:text-4xl font-black mt-4 leading-tight">Your Trusted Supply<br/>Partner for Big Projects</h1>
          <p className="text-slate-400 text-sm mt-3 leading-relaxed max-w-lg">
            From cement to CCTV cameras — Drisha Trading Company provides bulk construction and hardware materials with special B2B pricing, priority stock, and on-time delivery.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            {[
              { icon: '💰', text: 'Bulk Pricing' }, { icon: '📦', text: 'Priority Stock' },
              { icon: '🧾', text: 'GST Invoice' }, { icon: '🚚', text: 'Fast Delivery' },
            ].map(i => (
              <div key={i.text} className="bg-slate-800/60 border border-slate-700 rounded-xl px-3 py-3 text-center">
                <div className="text-2xl mb-1">{i.icon}</div>
                <div className="text-xs font-bold text-slate-300">{i.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left: who we serve */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h3 className="font-black text-slate-900 mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-primary-600" /> Who We Supply To</h3>
            <div className="space-y-2">
              {BULK_TARGETS.map(t => (
                <div key={t.label} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                  <span className="text-xl">{t.emoji}</span>
                  <span className="text-sm font-semibold text-slate-700">{t.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
            <h4 className="font-bold text-amber-800 mb-2 flex items-center gap-2"><Phone className="w-4 h-4" /> Direct B2B Hotline</h4>
            <p className="text-amber-700 text-sm font-semibold">+91 90596 56906</p>
            <p className="text-amber-600 text-xs mt-1">Mon–Sat, 9am–7pm</p>
            <p className="text-amber-700 text-sm font-semibold mt-2">+91 93470 33868</p>
          </div>
        </div>

        {/* Right: inquiry form */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
            <h3 className="font-black text-slate-900 text-xl mb-1 flex items-center gap-2"><Package className="w-5 h-5 text-amber-500" /> Request Bulk Quote</h3>
            <p className="text-slate-500 text-sm mb-6">Fill in your requirements and our B2B team will respond within 2 hours.</p>
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Full Name *</label>
                <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Your name" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Company / Organization *</label>
                <input required value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                  placeholder="Company name" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400 transition" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Phone Number *</label>
                <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  placeholder="+91 XXXXX XXXXX" type="tel" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400 transition" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Email Address</label>
                <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="email@company.com" type="email" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400 transition" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Product Category *</label>
                <select required value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400 transition bg-white">
                  <option value="">Select category</option>
                  {PRODUCT_CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.emoji} {c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Product / Material Name *</label>
                <input required value={form.product} onChange={e => setForm(f => ({ ...f, product: e.target.value }))}
                  placeholder="e.g. TMT Bars, Cement, Wires" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400 transition" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Quantity Required *</label>
                <div className="flex gap-2">
                  <input required value={form.qty} onChange={e => setForm(f => ({ ...f, qty: e.target.value }))}
                    placeholder="e.g. 500" type="number" className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400 transition" />
                  <select value={form.unit} onChange={e => setForm(f => ({ ...f, unit: e.target.value }))}
                    className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-amber-400 bg-white">
                    {['units','kg','tonnes','metres','bags','boxes','rolls','litres'].map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-600 mb-1 block">Additional Requirements</label>
                <textarea value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                  placeholder="Delivery location, timeline, specifications, GST details..." rows={3}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400 resize-none transition" />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" disabled={loading}
                  className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-slate-900 font-black py-3.5 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-lg">
                  {loading ? 'Submitting...' : <><FileText className="w-4.5 h-4.5" /> Submit Bulk Inquiry — Get Best Pricing</>}
                </button>
                <p className="text-xs text-slate-400 text-center mt-2">Our B2B team responds within 2 hours on business days</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
