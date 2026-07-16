import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../store/useStore';
import {
  ShoppingCart, Search, User, ShieldCheck, MapPin, PhoneCall,
  LogOut, FileText, Menu, X, Heart, Package, Wrench,
  BarChart2, ChevronDown, Mail, Grid
} from 'lucide-react';
import Logo from './Logo';

const NAV_LINKS = [
  { label: 'Home', page: 'home' },
  { label: 'Shop', page: 'catalog' },
  { label: 'Services', page: 'services', isNew: true },
  { label: 'Brands', page: 'catalog' },
  { label: 'Offers', page: 'catalog' },
  { label: 'Projects', page: 'about' },
  { label: 'Bulk Orders', page: 'bulk' },
  { label: 'Support', page: 'support' },
];

const SEARCH_CATS = [
  'All Categories','Building Hardware','Electrical','Lighting','Home Appliances',
  'Pipes & Fittings','Wires & Cables','Steel & Metal','Safety Equipment','CCTV & Security',
  'Paints & Finishes','Hand Tools','Power Tools','Solar & Energy','HVAC',
];

export default function Header({ setCurrentPage, setSelectedProductId, currentPage }) {
  const {
    cart, setSelectedCategory, setIsChatOpen, userRole, userName, logout
  } = useStore();

  const [searchQuery, setSearchQuery]       = useState('');
  const [searchCat, setSearchCat]           = useState('All Categories');
  const [suggestions, setSuggestions]       = useState([]);
  const [showSugg, setShowSugg]             = useState(false);
  const [mobileOpen, setMobileOpen]         = useState(false);
  const suggRef                             = useRef(null);
  const cartCount = cart.reduce((t, i) => t + i.quantity, 0);

  /* search autocomplete */
  useEffect(() => {
    if (searchQuery.trim().length < 2) { setSuggestions([]); return; }
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`http://localhost:5000/api/products?search=${encodeURIComponent(searchQuery)}`);
        if (r.ok) setSuggestions((await r.json()).slice(0, 8));
      } catch {}
    }, 220);
    return () => clearTimeout(t);
  }, [searchQuery]);

  useEffect(() => {
    const fn = e => { if (suggRef.current && !suggRef.current.contains(e.target)) setShowSugg(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const handleSearch = e => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    window.dispatchEvent(new CustomEvent('catalog-search', { detail: searchQuery }));
    setCurrentPage('catalog');
    setShowSugg(false);
  };

  return (
    <header className="sticky top-0 z-50 font-sans shadow-md">

      {/* ── Row 1: Top info bar ── */}
      <div className="bg-[#1a1a2e] text-slate-300 text-xs py-2">
        <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <a href="tel:+919059656906" className="flex items-center gap-1.5 hover:text-white transition">
              <PhoneCall className="w-3 h-3 text-blue-400" /> 8121611555
            </a>
            <a href="mailto:drishatrading@outlook.com" className="flex items-center gap-1.5 hover:text-white transition hidden sm:flex">
              <Mail className="w-3 h-3 text-blue-400" /> drishatrading@outlook.com
            </a>
            <span className="flex items-center gap-1.5 text-slate-400 hidden md:flex">
              <MapPin className="w-3 h-3 text-blue-400" /> Delivering Across India
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setCurrentPage('tracking')} className="hover:text-white transition flex items-center gap-1">
              <Package className="w-3 h-3" /> Track Order
            </button>
            <span className="text-slate-600">|</span>
            <button onClick={() => setCurrentPage('orders')} className="hover:text-white transition flex items-center gap-1">
              <FileText className="w-3 h-3" /> My Orders
            </button>
            <span className="text-slate-600">|</span>
            <button className="hover:text-white transition flex items-center gap-1">
              <Heart className="w-3 h-3" /> Wishlist
            </button>
            <span className="text-slate-600">|</span>
            <div className="flex items-center gap-1.5">
              <User className="w-3 h-3 text-blue-400" />
              <span className="text-slate-300 font-semibold truncate max-w-[80px]">{userName || 'Guest'}</span>
              {userRole && (
                <button onClick={() => { logout(); setCurrentPage('home'); }}
                  className="text-red-400 hover:text-red-300 flex items-center gap-0.5 font-bold ml-1 transition">
                  <LogOut className="w-3 h-3" /> Logout
                </button>
              )}
              {userRole === 'admin' && (
                <button onClick={() => setCurrentPage('admin')}
                  className="ml-1 text-amber-400 hover:text-amber-300 font-bold transition">Admin</button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Row 2: Logo + Search + Icons ── */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center gap-4">
          {/* Logo */}
          <button onClick={() => setCurrentPage('home')} className="flex items-center gap-2.5 shrink-0 group">
            <Logo className="w-14 h-14 group-hover:scale-105 transition-transform" />
            <div className="hidden sm:block text-left">
              <div className="font-black text-xl text-primary-850 text-[#1e40af] leading-none">DTC</div>
              <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-tight font-sans">DRISHA TRADING COMPANY</div>
            </div>
          </button>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl relative" ref={suggRef}>
            <form onSubmit={handleSearch} className="flex items-stretch border-2 border-primary-800 border-[#1e40af] rounded-lg overflow-hidden shadow-sm h-11">
              <select value={searchCat} onChange={e => setSearchCat(e.target.value)}
                className="bg-slate-50 border-r border-slate-200 text-xs font-semibold text-slate-700 px-3 py-0 outline-none cursor-pointer hidden md:block min-w-[140px]">
                {SEARCH_CATS.map(c => <option key={c}>{c}</option>)}
              </select>
              <input type="text" placeholder="Search products, brands, electricians, plumbers, services..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setShowSugg(true); }}
                onFocus={() => setShowSugg(true)}
                className="flex-1 px-4 py-3 text-sm outline-none" />
              <button type="submit"
                className="bg-[#1e40af] hover:bg-[#1d4ed8] text-white font-black px-6 flex items-center gap-1.5 text-sm transition shrink-0 h-full">
                <Search className="w-4 h-4" /> <span className="hidden sm:inline">Search</span>
              </button>
            </form>

            {showSugg && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 overflow-hidden">
                {suggestions.map(p => {
                  const img = p.images?.split(',')[0];
                  return (
                    <button key={p.id}
                      onClick={() => { setSelectedProductId(p.id); setCurrentPage('details'); setShowSugg(false); setSearchQuery(''); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 border-b border-slate-50 last:border-0 transition">
                      <img src={img || '/images/placeholder.jpg'} alt="" className="w-9 h-9 object-cover rounded-lg border border-slate-100" />
                      <div className="text-left flex-1">
                        <div className="text-sm font-semibold text-slate-800">{p.name}</div>
                        <div className="text-xs text-primary-800 font-bold">₹{p.price?.toLocaleString('en-IN')}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-3 shrink-0">
            <button onClick={() => setCurrentPage('about')} className="hidden md:flex flex-col items-center gap-0.5 text-slate-600 hover:text-primary-800 transition group">
              <BarChart2 className="w-5 h-5" />
              <span className="text-[10px] font-semibold">Compare</span>
            </button>
            <button className="hidden md:flex flex-col items-center gap-0.5 text-slate-600 hover:text-red-500 transition">
              <Heart className="w-5 h-5" />
              <span className="text-[10px] font-semibold">Wishlist</span>
            </button>
            <button onClick={() => setCurrentPage('cart')} className="flex flex-col items-center gap-0.5 text-slate-600 hover:text-primary-800 transition relative">
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-semibold">Cart</span>
            </button>
            <button onClick={() => setMobileOpen(v => !v)} className="md:hidden p-2 text-slate-700 hover:bg-slate-50 rounded-lg">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Row 3: Nav bar (also Sticky) ── */}
      <div className="bg-white border-b border-slate-200 hidden md:block sticky top-[69px] z-45 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 flex items-center">
          {/* Shop by Category button */}
          <button onClick={() => setCurrentPage('catalog')}
            className="flex items-center gap-2 bg-[#1e40af] hover:bg-[#1d4ed8] text-white font-bold text-sm px-5 py-3 mr-6 transition-colors shrink-0">
            <Grid className="w-4 h-4" />
            Shop by Category
          </button>

          {/* Nav links */}
          <div className="flex items-center gap-2">
            {NAV_LINKS.map(link => (
              <button key={link.label} onClick={() => setCurrentPage(link.page)}
                className={`px-5 py-3 text-sm font-semibold transition-all border-b-2 whitespace-nowrap flex items-center gap-1
                  ${currentPage === link.page
                    ? 'text-primary-800 border-primary-800 text-[#1e40af] border-[#1e40af]'
                    : 'text-slate-700 hover:text-primary-800 border-transparent hover:border-primary-300'}`}>
                {link.label}
                {link.isNew && (
                  <span className="bg-orange-500 text-white font-extrabold text-[8px] px-1.5 py-0.5 rounded-full animate-pulse shadow-sm">
                    NEW
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="ml-auto text-xs text-slate-400 italic hidden xl:block">
            One Stop Solution for Construction &amp; Appliance Market
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b shadow-lg">
          {NAV_LINKS.map(link => (
            <button key={link.label} onClick={() => { setCurrentPage(link.page); setMobileOpen(false); }}
              className="w-full text-left px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 border-b border-slate-50 transition">
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
