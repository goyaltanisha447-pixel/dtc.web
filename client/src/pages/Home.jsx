import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingCart, ChevronRight, Star, Flame, Sparkles, ArrowRight,
  TrendingUp, Package, Wrench, CheckCircle, Truck, RotateCcw,
  Phone, Shield, ShieldCheck, HelpCircle, Heart, Info,
  ShoppingBag, Tag, Activity, FileText, ThumbsUp, ChevronDown,
  Settings, User, Plus, X, BarChart2, MessageSquare, AlertCircle, Wheat
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { TOP_BRANDS } from '../data/categories';

// Consistent Lucide Icons for Category Sidebar & Department Cards
const CATEGORY_ICONS = {
  'building-hardware': ShieldCheck,
  'electrical-power': ZapIcon,
  'lighting': LightbulbIcon,
  'home-appliances': TvIcon,
  'pipes-fittings': Settings,
  'wires-cables': Activity,
  'wood-boards': LayersIcon,
  'steel-metal': HammerIcon,
  'safety-security': Shield,
  'cctv-surveillance': VideoIcon,
  'digital-lockers': LockIcon,
  'construction': BuildingIcon,
  'electrical': ZapIcon,
  'hardware': HammerIcon,
  'appliances': TvIcon,
  'kitchen': UtensilsIcon,
  'safety': Shield,
  'industrial': Wrench,
  'automation': CpuIcon,
  'groceries': WheatIcon
};

// Helper components for Lucide icons
function ZapIcon(props) { return <Activity {...props} className={props.className || "text-primary-600"} />; }
function LightbulbIcon(props) { return <Sparkles {...props} className={props.className || "text-secondary-500"} />; }
function TvIcon(props) { return <ShoppingBag {...props} className={props.className || "text-cyan-500"} />; }
function LayersIcon(props) { return <Package {...props} className={props.className || "text-emerald-500"} />; }
function HammerIcon(props) { return <Wrench {...props} className={props.className || "text-rose-500"} />; }
function VideoIcon(props) { return <ShieldCheck {...props} className={props.className || "text-slate-500"} />; }
function LockIcon(props) { return <Shield {...props} className={props.className || "text-indigo-500"} />; }
function BuildingIcon(props) { return <TrendingUp {...props} className={props.className || "text-amber-500"} />; }
function UtensilsIcon(props) { return <Tag {...props} className={props.className || "text-orange-500"} />; }
function CpuIcon(props) { return <Activity {...props} className={props.className || "text-teal-500"} />; }
function WheatIcon(props) { return <Wheat {...props} className={props.className || "text-amber-500"} />; }

const SIDEBAR_CATS = [
  {
    id: 'building-hardware', name: 'Building Hardware', iconKey: 'building-hardware',
    color: '#f97316', bg: '#fff7ed',
    subs: ['Door Handles & Pulls', 'Door Locks & Knobs', 'Door Closers', 'Hinges', 'Tower Bolts', 'Cabinet Hardware', 'Brackets']
  },
  {
    id: 'switchgear', name: 'Electrical & Switchgear', iconKey: 'electrical-power',
    color: '#1e40af', bg: '#eff6ff',
    subs: ['Switches & Sockets', 'MCBs & Distribution Accessories', 'Switch Plates & Boxes']
  },
  {
    id: 'lighting', name: 'Lighting Solutions', iconKey: 'lighting',
    color: '#f97316', bg: '#fff7ed',
    subs: ['Pendant Lights & Chandeliers', 'Decorative Fixtures', 'LED Downlights', 'Smart Lighting', 'Outdoor Lights']
  },
  {
    id: 'appliances', name: 'Home Appliances', iconKey: 'home-appliances',
    color: '#0891b2', bg: '#ecfeff',
    subs: ['Ceiling Fans', 'Water Heaters', 'Air Coolers', 'Air Purifiers', 'Water Purifiers', 'Vacuum Cleaners']
  },
  {
    id: 'pipes', name: 'Pipes & Fittings', iconKey: 'pipes-fittings',
    color: '#0f766e', bg: '#f0fdfa',
    subs: ['PVC Pipes', 'CPVC Pipes', 'PVC Fittings', 'CPVC Fittings', 'Industrial Valves']
  },
  {
    id: 'wires', name: 'Wires & Cables', iconKey: 'wires-cables',
    color: '#1e40af', bg: '#eff6ff',
    subs: ['House Wiring Wires', 'Industrial Cables', 'Armored Cables']
  },
  {
    id: 'wood', name: 'Wood & Boards', iconKey: 'wood-boards',
    color: '#92400e', bg: '#fef3c7',
    subs: ['Plywood', 'Block Boards', 'MDF', 'Particle Boards', 'Laminates', 'Doors']
  },
  {
    id: 'steel', name: 'Steel & Metal Products', iconKey: 'steel-metal',
    color: '#64748b', bg: '#f8fafc',
    subs: ['Steel Pipes', 'Steel Tubes', 'Steel Rods', 'Metallic Sheets']
  },
  {
    id: 'safety', name: 'Safety & Fire Fighting', iconKey: 'safety-security',
    color: '#dc2626', bg: '#fef2f2',
    subs: ['Helmets', 'Shoes', 'Gloves', 'Harness', 'Masks', 'Fire Extinguishers', 'Smoke Detectors']
  },
  {
    id: 'cctv', name: 'CCTV & Surveillance', iconKey: 'cctv-surveillance',
    color: '#334155', bg: '#f8fafc',
    subs: ['Bullet & Dome Cameras', 'DVRs & NVRs', 'Monitors & Accessories']
  },
  {
    id: 'tools', name: 'Hand & Power Tools', iconKey: 'building-hardware',
    color: '#1e40af', bg: '#eff6ff',
    subs: ['Drills & Impact Drivers', 'Angle Grinders', 'Rotary Hammers', 'Screwdrivers', 'Wrenches', 'Spanners']
  },
  {
    id: 'groceries', name: 'Groceries & Staples', iconKey: 'groceries',
    color: '#d97706', bg: '#fef3c7',
    subs: ['Atta, Flours & Sooji', 'Pulses & Dals', 'Sugar & Sweeteners']
  },
];

