import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Clock, Mail, MapPin, PhoneCall } from 'lucide-react';
import { PRODUCT_CATEGORIES, SERVICE_CATEGORIES } from '../data/categories';

export default function Footer({ setCurrentPage }) {
  return (
    <footer className="bg-slate-900 text-slate-400 font-sans mt-auto">

      {/* Trust signals strip */}
      <div className="border-b border-slate-800 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { icon: ShieldCheck, color: 'text-emerald-400', title: 'Secure Payments', desc: 'Razorpay encrypted checkout' },
            { icon: Truck, color: 'text-blue-400', title: 'Fast Delivery', desc: 'Hyderabad — 24 to 48 hours' },
            { icon: RotateCcw, color: 'text-amber-400', title: '7-Day Returns', desc: 'Hassle-free hardware returns' },
            { icon: Clock, color: 'text-purple-400', title: '24/7 Support', desc: 'Drisha AI chatbot always on' },
          ].map(({ icon: Icon, color, title, desc }) => (
            <div key={title} className="flex gap-3 items-start">
              <div className="p-2.5 rounded-xl bg-slate-800 shrink-0">
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">{title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main columns */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-5 gap-8">

        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-white font-black text-lg mb-1">Drisha Trading</h3>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">One Stop Solution</p>
          <p className="text-xs text-slate-500 leading-relaxed">
            Your complete construction and appliance marketplace. Products, services, and bulk supply — all under one roof in Hyderabad.
          </p>
          <div className="mt-4 flex flex-col gap-2 text-xs">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-slate-300 font-mono">GSTIN: 36DYCPS9656B1Z2</span>
            </span>
          </div>
        </div>

        {/* Products */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Products</h4>
          <ul className="space-y-2 text-xs">
            {PRODUCT_CATEGORIES.slice(0, 10).map(c => (
              <li key={c.id}>
                <button onClick={() => setCurrentPage('catalog')} className="hover:text-white transition flex items-center gap-1.5">
                  <span>{c.emoji}</span> {c.name}
                </button>
              </li>
            ))}
            <li>
              <button onClick={() => setCurrentPage('catalog')} className="text-primary-400 hover:text-primary-300 font-semibold transition">
                + 19 More Categories →
              </button>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Book Services</h4>
          <ul className="space-y-2 text-xs">
            {SERVICE_CATEGORIES.map(s => (
              <li key={s.id}>
                <button onClick={() => setCurrentPage('services')} className="hover:text-white transition flex items-center gap-1.5">
                  <span>{s.emoji}</span> {s.group}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Partner */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Partner With Us</h4>
          <ul className="space-y-2 text-xs">
            {[
              ['🏪', 'Sell on DTC', 'seller'],
              ['🔧', 'Become a Service Partner', 'partner'],
              ['📦', 'Bulk Orders (B2B)', 'bulk'],
              ['📊', 'Advertise on DTC', 'about'],
            ].map(([emoji, label, page]) => (
              <li key={label}>
                <button onClick={() => setCurrentPage(page)} className="hover:text-white transition flex items-center gap-1.5">
                  <span>{emoji}</span> {label}
                </button>
              </li>
            ))}
          </ul>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mt-6 mb-4 font-sans">Quick Links</h4>
          <ul className="space-y-2 text-xs">
            {[
              ['🏠', 'Home', 'home'],
              ['🛍️', 'Products Catalog', 'catalog'],
              ['🏷️', 'Brands Offered', 'catalog'],
              ['📦', 'My Orders', 'orders'],
              ['📍', 'Track Inquiry', 'tracking'],
              ['🤝', 'About Us', 'about'],
              ['💬', 'Customer Support', 'support'],
            ].map(([emoji, label, page]) => (
              <li key={label}>
                <button onClick={() => setCurrentPage(page)} className="hover:text-white transition flex items-center gap-1.5 font-sans">
                  <span>{emoji}</span> {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact Us</h4>
          <ul className="space-y-3 text-xs">
            <li className="flex gap-2 items-start">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>Secunderabad Metro Area,<br />Hyderabad, Telangana 500003</span>
            </li>
            <li className="flex gap-2 items-center">
              <PhoneCall className="w-4 h-4 text-slate-500 shrink-0" />
              <div>
                <div className="text-slate-300 font-semibold">+91 90596 56906</div>
                <div className="text-slate-300 font-semibold">+91 93470 33868</div>
              </div>
            </li>
            <li className="flex gap-2 items-center">
              <Mail className="w-4 h-4 text-slate-500 shrink-0" />
              <span>support@drishatrading.com</span>
            </li>
          </ul>

          <div className="mt-5 space-y-2">
            <div className="bg-slate-800 rounded-xl p-3 text-xs">
              <div className="text-slate-400 font-semibold mb-0.5">Business Hours</div>
              <div className="text-slate-300">Mon – Sat: 9:00 AM – 7:00 PM</div>
              <div className="text-slate-500">Sun: 10:00 AM – 4:00 PM</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 py-5 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} Drisha Trading Company. All Rights Reserved.</div>
          <div className="flex items-center gap-5 flex-wrap">
            <button onClick={() => setCurrentPage('support')} className="hover:text-slate-300 transition">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => setCurrentPage('support')} className="hover:text-slate-300 transition">Terms &amp; Conditions</button>
            <span>•</span>
            <span>GSTIN: 36DYCPS9656B1Z2</span>
            <span>•</span>
            <span>Secunderabad, Hyderabad</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
