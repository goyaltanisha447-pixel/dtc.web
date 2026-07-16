import React, { useState } from 'react';
import { Building2, ShieldCheck, Mail, MapPin, PhoneCall, Users, Sparkles, ArrowLeft, Package, SunDim, Activity, Wrench, Zap, CheckCircle, Calendar, Star, Camera } from 'lucide-react';

/* ───── Our Work / Portfolio Data ───── */
const OUR_WORK = [
  {
    id: 1, category: 'Solar Installation', emoji: '☀️',
    title: '10 kW Rooftop Solar — Residential Villa',
    location: 'Banjara Hills, Hyderabad', date: 'March 2024',
    desc: 'Complete on-grid solar installation with net metering, inverter setup, and panel mounting on RCC rooftop. Annual savings of ₹1.2L achieved.',
    tags: ['Solar Panels', 'Net Metering', 'Inverter', '10 kW'],
    color: '#f59e0b', bg: '#fffbeb',
  },
  {
    id: 2, category: 'Electrical Wiring', emoji: '⚡',
    title: 'Full House Wiring — 3BHK Apartment',
    location: 'Secunderabad, Hyderabad', date: 'January 2024',
    desc: 'Complete house wiring with Havells copper cables, Crabtree modular switches, DB installation, and earthing. 2400 sq ft covered.',
    tags: ['Havells Cables', 'DB Installation', 'Earthing', 'Modular Switches'],
    color: '#2563eb', bg: '#eff6ff',
  },
  {
    id: 3, category: 'CCTV & Security', emoji: '📷',
    title: '16-Camera CCTV System — Commercial Complex',
    location: 'Ameerpet, Hyderabad', date: 'February 2024',
    desc: 'Full CCTV surveillance setup with 16 IP cameras, NVR system, remote monitoring, and night vision across 4-floor commercial building.',
    tags: ['IP Cameras', 'NVR', 'Night Vision', '16 Cameras'],
    color: '#334155', bg: '#f8fafc',
  },
  {
    id: 4, category: 'Home Automation', emoji: '🏠',
    title: 'Smart Home Setup — Luxury Apartment',
    location: 'Jubilee Hills, Hyderabad', date: 'December 2023',
    desc: 'Complete smart home automation with Alexa-compatible switches, smart locks, video door phone, automated lighting scenes, and energy monitoring.',
    tags: ['Smart Switches', 'Alexa', 'Video Door Phone', 'Smart Locks'],
    color: '#7c3aed', bg: '#f5f3ff',
  },
  {
    id: 5, category: 'Hardware Supply', emoji: '🪛',
    title: 'Building Hardware — 50-Unit Apartment Project',
    location: 'Kompally, Hyderabad', date: 'November 2023',
    desc: 'Bulk supply of 50-unit project with door handles, mortise locks, tower bolts, hinges, door closers, and complete hardware package.',
    tags: ['Bulk Supply', 'Door Handles', 'Locks', '50 Units'],
    color: '#f59e0b', bg: '#fffbeb',
  },
  {
    id: 6, category: 'EV Charger', emoji: '🔋',
    title: 'EV Charging Station — Gated Community',
    location: 'Kondapur, Hyderabad', date: 'October 2023',
    desc: 'Installed 4 EV charging points with 7.4 kW AC chargers, smart metering, and dedicated electrical feeder for a 200-flat gated community.',
    tags: ['EV Chargers', 'Smart Metering', '7.4 kW', 'Gated Community'],
    color: '#10b981', bg: '#f0fdf4',
  },
];

const WORK_CATS = ['All', 'Solar Installation', 'Electrical Wiring', 'CCTV & Security', 'Home Automation', 'Hardware Supply', 'EV Charger'];

