import React, { useState } from 'react';
import { ArrowLeft, Wrench, Star, Clock, Shield, Phone } from 'lucide-react';

const PARTNER_TYPES = [
  { emoji: '⚡', role: 'Electrician' }, { emoji: '🪚', role: 'Carpenter' },
  { emoji: '🚿', role: 'Plumber' }, { emoji: '🎨', role: 'Painter' },
  { emoji: '👷', role: 'Civil Contractor' }, { emoji: '📐', role: 'Architect' },
  { emoji: '🛋️', role: 'Interior Designer' }, { emoji: '❄️', role: 'AC Technician' },
  { emoji: '📷', role: 'CCTV Installer' }, { emoji: '☀️', role: 'Solar Installer' },
  { emoji: '🔥', role: 'Welder' }, { emoji: '🧱', role: 'Mason' },
  { emoji: '🔌', role: 'Appliance Technician' }, { emoji: '🪟', role: 'Flooring Expert' },
];

const PARTNER_BENEFITS = [
  { emoji: '📱', title: 'Instant Job Alerts', desc: 'Get notified when nearby customers book your service.' },
  { emoji: '💰', title: 'Daily Earnings', desc: 'Receive payments directly to your bank within 24 hours.' },
  { emoji: '🏅', title: 'Verified Badge', desc: 'Stand out with an official DTC Verified Partner badge.' },
  { emoji: '📈', title: 'Grow Your Business', desc: 'Get consistent bookings and build a loyal customer base.' },
];

export default function BecomeAPartner({ setCurrentPage }) {
  const [selected, setSelected] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', experience: '', city: '', aadhar: '', note: '' });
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
          serviceType: 'Partner Registration — ' + selected,
          propertyDetails: `Experience: ${form.experience} yrs | City: ${form.city} | Note: ${form.note}`,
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
      <h2 className="text-2xl font-black text-slate-900 mb-2">Application Submitted!</h2>
      <p className="text-slate-500 text-sm max-w-sm">Our partner team will verify your profile and activate it within 48 hours.</p>
      <button onClick={() => { setSubmitted(false); setCurrentPage('home'); }}
        className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition">Back to Home</button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 font-sans">
      <button onClick={() => setCurrentPage('back')} className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      {/* Hero */}
      <div className="bg-gradient-to-br from-orange-600 to-orange-800 rounded-3xl p-8 md:p-12 text-white mb-10 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-5 text-[200px] leading-none">🔧</div>
        <div className="relative z-10 max-w-xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-orange-200 bg-orange-200/10 border border-orange-200/20 px-3 py-1 rounded-full">
            Service Partner Program
          </span>
          <h1 className="text-3xl md:text-4xl font-black mt-4">Join as a Verified<br/>Service Professional</h1>
          <p className="text-orange-200 text-sm mt-3 leading-relaxed">
            Thousands of customers in Hyderabad are looking for skilled professionals. Register on DTC, get verified, and start receiving bookings today.
          </p>
          <div className="flex items-center gap-5 mt-6 text-xs">
            <span className="flex items-center gap-1 text-orange-200"><Star className="w-3.5 h-3.5 fill-current" /> 4.9★ Partner Rating</span>
            <span className="flex items-center gap-1 text-orange-200"><Clock className="w-3.5 h-3.5" /> 48hr Verification</span>
            <span className="flex items-center gap-1 text-orange-200"><Shield className="w-3.5 h-3.5" /> Background Check</span>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {PARTNER_BENEFITS.map(b => (
          <div key={b.title} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm text-center hover:shadow-md transition-all">
            <div className="text-3xl mb-3">{b.emoji}</div>
            <h4 className="font-bold text-slate-900 text-sm">{b.title}</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{b.desc}</p>
          </div>
        ))}
      </div>

      {/* Partner type selector */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm mb-6">
        <h3 className="font-black text-slate-900 mb-4">Select Your Service Type *</h3>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2">
          {PARTNER_TYPES.map(p => (
            <button key={p.role} onClick={() => setSelected(p.role)}
              className={`rounded-xl py-3 px-2 flex flex-col items-center gap-1.5 border transition-all
                ${selected === p.role
                  ? 'bg-orange-50 border-orange-400 shadow-sm scale-105'
                  : 'border-slate-100 hover:border-orange-200 hover:bg-orange-50'}`}>
              <span className="text-2xl">{p.emoji}</span>
              <span className="text-[10px] font-bold text-slate-700 text-center leading-tight">{p.role}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Registration form */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <h3 className="font-black text-slate-900 text-lg mb-1 flex items-center gap-2"><Wrench className="w-5 h-5 text-orange-500" /> Partner Registration Form</h3>
        <p className="text-slate-500 text-sm mb-6">All information is kept confidential and used only for verification.</p>
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1 block">Full Name *</label>
            <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="Your full name" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1 block">Phone Number *</label>
            <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
              placeholder="+91 XXXXX XXXXX" type="tel" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 transition" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1 block">Years of Experience *</label>
            <select required value={form.experience} onChange={e => setForm(f => ({ ...f, experience: e.target.value }))}
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 transition bg-white">
              <option value="">Select experience</option>
              {['Less than 1 year','1–2 years','3–5 years','5–10 years','10+ years'].map(e => <option key={e}>{e}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1 block">City / Area *</label>
            <input required value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
              placeholder="e.g. Secunderabad, Begumpet" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 transition" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-600 mb-1 block">Tell us about your skills (optional)</label>
            <textarea value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
              placeholder="Your specialization, past projects, certifications..." rows={3}
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 resize-none transition" />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={loading || !selected}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-black py-3.5 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-lg">
              {loading ? 'Submitting...' : <><Phone className="w-4.5 h-4.5" /> Apply to Become a Partner</>}
            </button>
            {!selected && <p className="text-xs text-orange-500 text-center mt-2">Please select your service type above</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
