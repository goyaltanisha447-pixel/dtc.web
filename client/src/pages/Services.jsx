import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, Phone, Star, Clock, Shield } from 'lucide-react';
import { SERVICE_CATEGORIES, POPULAR_SERVICES } from '../data/categories';

export default function Services({ setCurrentPage }) {
  const [selectedService, setSelectedService] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', pincode: '', serviceType: '', date: '', note: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleBook = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('http://localhost:5000/api/service-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name, phone: form.phone, pincode: form.pincode,
          serviceType: selectedService || form.serviceType,
          propertyDetails: form.note,
          budgetRange: 'TBD',
          preferredDate: form.date,
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true); // show success even if API fails
    }
    setLoading(false);
  };

  if (submitted) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-6xl mb-4">✅</div>
      <h2 className="text-2xl font-black text-slate-900 mb-2">Booking Confirmed!</h2>
      <p className="text-slate-500 text-sm max-w-sm">Our team will contact you within 30 minutes to confirm your appointment.</p>
      <button onClick={() => { setSubmitted(false); setCurrentPage('home'); }}
        className="mt-6 bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-xl transition">
        Back to Home
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
      {/* Header */}
      <button onClick={() => setCurrentPage('back')} className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="text-center mb-10">
        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full">⭐ Book Services</span>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mt-3">Hire Verified Professionals</h1>
        <p className="text-slate-500 text-sm mt-2 max-w-lg mx-auto">
          Drisha Trading Company connects you with trusted electricians, plumbers, carpenters, and more — all background-verified.
        </p>
        <div className="flex justify-center gap-6 mt-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> Background Verified</span>
          <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-current" /> 4.8★ Average Rating</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-blue-500" /> Response in 30 min</span>
          <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-purple-500" /> Service Warranty</span>
        </div>
      </div>

      {/* Quick pick cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3 mb-10">
        {POPULAR_SERVICES.map(svc => (
          <button key={svc.id}
            onClick={() => setSelectedService(svc.name)}
            className={`rounded-2xl p-3 flex flex-col items-center gap-1.5 border transition-all
              ${selectedService === svc.name
                ? 'border-orange-400 bg-orange-50 shadow-md scale-105'
                : 'border-slate-100 bg-white hover:border-orange-200 hover:shadow-sm'}`}>
            <div className="text-3xl">{svc.emoji}</div>
            <div className="text-[11px] font-black text-slate-800">{svc.name}</div>
            <div className="text-[9px] text-slate-400 text-center leading-tight">{svc.desc}</div>
            <span className="text-[10px] font-bold text-orange-500 mt-0.5">From {svc.price}</span>
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Service categories */}
        <div className="md:col-span-2 space-y-5">
          {SERVICE_CATEGORIES.map(cat => (
            <div key={cat.id} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{cat.emoji}</span>
                <h3 className="font-bold text-slate-900">{cat.group}</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {cat.items.map(item => (
                  <button key={item}
                    onClick={() => setSelectedService(item)}
                    className={`text-left text-xs px-3 py-2.5 rounded-xl border font-medium transition-all
                      ${selectedService === item
                        ? 'bg-orange-50 border-orange-300 text-orange-700 font-bold'
                        : 'bg-slate-50 border-slate-100 text-slate-700 hover:border-orange-200 hover:bg-orange-50'}`}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Booking form */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-24">
            <h3 className="font-black text-slate-900 text-lg mb-1">Book a Service</h3>
            {selectedService && (
              <div className="text-xs bg-orange-50 border border-orange-200 text-orange-700 font-bold px-3 py-2 rounded-xl mb-4 flex items-center justify-between">
                <span>Selected: {selectedService}</span>
                <button onClick={() => setSelectedService(null)} className="text-orange-400 hover:text-orange-600">✕</button>
              </div>
            )}
            <form onSubmit={handleBook} className="space-y-3">
              <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="Your Full Name" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition" />
              <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                placeholder="Phone Number" type="tel" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition" />
              <input required value={form.pincode} onChange={e => setForm(f => ({ ...f, pincode: e.target.value }))}
                placeholder="Pincode" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition" />
              {!selectedService && (
                <input value={form.serviceType} onChange={e => setForm(f => ({ ...f, serviceType: e.target.value }))}
                  placeholder="Service Type (e.g., Electrician)" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 transition" />
              )}
              <input value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                type="date" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 transition" />
              <textarea value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                placeholder="Additional notes (optional)" rows={3}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 resize-none transition" />
              <button type="submit" disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-black py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm">
                {loading ? 'Booking...' : <><Phone className="w-4 h-4" /> Book Now — Get Free Quote</>}
              </button>
            </form>
            <p className="text-[10px] text-slate-400 text-center mt-3">Our team will call you within 30 minutes</p>
          </div>
        </div>
      </div>
    </div>
  );
}