const INDUSTRIES = [
  { name: 'Residential', desc: 'Homes & apartments', icon: '🏡', bg: 'from-blue-50 to-blue-100' },
  { name: 'Commercial', desc: 'Offices & showrooms', icon: '🏢', bg: 'from-orange-50 to-orange-100' },
  { name: 'Industrial', desc: 'Factories & setups', icon: '🏭', bg: 'from-slate-50 to-slate-100' },
  { name: 'Builders', desc: 'Bulk supply pricing', icon: '👷', bg: 'from-emerald-50 to-emerald-100' },
  { name: 'Architects', desc: 'Design specifications', icon: '📐', bg: 'from-purple-50 to-purple-100' },
  { name: 'Interior Designers', desc: 'Hardware packages', icon: '🛋️', bg: 'from-rose-50 to-rose-100' },
  { name: 'Hotels', desc: 'Hospitality fitting supply', icon: '🏨', bg: 'from-teal-50 to-teal-100' },
  { name: 'Hospitals', desc: 'Specialized plumbing & safety', icon: '🏥', bg: 'from-cyan-50 to-cyan-100' },
];

const SERVICES_LIST = [
  { id: 'elec', name: 'Electrician', iconKey: 'electrical', rate: 4.8, price: '₹299', desc: 'Short circuit, switch repair' },
  { id: 'plumb', name: 'Plumber', iconKey: 'industrial', rate: 4.7, price: '₹349', desc: 'Leakage, faucet installs' },
  { id: 'carp', name: 'Carpenter', iconKey: 'hardware', rate: 4.9, price: '₹399', desc: 'Furniture, lock fittings' },
  { id: 'paint', name: 'Painter', iconKey: 'construction', rate: 4.6, price: '₹499', desc: 'Wall painting, touch-ups' },
  { id: 'ac', name: 'AC Service', iconKey: 'appliances', rate: 4.8, price: '₹449', desc: 'Cleaning, filter replace' },
  { id: 'tv', name: 'TV Repair', iconKey: 'automation', rate: 4.7, price: '₹399', desc: 'Display, port diagnostics' },
  { id: 'cctv', name: 'CCTV Install', iconKey: 'safety-security', rate: 4.9, price: '₹799', desc: 'Camera mapping & setup' },
  { id: 'solar', name: 'Solar Install', iconKey: 'lighting', rate: 4.9, price: 'Quote', desc: 'Rooftop on-grid systems' },
];

const LARGE_PRODUCT_CATS = [
  { name: 'Construction', desc: 'Cement, sand, aggregates, waterproofing', iconKey: 'construction', bg: 'from-orange-500 to-orange-600', catId: 'building-materials', emoji: '🧱' },
  { name: 'Electrical', desc: 'Wires, switchgears, sockets, conduit pipes', iconKey: 'electrical', bg: 'from-blue-700 to-blue-800', catId: 'electrical-supplies', emoji: '⚡' },
  { name: 'Hardware', desc: 'Locks, door handles, fasteners, fittings', iconKey: 'hardware', bg: 'from-slate-600 to-slate-700', catId: 'hardware-fasteners', emoji: '🪛' },
  { name: 'Home Appliances', desc: 'ACs, water heaters, fans, air purifiers', iconKey: 'appliances', bg: 'from-cyan-600 to-cyan-700', catId: 'home-appliances', emoji: '🏠' },
  { name: 'Kitchen', desc: 'Mixers, induction cooktops, modular systems', iconKey: 'kitchen', bg: 'from-orange-600 to-orange-700', catId: 'kitchen', emoji: '🍳' },
  { name: 'Safety', desc: 'Helmets, fire extinguishers, shoes, gloves', iconKey: 'safety', bg: 'from-rose-500 to-rose-600', catId: 'safety-equipment', emoji: '🦺' },
  { name: 'Industrial', desc: 'Power tools, air compressors, packaging', iconKey: 'industrial', bg: 'from-indigo-600 to-indigo-700', catId: 'power-tools', emoji: '⚙️' },
  { name: 'Automation', desc: 'Smart lights, cameras, automatic locks', iconKey: 'automation', bg: 'from-teal-600 to-teal-700', catId: 'digital-lockers', emoji: '🤖' },
];

const BRANDS_LIST = [
  { name: 'Asian Paints', desc: 'Paints & Primers' },
  { name: 'Bosch', desc: 'Power Tools' },
  { name: 'Havells', desc: 'Wires & Switchgear' },
  { name: 'Anchor', desc: 'Switches & Sockets' },
  { name: 'Crompton', desc: 'Fans & Lights' },
  { name: 'LG', desc: 'Home Appliances' },
  { name: 'Samsung', desc: 'Smart Electronics' },
  { name: 'Tata Steel', desc: 'TMT Bars & Sheets' },
  { name: 'Kajaria', desc: 'Tiles & Ceramics' },
  { name: 'Pidilite', desc: 'Adhesives & Sealants' },
];

const OFFERS = [
  { title: 'Flat 20% OFF', desc: 'On all modular switches & plates', badge: 'Weekend Deals', color: 'from-orange-500 to-orange-600' },
  { title: 'Buy 2 Get 1', desc: 'Free safety helmets & gear', badge: 'Safety Week', color: 'from-blue-600 to-blue-700' },
  { title: 'Free Installation', desc: 'On CCTV systems & smart lockers', badge: 'Free Installation', color: 'from-emerald-500 to-teal-600' },
  { title: 'Free Delivery', desc: 'On cement bulk orders above 100 bags', badge: 'Free Delivery', color: 'from-orange-600 to-orange-700' },
];

const TABS = ['Best Sellers', 'New Arrivals', 'Top Rated', 'Offers'];