export default function About({ setCurrentPage }) {
  const [workFilter, setWorkFilter] = useState('All');
  const filteredWork = workFilter === 'All' ? OUR_WORK : OUR_WORK.filter(w => w.category === workFilter);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 font-sans">
      {/* Back button */}
      <button 
        type="button"
        onClick={() => setCurrentPage('back')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Previous Page
      </button>
      
      {/* 1. Header Banner */}
      <div className="text-center mb-16">
        <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-2.5 py-0.5 rounded flex items-center gap-1.5 w-max mx-auto">
          <Sparkles className="w-3.5 h-3.5" /> Company Profile
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mt-3 leading-tight">Drisha Trading Company</h1>
        <p className="text-slate-500 text-xs mt-2 max-w-xl mx-auto leading-relaxed">
          Your trusted one-stop destination for premium building hardware, electrical accessories, solar installation services, and smart home solutions — proudly serving Hyderabad from Secunderabad.
        </p>
      </div>

      {/* 2. About the Company */}
      <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary-600" />
            Who We Are
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed mt-4 font-medium">
            Drisha Trading Company (DTC) is a Secunderabad-based wholesale and retail supplier of premium building hardware, electrical accessories, plumbing solutions, and engineering services.
          </p>
          <p className="text-xs text-slate-600 leading-relaxed mt-3.5 font-medium">
            From physical materials like door handles, wires, MCBs, and CPVC pipes to advanced engineering services like rooftop solar installation, EV chargers, and smart home setups — we coordinate everything under one roof for property developers, contractors, and homeowners across Hyderabad.
          </p>
        </div>
        <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 flex items-center justify-center p-8">
          <div className="text-center space-y-3">
            <div className="flex justify-center gap-4">
              <Building2 className="w-14 h-14 text-primary-600" />
            </div>
            <div className="text-xs font-bold text-slate-700">Drisha Trading Company</div>
            <div className="text-[10px] text-slate-400 font-medium">Hardware · Electrical · Solar · Smart Homes</div>
          </div>
        </div>
      </div>

      {/* 3. Our Offerings — 4 cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
        {/* Building Hardware */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="bg-primary-50 text-primary-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">Building Hardware</h3>
            <p className="text-xs text-slate-500 font-semibold mt-1">Doors, Handles, Locks & Fittings</p>
            <p className="text-xs text-slate-600 leading-relaxed mt-4 font-medium">
              Premium door handles, mortise locks, butt hinges, door closers, digital safes, and teak/flush doors. Complete supply-chain delivery with tax-compliant GST invoicing.
            </p>
          </div>
          <div className="border-t border-slate-50 pt-4 mt-6 flex justify-between text-xs">
            <span className="font-bold text-slate-400">GSTIN: 36DYCPS9656B1Z2</span>
            <span className="font-bold text-primary-600">Bablu Sharma, Director</span>
          </div>
        </div>

        {/* Electrical & Cables */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="bg-primary-50 text-primary-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">Electrical & Plumbing</h3>
            <p className="text-xs text-slate-500 font-semibold mt-1">Wires, Pipes, Switchgear & Lighting</p>
            <p className="text-xs text-slate-600 leading-relaxed mt-4 font-medium">
              Havells copper wires, Astral CPVC/PVC pipes, Crabtree modular switches, Havells MCBs, Philips LED downlights, Luminous inverters, and full-range electrical accessories.
            </p>
          </div>
          <div className="border-t border-slate-50 pt-4 mt-6 flex justify-between text-xs">
            <span className="font-bold text-slate-400">Hyderabad-wide Delivery</span>
            <span className="font-bold text-primary-600">24–48hr Dispatch</span>
          </div>
        </div>

        {/* Solar & Energy */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="bg-primary-50 text-primary-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <SunDim className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">Solar Energy Solutions</h3>
            <p className="text-xs text-slate-500 font-semibold mt-1">Rooftop Solar, AMC & Net Metering</p>
            <p className="text-xs text-slate-600 leading-relaxed mt-4 font-medium">
              Residential on-grid and hybrid solar grid setup, net-metering synchronization, solar AMC annual maintenance contracts, and heat pump water heater installations across Hyderabad.
            </p>
          </div>
          <div className="border-t border-slate-50 pt-4 mt-6 flex justify-between text-xs">
            <span className="font-bold text-slate-400">Hyderabad Coverage Only</span>
            <span className="font-bold text-primary-600">Free Site Audit Included</span>
          </div>
        </div>

        {/* Smart & EV */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="bg-primary-50 text-primary-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">Smart & EV Solutions</h3>
            <p className="text-xs text-slate-500 font-semibold mt-1">EV Chargers, DB Dressing & Safety Audits</p>
            <p className="text-xs text-slate-600 leading-relaxed mt-4 font-medium">
              Smart EV charging stations, professional DB dressing panel installation, electrical safety audits, and smart home security sensor setups for modern residences.
            </p>
          </div>
          <div className="border-t border-slate-50 pt-4 mt-6 flex justify-between text-xs">
            <span className="font-bold text-slate-400">Installation Warranty</span>
            <span className="font-bold text-primary-600">5-Year Guarantee</span>
          </div>
        </div>
      </div>

      {/* 4. Showroom Location */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-10 shadow-sm mb-16">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
          <div className="max-w-md">
            <span className="text-[10px] font-bold text-primary-650 uppercase tracking-widest bg-primary-50 px-2.5 py-0.5 rounded">
              Physical Location
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-3 leading-tight">Visit Our Showroom</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed font-medium">
              Explore modular switchboards, CPVC plumbing fittings, digital safes, door handles, and solar panel exhibits in person. Speak directly to our technical consultants.
            </p>
            <div className="mt-5 space-y-2.5 text-xs text-slate-700 font-medium">
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4.5 h-4.5 text-secondary-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Drisha Trading Company Showroom</strong><br />
                  Secunderabad Metro Area (Near Metro Station Pillar),<br />
                  Hyderabad, Telangana, 500003
                </span>
              </p>
            </div>
            
            <a
              href="https://www.google.com/maps/search/?api=1&query=Secunderabad+Metro+Station+Hyderabad+Telangana"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 bg-secondary-500 hover:bg-secondary-600 text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-sm transition-all"
            >
              <MapPin className="w-4 h-4" />
              Get Directions on Google Maps
            </a>
          </div>

          <div className="w-full lg:w-96 xl:w-[450px] aspect-video sm:aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden border border-slate-200 shadow-sm shrink-0 bg-slate-50">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.495047864811!2d78.49791011533267!3d17.43602120600378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9a3dc5555555%3A0x64e815668efd5a08!2sSecunderabad+East+Metro+Station!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Drisha Trading Company Showroom Location"
            ></iframe>
          </div>
        </div>
      </div>

      {/* 5. Contact Details */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Users className="w-5.5 h-5.5 text-secondary-400" />
          Contact Directory
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300">
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-secondary-400">Showroom Address</h4>
            <p className="flex gap-2 items-start leading-relaxed">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>
                Secunderabad Metro Area,<br />
                Hyderabad, Telangana, 500003
              </span>
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Secunderabad+Metro+Station+Hyderabad+Telangana"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-secondary-400 hover:text-secondary-300 hover:underline"
            >
              <MapPin className="w-3.5 h-3.5" />
              Get Google Maps Directions →
            </a>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-secondary-400">Phone Support</h4>
            <p className="flex gap-2 items-start leading-relaxed">
              <PhoneCall className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>
                Bablu Sharma: +91 90596 56906<br />
                Inquiry Support: +91 93470 33868
              </span>
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-secondary-400">Email</h4>
            <p className="flex gap-2 items-start leading-relaxed">
              <Mail className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>
                support@Drishatrading.com
              </span>
            </p>
          </div>
        </div>

        {/* GSTIN callout */}
        <div className="mt-8 border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-emerald-500" />
            <span>Authorized Tax Partner: <strong>GSTIN 36DYCPS9656B1Z2</strong></span>
          </div>
          <span className="text-[10px] text-slate-500 font-bold font-mono">Drisha TRADING COMPANY — Secunderabad, Hyderabad</span>
        </div>
      </div>

      {/* ══════════════════════════════════════
          OUR WORK / PORTFOLIO
      ══════════════════════════════════════ */}
      <div className="mt-16">
        {/* Section header */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">
            <Camera className="w-3.5 h-3.5" /> Our Work
          </span>
          <h2 className="text-3xl font-black text-slate-900 mt-3">Projects We've Completed</h2>
          <p className="text-slate-500 text-sm mt-2 max-w-lg mx-auto leading-relaxed">
            Real installations, real results. Browse our completed projects across Hyderabad — from rooftop solar to full home automation.
          </p>
        </div>

        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {WORK_CATS.map(cat => (
            <button key={cat} onClick={() => setWorkFilter(cat)}
              className={`text-xs font-bold px-4 py-2 rounded-full border transition-all
                ${workFilter === cat
                  ? 'bg-primary-600 text-white border-primary-600 shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:text-primary-600'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Project cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {filteredWork.map(work => (
            <div key={work.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
              {/* Card header with emoji visual */}
              <div className="relative h-44 flex items-center justify-center overflow-hidden" style={{ background: work.bg }}>
                <div className="text-[100px] opacity-30 select-none group-hover:scale-110 transition-transform duration-500">
                  {work.emoji}
                </div>
                <div className="absolute inset-0 flex flex-col justify-between p-4">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border"
                      style={{ color: work.color, borderColor: work.color + '40', background: work.color + '15' }}>
                      {work.category}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1 text-slate-600 font-medium bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full">
                      <MapPin className="w-3 h-3" /> {work.location}
                    </span>
                    <span className="flex items-center gap-1 text-slate-600 font-medium bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Calendar className="w-3 h-3" /> {work.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-black text-slate-900 text-sm leading-tight">{work.title}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed flex-1">{work.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {work.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ color: work.color, background: work.bg, border: `1px solid ${work.color}30` }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <button onClick={() => setCurrentPage('services')}
                  className="mt-4 w-full text-xs font-bold py-2 rounded-xl border-2 transition-all flex items-center justify-center gap-1.5"
                  style={{ borderColor: work.color, color: work.color }}
                  onMouseEnter={e => { e.currentTarget.style.background = work.color; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = work.color; }}>
                  <CheckCircle className="w-3.5 h-3.5" /> Book Similar Service
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-primary-700 to-primary-900 rounded-3xl p-8 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-[200px] opacity-5 select-none">🏗️</div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black">Have a Project in Mind?</h3>
            <p className="text-blue-200 text-sm mt-2 max-w-md mx-auto">Let Drisha Trading Company handle your next installation — from solar panels to smart home wiring.</p>
            <div className="flex justify-center gap-4 mt-6 flex-wrap">
              <button onClick={() => setCurrentPage('services')}
                className="bg-white text-primary-700 hover:bg-blue-50 font-black text-sm px-6 py-3 rounded-xl transition-all flex items-center gap-2">
                <Wrench className="w-4 h-4" /> Book a Service
              </button>
              <button onClick={() => setCurrentPage('quote')}
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all">
                Get a Free Quote
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