export default function Home({ setCurrentPage, setSelectedProductId }) {
  const { cart, wishlist = [], addToCart, recentlyViewed = [], setSelectedCategory, setActiveDivision } = useStore();

  const [activeTab, setActiveTab] = useState('Best Sellers');
  const [activeCat, setActiveCat] = useState('building-hardware');
  const [hoveredCat, setHoveredCat] = useState(null);
  const [products, setProducts] = useState([]);
  const [toast, setToast] = useState('');
  
  // Compare List states
  const [compareList, setCompareList] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  
  // RFQ Sourcing states
  const [rfqForm, setRfqForm] = useState({ name: '', phone: '', material: '', qty: '', note: '' });
  const [rfqSubmitted, setRfqSubmitted] = useState(false);
  
  // Interactive Demonstration Dashboards states
  const [dashboardRole, setDashboardRole] = useState(null); // 'customer' | 'seller' | 'partner'

  // Service Booking Stepper states
  const [bookingStep, setBookingStep] = useState(0); // 0: Choose, 1: Date, 2: Assign, 3: Success
  const [bookingDetails, setBookingDetails] = useState({ serviceName: '', date: '', time: '' });

  const sectionRefs = useRef({});

  // Fetch mock product details
  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(r => r.json())
      .then(setProducts)
      .catch(() => {});
  }, []);

  // Intersection observer for sticky left sidebar highlight on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveCat(e.target.dataset.catId); });
      },
      { rootMargin: '-20% 0px -50% 0px', threshold: 0.1 }
    );
    Object.values(sectionRefs.current).forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, [products]);

  const addCart = (prod, e) => {
    e.stopPropagation();
    addToCart(prod, 1);
    setToast(`"${prod.name}" added to cart!`);
    setTimeout(() => setToast(''), 2500);
  };

  const toggleCompare = (prod, e) => {
    e.stopPropagation();
    if (compareList.find(p => p.id === prod.id)) {
      setCompareList(prev => prev.filter(p => p.id !== prod.id));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare a maximum of 3 products at a time.');
        return;
      }
      setCompareList(prev => [...prev, prod]);
    }
  };

  const handleRfq = (e) => {
    e.preventDefault();
    setRfqSubmitted(true);
    setTimeout(() => {
      setRfqSubmitted(false);
      setRfqForm({ name: '', phone: '', material: '', qty: '', note: '' });
    }, 3500);
  };

  const handleBooking = (e) => {
    e.preventDefault();
    setBookingStep(2);
    setTimeout(() => {
      setBookingStep(3);
    }, 1800);
  };

  const scrollToSection = (catId) => {
    const el = sectionRefs.current[catId];
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tabProducts = (() => {
    switch (activeTab) {
      case 'Offers':       return products.filter(p => p.discountPrice && p.discountPrice < p.price);
      case 'Top Rated':    return [...products].sort((a, b) => (b.reviews?.length || 0) - (a.reviews?.length || 0));
      case 'New Arrivals': return [...products].reverse();
      default:             return products;
    }
  })().slice(0, 8);

  const catProducts = (catId) => {
    return products.slice(0, 6);
  };

  return (
    <div className="bg-[#f8fafc] font-sans pb-24 relative selection:bg-blue-600 selection:text-white">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-6 z-[60] bg-slate-900 text-white text-sm font-bold px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-bounce">
          <ShoppingCart className="w-5 h-5 text-emerald-400" /> {toast}
        </div>
      )}

      {/* Floating Category Quick Assistant Widget */}
      <div className="fixed bottom-6 right-6 z-[50] flex flex-col gap-2 items-end">
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 max-w-[280px] hidden md:block">
          <div className="text-xs font-black text-slate-800 flex items-center gap-1.5 mb-2.5">
            <Sparkles className="w-4 h-4 text-primary-800 animate-pulse" />
            DTC Quick Sourcing
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3 text-xs bg-slate-50 p-2 rounded-xl">
              <span className="font-semibold text-slate-700">Need an Electrician?</span>
              <button onClick={() => { setBookingDetails(b => ({ ...b, serviceName: 'Electrician' })); setBookingStep(1); }} className="bg-secondary-500 hover:bg-secondary-650 text-white font-extrabold px-2.5 py-1.5 rounded-lg text-[10px] transition-all">Book</button>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs bg-slate-50 p-2 rounded-xl">
              <span className="font-semibold text-slate-700">Need Cement?</span>
              <button onClick={() => { setSelectedCategory('building-materials'); setCurrentPage('catalog'); }} className="bg-primary-800 hover:bg-primary-950 text-white font-extrabold px-2.5 py-1.5 rounded-lg text-[10px] transition-all">Shop</button>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs bg-slate-50 p-2 rounded-xl">
              <span className="font-semibold text-slate-700">Need CCTV Security?</span>
              <button onClick={() => { setSelectedCategory('cctv-surveillance'); setCurrentPage('catalog'); }} className="bg-slate-700 hover:bg-slate-800 text-white font-extrabold px-2.5 py-1.5 rounded-lg text-[10px] transition-all">Explore</button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4">

        {/* ══════════════════════════════════════════════
            1. HERO SECTION (Split Products & Services layout)
        ══════════════════════════════════════════════ */}
        <div className="flex gap-4 pt-4">

          {/* Left Category Sidebar (Fixed/Sticky behavior while scrolling) */}
          <div className="w-[240px] shrink-0 hidden md:block">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden sticky top-[130px] z-30">
              <div className="bg-primary-850 bg-[#1e40af] text-white text-xs font-black uppercase tracking-widest px-4 py-3.5 flex items-center gap-2">
                <Package className="w-4.5 h-4.5" /> Shop by Category
              </div>
              <div className="divide-y divide-slate-50 relative max-h-[70vh] overflow-y-auto">
                {SIDEBAR_CATS.map(cat => {
                  const Icon = CATEGORY_ICONS[cat.iconKey] || Shield;
                  return (
                    <div key={cat.id} className="relative group"
                      onMouseEnter={() => setHoveredCat(cat.id)}
                      onMouseLeave={() => setHoveredCat(null)}>
                      <button
                        onClick={() => scrollToSection(cat.id)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all hover:bg-slate-50
                          ${activeCat === cat.id ? 'bg-orange-50 border-r-4 border-secondary-500' : ''}`}>
                        <Icon className={`w-4 h-4 transition ${activeCat === cat.id ? 'text-secondary-500' : 'text-slate-400 group-hover:text-primary-800'}`} />
                        <span className={`text-xs font-semibold truncate ${activeCat === cat.id ? 'text-secondary-500 font-bold' : 'text-slate-700'}`}>
                          {cat.name}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 ml-auto shrink-0" />
                      </button>

                      {/* Subcategory flyout */}
                      {hoveredCat === cat.id && (
                        <div className="absolute left-full top-0 z-50 ml-0.5 w-[280px] bg-white shadow-2xl border border-slate-200 rounded-2xl overflow-hidden animate-in fade-in slide-in-from-left-2 duration-150">
                          <div className="px-4 py-3.5 border-b border-slate-100 flex items-center gap-2" style={{ background: cat.bg }}>
                            <Icon className="w-5 h-5" style={{ color: cat.color }} />
                            <span className="font-bold text-sm text-slate-900">{cat.name}</span>
                          </div>
                          <div className="p-3 grid grid-cols-1 gap-1">
                            {cat.subs.map(sub => (
                              <button key={sub}
                                onClick={() => { setSelectedCategory(cat.id); setCurrentPage('catalog'); }}
                                className="w-full text-left text-xs px-3 py-2 rounded-xl text-slate-600 hover:text-primary-800 hover:bg-blue-50 transition font-bold flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                                {sub}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Redesigned Split Hero Banner Layout */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              
              {/* Left Column: Products Card */}
              <div className="relative rounded-2xl overflow-hidden min-h-[320px] group shadow-sm flex items-end p-6 bg-gradient-to-br from-primary-900 to-primary-800 text-white">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all duration-300" />
                <div className="absolute right-[-40px] top-[-40px] text-[180px] opacity-10 select-none font-bold">🛒</div>
                
                <div className="relative z-10 space-y-3">
                  <span className="bg-white/10 border border-white/20 text-white font-extrabold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full">B2B &amp; B2C Marketplace</span>
                  <h2 className="text-3xl font-black leading-tight">Construction Materials &amp; Appliances</h2>
                  <p className="text-blue-200 text-xs leading-relaxed max-w-sm">Shop building hardware, switchgears, cables, paints &amp; modular kitchens directly from Secunderabad distributors.</p>
                  <button onClick={() => setCurrentPage('catalog')}
                    className="flex items-center gap-2 bg-secondary-500 hover:bg-secondary-600 text-white font-black text-xs px-5 py-3 rounded-xl transition-all shadow-md transform hover:-translate-y-0.5">
                    Shop Products <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Services Card */}
              <div className="relative rounded-2xl overflow-hidden min-h-[320px] group shadow-sm flex items-end p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all duration-300" />
                <div className="absolute right-[-40px] top-[-40px] text-[180px] opacity-10 select-none font-bold">🔧</div>

                <div className="relative z-10 space-y-3">
                  <span className="bg-orange-500/20 border border-orange-500/30 text-orange-400 font-extrabold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full">⭐ Book Verified Pros</span>
                  <h2 className="text-3xl font-black leading-tight">Professional Services &amp; Installations</h2>
                  <p className="text-slate-400 text-xs leading-relaxed max-w-sm">Book background-checked electricians, plumbers, carpenters, solar technicians, or EV charger installers instantly.</p>
                  <button onClick={() => setCurrentPage('services')}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black text-xs px-5 py-3 rounded-xl transition-all shadow-md">
                    Book Services <Wrench className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions Row under Hero */}
            <div className="flex items-center gap-2 flex-wrap text-xs bg-white rounded-2xl border border-slate-100 p-3.5 shadow-sm justify-between">
              <span className="font-black text-slate-400 uppercase tracking-widest text-[9px]">Quick Actions:</span>
              <div className="flex gap-2 flex-wrap">
                {[
                  { label: '🔥 Best Sellers', page: 'catalog' },
                  { label: '⚡ Book Electrician', page: 'services' },
                  { label: '🏠 Home Appliances', page: 'catalog' },
                  { label: '📦 Bulk Orders', page: 'bulk' },
                  { label: "🏷️ Today's Deals", page: 'catalog' },
                  { label: '⭐ Top Brands', page: 'catalog' },
                ].map(action => (
                  <button
                    key={action.label}
                    onClick={() => setCurrentPage(action.page)}
                    className="bg-slate-50 hover:bg-orange-50 hover:text-secondary-500 text-slate-700 font-bold px-3 py-2 rounded-xl transition-all border border-slate-150">
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ══════════════════════════════════════════════
            2. SHOP BY CATEGORY (Image/Visual Cards with Explore CTA)
        ══════════════════════════════════════════════ */}
        <div className="mt-8">
          <div className="flex items-end justify-between mb-5">
            <div>
              <span className="text-[10px] font-black text-primary-800 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">Explore Store</span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">Shop by Category</h2>
            </div>
            <button onClick={() => setCurrentPage('catalog')} className="text-xs font-black text-primary-800 hover:underline flex items-center gap-1">
              All 29 Categories <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {SIDEBAR_CATS.slice(0, 8).map(cat => {
              const Icon = CATEGORY_ICONS[cat.iconKey] || Shield;
              return (
                <button
                  key={cat.id}
                  onClick={() => goCategory(cat.id)}
                  className="bg-white rounded-2xl p-4 flex flex-col items-center gap-3 border border-slate-100 hover:border-secondary-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group text-center">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-350"
                    style={{ background: cat.bg }}>
                    <Icon className="w-6 h-6" style={{ color: cat.color }} />
                  </div>
                  <div>
                    <span className="text-xs font-black text-slate-800 block leading-tight">{cat.name}</span>
                    <span className="text-[9px] font-bold text-secondary-500 mt-1 block group-hover:underline">Explore →</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            3. BOOK SERVICES (Verifications, Stepper & Flow Map)
        ══════════════════════════════════════════════ */}
        <div className="mt-12 bg-white rounded-3xl border border-slate-200/60 p-6 md:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 border-b border-slate-100 pb-6">
            <div>
              <span className="text-[10px] font-black text-secondary-500 uppercase tracking-widest bg-orange-50 px-2.5 py-1 rounded-full">On-demand Services</span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">Book Professional Services</h2>
              <p className="text-xs text-slate-500 mt-1">Background-verified electricians, plumbers, carpenters, solar technicians and appliance pros.</p>
            </div>
            
            {/* Service Booking Flow stepper visualization */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { step: 0, label: '1. Select Service' },
                { step: 1, label: '2. Select Date' },
                { step: 2, label: '3. Partner Assigned' },
                { step: 3, label: '4. Completed & Rated' },
              ].map(s => (
                <div key={s.step} className="flex items-center gap-1">
                  <span className={`text-[10px] font-bold px-2.5 py-1.5 rounded-xl whitespace-nowrap transition-all
                    ${bookingStep >= s.step ? 'bg-secondary-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {s.label}
                  </span>
                  {s.step < 3 && <span className="text-slate-300">→</span>}
                </div>
              ))}
            </div>
          </div>

          {bookingStep === 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-4">
              {SERVICES_LIST.map(svc => {
                const Icon = CATEGORY_ICONS[svc.iconKey] || Wrench;
                return (
                  <div key={svc.id} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center text-center hover:shadow-lg transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-orange-100/60 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-secondary-500" />
                    </div>
                    <div className="text-xs font-black text-slate-800">{svc.name}</div>
                    <div className="flex items-center gap-1 text-[10px] text-amber-500 mt-1 font-bold">
                      <Star className="w-3 h-3 fill-current" /> {svc.rate}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1 line-clamp-2 min-h-[30px]">{svc.desc}</div>
                    <div className="text-xs font-bold text-slate-800 mt-2">Starts at <span className="text-secondary-500 font-black">{svc.price}</span></div>
                    <button
                      onClick={() => {
                        setBookingDetails(b => ({ ...b, serviceName: svc.name }));
                        setBookingStep(1);
                      }}
                      className="mt-3 w-full bg-secondary-500 hover:bg-secondary-650 text-white font-extrabold text-[10px] py-2 rounded-xl transition-all">
                      Book Now
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {bookingStep === 1 && (
            <form onSubmit={handleBooking} className="max-w-md mx-auto bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4 animate-in fade-in zoom-in-95">
              <h3 className="font-black text-slate-800 text-sm">Schedule {bookingDetails.serviceName} Appointment</h3>
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase block mb-1">Preferred Appointment Date</label>
                <input required type="date" value={bookingDetails.date} onChange={e => setBookingDetails(b => ({ ...b, date: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-secondary-500 bg-white" />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase block mb-1">Preferred Time Slot</label>
                <select required value={bookingDetails.time} onChange={e => setBookingDetails(b => ({ ...b, time: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-secondary-500 bg-white">
                  <option value="">Select time slot</option>
                  <option>Morning (9 AM - 12 PM)</option>
                  <option>Afternoon (12 PM - 3 PM)</option>
                  <option>Evening (3 PM - 6 PM)</option>
                </select>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setBookingStep(0)} className="w-1/2 bg-slate-200 hover:bg-slate-300 font-bold text-xs py-2.5 rounded-xl transition">Back</button>
                <button type="submit" className="w-1/2 bg-secondary-500 hover:bg-secondary-600 text-white font-bold text-xs py-2.5 rounded-xl transition">Submit Booking</button>
              </div>
            </form>
          )}

          {bookingStep === 2 && (
            <div className="text-center py-10 space-y-3">
              <div className="w-12 h-12 border-4 border-secondary-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="font-bold text-slate-800 text-sm">Assigning nearest service technician...</h3>
              <p className="text-xs text-slate-400">Verifying qualifications, rating metrics and current location</p>
            </div>
          )}

          {bookingStep === 3 && (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">✓</div>
              <h3 className="font-black text-slate-900 text-base">Booking Confirmed!</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">Partner assigned. He will arrive on <span className="font-bold">{bookingDetails.date}</span> during the <span className="font-bold">{bookingDetails.time}</span> slot.</p>
              <button onClick={() => setBookingStep(0)} className="bg-secondary-500 hover:bg-secondary-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition">Done</button>
            </div>
          )}
        </div>

        {/* ══════════════════════════════════════════════
            4. POPULAR CATEGORIES / SHOP BY INDUSTRY
        ══════════════════════════════════════════════ */}
        <div className="mt-12">
          <div className="flex items-end justify-between mb-5">
            <div>
              <span className="text-[10px] font-black text-primary-800 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">Shop by Industry</span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">DTC Industrial Sectors</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {INDUSTRIES.map(ind => (
              <div key={ind.name} onClick={() => setCurrentPage('catalog')}
                className={`bg-gradient-to-br ${ind.bg} border border-slate-100 rounded-2xl p-5 cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all group`}>
                <div className="text-3xl mb-2.5 group-hover:scale-110 transition-transform">{ind.icon}</div>
                <h3 className="font-black text-slate-900 text-sm">{ind.name}</h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-1">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Product categories large visual cards */}
        <div className="mt-8">
          <h3 className="text-base font-extrabold text-slate-900 mb-4">Popular Product Departments</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LARGE_PRODUCT_CATS.map(dept => {
              const Icon = CATEGORY_ICONS[dept.iconKey] || Shield;
              return (
                <div key={dept.name} onClick={() => { setSelectedCategory(dept.catId); setCurrentPage('catalog'); }}
                  className={`bg-gradient-to-br ${dept.bg} text-white rounded-2xl p-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden group`}>
                  <div className="absolute right-[-10px] bottom-[-10px] text-8xl opacity-15 select-none font-bold">{dept.emoji}</div>
                  <Icon className="w-8 h-8 text-white/95 mb-4" />
                  <h4 className="font-black text-base">{dept.name}</h4>
                  <p className="text-white/80 text-xs mt-1.5 leading-relaxed">{dept.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            5. FEATURED PRODUCTS (with Compare Shelf & RFQ panel)
        ══════════════════════════════════════════════ */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Left 3 columns: Product Grid */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div>
                <span className="text-[10px] font-black text-primary-800 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">Top Picks</span>
                <h3 className="font-black text-slate-900 text-lg mt-1">Featured Products</h3>
              </div>
              <div className="flex gap-2">
                {TABS.map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all
                      ${activeTab === tab ? 'bg-primary-800 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {products.slice(0, 6).map(prod => {
                const img = prod.images?.split(',')[0];
                const isComparing = compareList.find(p => p.id === prod.id);
                return (
                  <div key={prod.id} className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden flex flex-col group hover:shadow-lg transition-all duration-300">
                    <div className="relative h-32 bg-white overflow-hidden cursor-pointer"
                      onClick={() => { setSelectedProductId(prod.id); setCurrentPage('details'); }}>
                      <img src={img || '/images/placeholder.jpg'} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      
                      {/* Compare toggle button */}
                      <button onClick={(e) => toggleCompare(prod, e)}
                        className={`absolute top-2 right-2 p-1.5 rounded-lg border transition-all
                          ${isComparing
                            ? 'bg-secondary-500 text-white border-secondary-500'
                            : 'bg-white/80 backdrop-blur-sm text-slate-600 border-slate-200 hover:bg-white'}`}>
                        <BarChart2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-3 flex-1 flex flex-col">
                      <div className="text-[9px] text-slate-400 font-bold uppercase">{prod.brand}</div>
                      <h4 onClick={() => { setSelectedProductId(prod.id); setCurrentPage('details'); }}
                        className="text-xs font-extrabold text-slate-800 mt-1 line-clamp-2 hover:text-primary-800 cursor-pointer flex-1">
                        {prod.name}
                      </h4>
                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-200/50">
                        <span className="text-sm font-black text-slate-900">₹{prod.price?.toLocaleString('en-IN')}</span>
                        <button onClick={(e) => addCart(prod, e)}
                          className="bg-secondary-500 hover:bg-secondary-600 text-white p-2 rounded-xl transition-all">
                          <ShoppingCart className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 1 column: Request a Quote (RFQ) Form */}
          <div className="lg:col-span-1 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white flex flex-col justify-between relative overflow-hidden shadow-xl">
            <div className="absolute right-[-20px] bottom-[-20px] text-9xl opacity-5 select-none font-bold">RFQ</div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-secondary-500 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full">B2B Sourcing</span>
              <h3 className="text-lg font-black mt-3">Request a Quote (RFQ)</h3>
              <p className="text-[11px] text-slate-400 mt-1">Get customized bulk pricing quotes directly from verified DTC distributors.</p>
              
              {rfqSubmitted ? (
                <div className="mt-6 bg-slate-800/80 border border-slate-700 p-4 rounded-xl text-center animate-pulse">
                  <span className="text-2xl block mb-2">🎉</span>
                  <div className="text-xs font-bold text-emerald-400">RFQ Submitted Successfully!</div>
                  <div className="text-[10px] text-slate-400 mt-1">DTC partners will quote within 2 hours.</div>
                </div>
              ) : (
                <form onSubmit={handleRfq} className="mt-4 space-y-2.5">
                  <input required value={rfqForm.name} onChange={e => setRfqForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your Name" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-secondary-500 transition" />
                  <input required value={rfqForm.phone} onChange={e => setRfqForm(f => ({ ...f, phone: e.target.value }))}
                    placeholder="Phone Number" type="tel" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-secondary-500 transition" />
                  <input required value={rfqForm.material} onChange={e => setRfqForm(f => ({ ...f, material: e.target.value }))}
                    placeholder="Material needed (e.g. Cement)" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-secondary-500 transition" />
                  <input required value={rfqForm.qty} onChange={e => setRfqForm(f => ({ ...f, qty: e.target.value }))}
                    placeholder="Quantity" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-secondary-500 transition" />
                  <button type="submit" className="w-full bg-secondary-500 hover:bg-secondary-600 text-slate-900 font-black text-xs py-3 rounded-xl transition shadow-lg">
                    Submit Request
                  </button>
                </form>
              )}
            </div>
            <div className="mt-4 border-t border-slate-700 pt-3 text-[10px] text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Authorized Buyer Shield Applied
            </div>
          </div>
        </div>

        {/* Floating Compare Shelf */}
        {compareList.length > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl p-4 flex items-center gap-6 max-w-xl animate-in fade-in slide-in-from-bottom-5">
            <div className="flex items-center gap-3">
              {compareList.map(prod => (
                <div key={prod.id} className="relative bg-slate-800 p-1.5 rounded-xl border border-slate-700 flex items-center gap-2">
                  <img src={prod.images?.split(',')[0]} alt="" className="w-8 h-8 object-cover rounded-lg" />
                  <span className="text-[10px] font-bold max-w-[80px] truncate">{prod.name}</span>
                  <button onClick={(e) => toggleCompare(prod, e)} className="text-rose-400 hover:text-rose-300 text-xs">✕</button>
                </div>
              ))}
            </div>
            <button onClick={() => setShowCompareModal(true)}
              className="bg-secondary-500 hover:bg-secondary-600 text-white font-extrabold text-xs px-4 py-2 rounded-xl transition-all">
              Compare ({compareList.length})
            </button>
          </div>
        )}

        {/* Compare Modal */}
        {showCompareModal && (
          <div className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-3xl w-full p-6 relative shadow-2xl border border-slate-100 animate-in zoom-in-95">
              <button onClick={() => setShowCompareModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-xl font-bold">✕</button>
              <h3 className="font-black text-slate-900 text-lg mb-6 flex items-center gap-2">
                <BarChart2 className="w-5.5 h-5.5 text-primary-800" /> Product Comparison
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {compareList.map(prod => (
                  <div key={prod.id} className="border border-slate-100 rounded-2xl p-4 bg-slate-50 space-y-3">
                    <img src={prod.images?.split(',')[0]} alt="" className="w-full h-32 object-cover rounded-xl bg-white" />
                    <div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase">{prod.brand}</div>
                      <h4 className="font-bold text-xs text-slate-800 line-clamp-2">{prod.name}</h4>
                    </div>
                    <div className="text-sm font-black text-slate-950">₹{prod.price?.toLocaleString('en-IN')}</div>
                    <div className="space-y-1.5 border-t border-slate-200/60 pt-2 text-[10px] text-slate-600">
                      <div><strong>Vendor:</strong> {prod.vendor}</div>
                      <div><strong>Unit:</strong> {prod.unit}</div>
                      <div><strong>Stock Status:</strong> {prod.stock > 0 ? 'In Stock' : 'Out of Stock'}</div>
                    </div>
                    <button onClick={(e) => addCart(prod, e)} className="w-full bg-secondary-500 hover:bg-secondary-650 text-white font-bold py-2 rounded-xl text-xs transition">
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════
            6. TOP BRANDS LOGO CAROUSEL
        ══════════════════════════════════════════════ */}
        <div className="mt-12 overflow-hidden bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] font-black text-primary-800 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">Top Brands</span>
            <div className="h-px flex-1 bg-slate-100" />
          </div>
          <div className="flex gap-4 px-1 overflow-x-auto pb-1 scrollbar-hide">
            {BRANDS_LIST.map(b => (
              <div key={b.name}
                className="shrink-0 bg-slate-50 border border-slate-150 rounded-2xl px-5 py-4 flex flex-col items-center gap-1.5 hover:border-secondary-500 hover:shadow-md transition-all cursor-pointer min-w-[120px] text-center">
                <span className="font-black text-sm text-slate-900">{b.name}</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{b.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            7. DEALS (Offers Section with clean Badges)
        ══════════════════════════════════════════════ */}
        <div className="mt-12">
          <div className="flex items-end justify-between mb-5">
            <div>
              <span className="text-[10px] font-black text-secondary-500 uppercase tracking-widest bg-orange-50 px-2.5 py-1 rounded-full flex items-center gap-1 w-max">
                <Flame className="w-3.5 h-3.5 text-secondary-500" /> Exclusive Deals
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">DTC Marketplace Offers</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OFFERS.map(o => (
              <div key={o.title}
                className={`bg-gradient-to-br ${o.color} text-white rounded-2xl p-5 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all`}>
                <div className="absolute right-[-10px] bottom-[-10px] text-7xl opacity-15 select-none font-bold">%</div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded">{o.badge}</span>
                <h4 className="font-black text-xl mt-3">{o.title}</h4>
                <p className="text-white/80 text-xs mt-1 leading-relaxed font-semibold">{o.desc}</p>
                <button onClick={() => setCurrentPage('catalog')} className="mt-4 text-xs font-bold text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-all w-fit">
                  Claim Deal
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            8. WHY CHOOSE DTC (Trust Grid)
        ══════════════════════════════════════════════ */}
        <div className="mt-12 bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm">
          <div className="text-center mb-8">
            <span className="text-[10px] font-black text-primary-800 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">Our Core Values</span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">Why Choose Drisha Trading Company</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {[
              { icon: '🚚', title: 'Fast Delivery', desc: 'Hyderabad-wide fast shipping options' },
              { icon: '✔', title: 'Verified Sellers', desc: '100% genuine hardware distributors' },
              { icon: '🛠', title: 'Verified Pros', desc: 'Background checked technicians' },
              { icon: '💰', title: 'Best Prices', desc: 'Unbeatable direct-to-builder pricing' },
              { icon: '📞', title: '24×7 Support', desc: 'Always available customer assistance' },
              { icon: '🏆', title: 'Quality Products', desc: 'Top brands with warranty certificates' },
            ].map(i => (
              <div key={i.title} className="text-center p-3 hover:bg-slate-50 rounded-2xl transition">
                <div className="text-3xl mb-3">{i.icon}</div>
                <h4 className="font-black text-slate-800 text-xs">{i.title}</h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{i.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            9. HOW IT WORKS
        ══════════════════════════════════════════════ */}
        <div className="mt-12 bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm">
          <div className="text-center mb-8">
            <span className="text-[10px] font-black text-primary-800 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full font-sans">Workflow Map</span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">Simple 5-Step Sourcing Workflow</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 relative">
            {[
              { step: '01', title: 'Search', desc: 'Look for products or select the service technician needed' },
              { step: '02', title: 'Compare', desc: 'Check specifications, pricing tiers, and vendor ratings' },
              { step: '03', title: 'Order', desc: 'Proceed with secured payment options or submit quote' },
              { step: '04', title: 'Delivered', desc: 'Direct shipping dispatch from local Secunderabad depot' },
              { step: '05', title: 'Installation', desc: 'DTC technician arrives to install or configure setup' },
            ].map((s, idx) => (
              <div key={s.step} className="text-center relative">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-primary-800 flex items-center justify-center font-black mx-auto mb-3 shadow-sm">
                  {s.step}
                </div>
                <h4 className="font-black text-slate-900 text-xs">{s.title}</h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed max-w-[180px] mx-auto">{s.desc}</p>
                {idx < 4 && (
                  <div className="hidden sm:block absolute top-5 right-[-15px] w-6 h-0.5 bg-slate-100" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            10. ONBOARDING & DASHBOARDS MOCKUP
        ══════════════════════════════════════════════ */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-primary-800 to-primary-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-lg">
            <h3 className="text-lg font-black">Register as DTC Seller</h3>
            <p className="text-blue-100 text-xs mt-2 max-w-sm">Reach builders, architects &amp; home buyers across Hyderabad. 0% Commission for 3 months.</p>
            <button onClick={() => setCurrentPage('seller')} className="mt-5 bg-secondary-500 hover:bg-secondary-650 text-white font-black text-xs px-5 py-2.5 rounded-xl transition">Become a Seller</button>
          </div>
          <div className="bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-lg">
            <h3 className="text-lg font-black">Become Service Partner</h3>
            <p className="text-orange-100 text-xs mt-2 max-w-sm">Receive instant booking requests and make consistent earnings with daily payouts.</p>
            <button onClick={() => setCurrentPage('partner')} className="mt-5 bg-white text-secondary-500 hover:bg-orange-50 font-black text-xs px-5 py-2.5 rounded-xl transition">Become a Partner</button>
          </div>
        </div>

        {/* Interactive Dashboard Previews */}
        <div className="mt-6 bg-white rounded-3xl border border-slate-200/60 p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-slate-100 pb-5">
            <div>
              <span className="text-[10px] font-black text-primary-800 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">Interactive Portal Demo</span>
              <h3 className="font-black text-slate-900 text-base mt-2">DTC Marketplace Portal View</h3>
              <p className="text-xs text-slate-400">Select a dashboard model below to view operational features.</p>
            </div>
            <div className="flex gap-2">
              {['Customer', 'Seller', 'Partner'].map(role => (
                <button
                  key={role}
                  onClick={() => setDashboardRole(role.toLowerCase())}
                  className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all
                    ${dashboardRole === role.toLowerCase()
                      ? 'bg-primary-800 text-white shadow-md'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200/60'}`}>
                  {role} Portal
                </button>
              ))}
            </div>
          </div>

          {dashboardRole ? (
            <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl animate-in fade-in zoom-in-95 duration-200 relative">
              <button onClick={() => setDashboardRole(null)} className="absolute top-4 right-4 text-xs font-bold text-slate-400 hover:text-slate-600">✕ Close Demo</button>
              
              {dashboardRole === 'customer' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-primary-800" />
                    <h4 className="font-extrabold text-slate-800 text-sm">Customer Dashboard (Simulated)</h4>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Active Orders</div>
                      <div className="text-base font-black text-slate-900 mt-1">1 Order</div>
                      <div className="text-[9px] text-primary-800 font-bold mt-1">Status: Dispatched</div>
                    </div>
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Service Bookings</div>
                      <div className="text-base font-black text-slate-900 mt-1">0 Active</div>
                      <div className="text-[9px] text-slate-400 mt-1">View booking history</div>
                    </div>
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Refund Requests</div>
                      <div className="text-base font-black text-slate-900 mt-1">0 Requests</div>
                      <div className="text-[9px] text-slate-400 mt-1">All clear</div>
                    </div>
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">DTC Coins</div>
                      <div className="text-base font-black text-emerald-600 mt-1">450 Coins</div>
                      <div className="text-[9px] text-slate-400 mt-1">Worth ₹450 off next order</div>
                    </div>
                  </div>
                </div>
              )}

              {dashboardRole === 'seller' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-primary-800" />
                    <h4 className="font-extrabold text-slate-800 text-sm">Seller Portal Dashboard (Simulated)</h4>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Total Sales (M-T-D)</div>
                      <div className="text-base font-black text-slate-900 mt-1">₹4,25,000</div>
                      <div className="text-[9px] text-emerald-600 font-bold mt-1">↑ 12% vs last month</div>
                    </div>
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Pending Shipments</div>
                      <div className="text-base font-black text-amber-600 mt-1">4 Shipments</div>
                      <button className="text-[9px] text-primary-800 font-bold mt-1 hover:underline">Dispatch now</button>
                    </div>
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Product Catalog</div>
                      <div className="text-base font-black text-slate-900 mt-1">24 Active</div>
                      <button className="text-[9px] text-primary-800 font-bold mt-1 hover:underline">+ Add New Product</button>
                    </div>
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Vendor Rating</div>
                      <div className="text-base font-black text-amber-500 mt-1">4.8★ / 5</div>
                      <div className="text-[9px] text-slate-400 mt-1">Based on 120 reviews</div>
                    </div>
                  </div>
                </div>
              )}

              {dashboardRole === 'partner' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-primary-800" />
                    <h4 className="font-extrabold text-slate-800 text-sm">Service Partner Dashboard (Simulated)</h4>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Job Requests</div>
                      <div className="text-base font-black text-rose-600 mt-1">1 New Request</div>
                      <button onClick={() => alert('Job accepted! Contacting customer.')} className="text-[9px] text-primary-800 font-bold mt-1 hover:underline">Accept Job Request</button>
                    </div>
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Today's Earnings</div>
                      <div className="text-base font-black text-slate-900 mt-1">₹1,850</div>
                      <div className="text-[9px] text-emerald-600 font-bold mt-1">Daily settlement completed</div>
                    </div>
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Completed Jobs</div>
                      <div className="text-base font-black text-slate-900 mt-1">48 Jobs</div>
                      <div className="text-[9px] text-slate-400 mt-1">Verified partner standard</div>
                    </div>
                    <div className="bg-white border p-3.5 rounded-xl">
                      <div className="text-slate-400 font-bold">Partner Stars</div>
                      <div className="text-base font-black text-amber-500 mt-1">4.9★</div>
                      <div className="text-[9px] text-slate-400 mt-1">Top rated in Secunderabad</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 text-xs text-slate-400 font-semibold border-2 border-dashed border-slate-100 rounded-2xl">
              Click one of the buttons above to view simulated seller, customer or technician views.
            </div>
          )}
        </div>

        {/* ══════════════════════════════════════════════
            11. CUSTOMER REVIEWS
        ══════════════════════════════════════════════ */}
        <div className="mt-12 bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm">
          <div className="text-center mb-8">
            <span className="text-[10px] font-black text-primary-800 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full">Testimonials</span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'K. Rahul', loc: 'Jubilee Hills, Hyd', review: 'Bought all cement and electrical fittings from DTC for my villa construction. Direct-to-builder pricing saved me over 15% compared to local showrooms.', rating: 5 },
              { name: 'P. Sneha', loc: 'Kondapur, Hyd', review: 'Booked an electrician for modular switchboard installation. The partner was assigned within 10 minutes and completed the work cleanly. Highly recommended!', rating: 5 },
              { name: 'Vijay Kumar', loc: 'Secunderabad, Hyd', review: 'Excellent experience with solar rooftop installation. Complete net-metering sync was coordinated smoothly by DTC team. Clear tax invoicing.', rating: 5 },
            ].map((r, i) => (
              <div key={i} className="bg-slate-50 border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-0.5 text-amber-400 mb-3">
                  {[...Array(r.rating)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold italic">"{r.review}"</p>
                <div className="mt-4 pt-3 border-t border-slate-200/50 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-primary-800 flex items-center justify-center text-xs font-black shrink-0">{r.name[0]}</div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">{r.name}</div>
                    <div className="text-[9px] text-slate-400 font-semibold">{r.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            12. STATS PANEL
        ══════════════════════════════════════════════ */}
        <div className="mt-12 bg-primary-800 text-white rounded-3xl p-6 md:p-8 shadow-xl grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {[
            { count: '1000+', label: 'Products' },
            { count: '250+', label: 'Verified Sellers' },
            { count: '100+', label: 'Service Partners' },
            { count: '20+', label: 'Brands' },
            { count: '500+', label: 'Happy Customers' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-black text-secondary-500">{s.count}</div>
              <div className="text-xs font-bold text-blue-200 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* ══════════════════════════════════════════════
            13. AI RECOMMENDED PRODUCTS SHELF
        ══════════════════════════════════════════════ */}
        {products.length > 0 && (
          <div className="mt-12 bg-white rounded-3xl border border-slate-250 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              <Sparkles className="w-5 h-5 text-primary-800 animate-pulse" />
              <div>
                <h3 className="font-black text-slate-900 text-sm">AI Product Recommendation Shelf</h3>
                <p className="text-[10px] text-slate-400 font-semibold">Simulated real-time AI product matching based on trending items</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {products.slice(2, 6).map(prod => (
                <div key={prod.id} onClick={() => { setSelectedProductId(prod.id); setCurrentPage('details'); }}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-3 cursor-pointer hover:shadow-md transition group text-center">
                  <img src={prod.images?.split(',')[0]} alt="" className="w-24 h-24 object-cover rounded-xl mx-auto mb-2 bg-white" />
                  <span className="text-[8px] font-black text-primary-800 bg-blue-50 px-2 py-0.5 rounded-full">98% Match Score</span>
                  <div className="text-[10px] font-extrabold text-slate-800 line-clamp-1 mt-1.5 group-hover:text-primary-800">{prod.name}</div>
                  <div className="text-xs font-black text-slate-950 mt-1">₹{prod.price?.toLocaleString('en-IN')}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
