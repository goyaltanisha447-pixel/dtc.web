import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';
import { 
  Filter, Star, ShoppingCart, RefreshCw, Eye, Search, AlertCircle, ChevronDown, X 
} from 'lucide-react';

// ── CUSTOM INTERSECTION OBSERVER HOOK FOR LAZY ANIMATIONS ──
function useIntersectionObserver({ threshold = 0.05, rootMargin = '0px', triggerOnce = true } = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [element, setElement] = useState(null);

  useEffect(() => {
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting && triggerOnce) {
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => {
      if (!triggerOnce && element) {
        observer.unobserve(element);
      }
    };
  }, [element, threshold, rootMargin, triggerOnce]);

  return [setElement, isIntersecting];
}

// ── PRODUCT CARD COMPONENT WITH HOVER AND SCROLL ENTRY ANIMATIONS ──
function ProductCard({ prod, handleAddToCartClick, setSelectedProductId, setCurrentPage, setActiveDivision }) {
  const [setRef, isVisible] = useIntersectionObserver();
  const images = prod.images ? prod.images.split(',') : [];

  return (
    <div
      ref={setRef}
      className={`bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-slate-200 hover:-translate-y-1.5 transition-all duration-350 flex flex-col justify-between group transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-10 scale-95'
      }`}
    >
      {/* Image Section */}
      <div 
        onClick={() => { setSelectedProductId(prod.id); setCurrentPage('details'); }}
        className="relative h-44 bg-slate-50 overflow-hidden cursor-pointer"
      >
        <img
          src={images[0] || 'https://via.placeholder.com/200'}
          alt={prod.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-350"
        />
        {prod.vendor === 'CVR_ENERSOL' ? (
          <span className="absolute top-2.5 left-2.5 bg-secondary-500 text-white px-2 py-0.5 rounded text-[9px] uppercase font-black tracking-wide shadow-sm">
            CVR Service
          </span>
        ) : (
          <span className="absolute top-2.5 left-2.5 bg-[#1e40af] text-white px-2 py-0.5 rounded text-[9px] uppercase font-black tracking-wide shadow-sm">
            DTC Product
          </span>
        )}
        
        {prod.stock < 5 && prod.vendor === 'DTC' && prod.stock > 0 && (
          <span className="absolute top-2.5 right-2.5 bg-red-500 text-white px-2 py-0.5 rounded text-[9px] uppercase font-black tracking-wide shadow-md">
            Only {prod.stock} Left
          </span>
        )}
        {prod.stock <= 0 && prod.vendor === 'DTC' && (
          <span className="absolute top-2.5 right-2.5 bg-slate-500 text-white px-2 py-0.5 rounded text-[9px] uppercase font-black tracking-wide shadow-md">
            Out Of Stock
          </span>
        )}
        {prod.discountPrice && prod.discountPrice < prod.price && prod.stock > 0 && (
          <span className="absolute top-2.5 right-2.5 bg-emerald-500 text-white px-2 py-0.5 rounded text-[9px] uppercase font-black tracking-wide shadow-sm">
            {Math.round(((prod.price - prod.discountPrice) / prod.price) * 100)}% OFF
          </span>
        )}
      </div>

      {/* Details Section */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between font-mono">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{prod.brand}</span>
            {prod.vendor === 'DTC' && (
              <span className="text-[10px] text-slate-400 font-semibold">Stock: {prod.stock} {prod.unit}</span>
            )}
          </div>
          <h3
            onClick={() => { setSelectedProductId(prod.id); setCurrentPage('details'); }}
            className="font-bold text-slate-800 text-sm hover:text-primary-800 transition cursor-pointer mt-1 line-clamp-2"
          >
            {prod.name}
          </h3>
          <div className="flex items-center gap-1 mt-2 text-amber-500 text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>4.8</span>
            <span className="text-slate-400 font-medium">({prod.reviews?.length || 2} reviews)</span>
          </div>
        </div>

        {/* Dynamic Pricing and checkout controls */}
        <div className="mt-4 flex items-center justify-between pt-3.5 border-t border-slate-50">
          <div>
            {prod.discountPrice && prod.discountPrice < prod.price ? (
              <>
                <span className="text-sm font-black text-slate-900">₹{prod.discountPrice.toLocaleString('en-IN')}</span>
                <span className="text-[10px] text-slate-400 line-through ml-1.5">₹{prod.price.toLocaleString('en-IN')}</span>
              </>
            ) : (
              <span className="text-sm font-black text-slate-900">₹{prod.price.toLocaleString('en-IN')}</span>
            )}
            {prod.vendor === 'CVR_ENERSOL' && (
              <span className="text-[10px] text-slate-400 font-semibold ml-1">/ quote</span>
            )}
          </div>
          
          <div className="flex items-center gap-1.5">
            {/* Details Eye icon */}
            <button
              onClick={() => {
                setSelectedProductId(prod.id);
                setCurrentPage('details');
              }}
              className="p-2 text-slate-400 hover:text-primary-800 hover:bg-slate-50 border border-slate-100 rounded-lg transition cursor-pointer"
              title="View product details"
            >
              <Eye className="w-4 h-4" />
            </button>

            {/* Action Button: Add to cart directly OR quote */}
            {prod.vendor === 'DTC' ? (
              <button
                disabled={prod.stock <= 0}
                onClick={() => handleAddToCartClick(prod)}
                className={`font-bold text-xs px-3 py-2 rounded-lg shadow-sm transition-all flex items-center gap-1.5 border cursor-pointer ${
                  prod.stock > 0
                    ? 'bg-orange-500 hover:bg-orange-600 border-orange-400 text-white'
                    : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setActiveDivision('cvr');
                  setCurrentPage('quote');
                }}
                className="font-bold text-xs px-3 py-2 rounded-lg shadow-sm border bg-[#1e40af] border-blue-700 text-white hover:bg-blue-800 cursor-pointer"
              >
                Request Quote
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MAIN CATALOG COMPONENT ──
export default function Catalog({ setCurrentPage, setSelectedProductId }) {
  const { 
    activeDivision, 
    setActiveDivision,
    selectedCategory,
    setSelectedCategory,
    selectedSubcategory,
    setSelectedSubcategory,
    addToCart
  } = useStore();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState([]);
  const [expandedCategories, setExpandedCategories] = useState({});
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 250000 });
  const [priceMaxLimit, setPriceMaxLimit] = useState(250000);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name_asc');
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState('');
  const [activeSection, setActiveSection] = useState('');

  // Fetch categories
  useEffect(() => {
    fetch('http://localhost:5000/api/categories')
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        
        // Stale filter validation: Ensure stored IDs exist
        if (selectedCategory) {
          const catExists = data.some(cat => cat.id === selectedCategory);
          if (!catExists) setSelectedCategory('');
        }
        if (selectedSubcategory) {
          const subExists = data.some(cat => cat.subcategories.some(sub => sub.id === selectedSubcategory));
          if (!subExists) {
            setSelectedSubcategory('');
          } else {
            setSelectedSubcategories([selectedSubcategory]);
          }
        }
      })
      .catch(err => console.error("Error fetching categories catalog:", err));
  }, []);

  // Sync external category/subcategory actions (Zustand hooks)
  useEffect(() => {
    if (selectedCategory) {
      setExpandedCategories(prev => ({ ...prev, [selectedCategory]: true }));
    }
    if (selectedSubcategory) {
      setSelectedSubcategories([selectedSubcategory]);
    }
  }, [selectedCategory, selectedSubcategory]);

  // Load products based on query filters (excluding category/subcategory for client-side count calculations & instant filtering)
  useEffect(() => {
    setIsLoading(true);
    let query = `http://localhost:5000/api/products?`;
    
    if (selectedBrand) {
      query += `&brand=${encodeURIComponent(selectedBrand)}`;
    }
    if (searchTerm) {
      query += `&search=${encodeURIComponent(searchTerm)}`;
    }
    if (priceRange.min > 0) {
      query += `&priceMin=${priceRange.min}`;
    }
    if (priceRange.max < priceMaxLimit) {
      query += `&priceMax=${priceRange.max}`;
    }
    if (sortBy === 'price_asc') {
      query += `&sort=price_asc`;
    } else if (sortBy === 'price_desc') {
      query += `&sort=price_desc`;
    }

    fetch(query)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Error loading products catalog:", err);
        setIsLoading(false);
      });
  }, [selectedBrand, searchTerm, priceRange, sortBy]);

  // Listen to search terms from Header
  useEffect(() => {
    const handleSearchEvent = (e) => {
      setSearchTerm(e.detail);
    };
    window.addEventListener('catalog-search', handleSearchEvent);
    return () => window.removeEventListener('catalog-search', handleSearchEvent);
  }, []);

  // Scroll Tracker for Category sticky navigation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id.replace('cat-section-', ''));
          }
        });
      },
      {
        rootMargin: '-180px 0px -50% 0px',
        threshold: 0.05
      }
    );

    const sections = document.querySelectorAll('.category-section-block');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [products, selectedCategory, selectedSubcategories]);

  // Client-side instant filter application
  const filteredProducts = products.filter(prod => {
    // 1. Category Filter
    if (selectedCategory && prod.subcategory?.categoryId !== selectedCategory) {
      return false;
    }
    // 2. Subcategory Multi-select check
    if (selectedSubcategories.length > 0 && !selectedSubcategories.includes(prod.subcategoryId)) {
      return false;
    }
    // 3. Stock toggle
    if (showInStockOnly && prod.stock <= 0) {
      return false;
    }
    return true;
  });

  // Group filtered products by Category
  const groupedProducts = {};
  categories.forEach(cat => {
    const catProds = filteredProducts.filter(p => p.subcategory?.categoryId === cat.id);
    if (catProds.length > 0) {
      groupedProducts[cat.id] = catProds;
    }
  });

  // Calculate live category and subcategory counts dynamically
  const getProductCounts = () => {
    const counts = {
      categories: {},
      subcategories: {}
    };
    products.forEach(prod => {
      const catId = prod.subcategory?.categoryId;
      const subId = prod.subcategoryId;
      if (catId) {
        counts.categories[catId] = (counts.categories[catId] || 0) + 1;
      }
      if (subId) {
        counts.subcategories[subId] = (counts.subcategories[subId] || 0) + 1;
      }
    });
    return counts;
  };
  const counts = getProductCounts();

  const resetFilters = () => {
    setSelectedCategory('');
    setSelectedSubcategory('');
    setSelectedSubcategories([]);
    setSelectedBrand('');
    setPriceRange({ min: 0, max: priceMaxLimit });
    setSearchTerm('');
    setSortBy('name_asc');
    setShowInStockOnly(false);
  };

  const handleAddToCartClick = (prod) => {
    addToCart(prod, 1);
    setToastMessage(`Added "${prod.name}" to cart checklist!`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleSubcategoryToggle = (subId) => {
    setSelectedSubcategories(prev => {
      if (prev.includes(subId)) {
        return prev.filter(id => id !== subId);
      } else {
        return [...prev, subId];
      }
    });
    // Clear Zustand single subcategory to prevent conflicting states
    setSelectedSubcategory('');
  };

  // Smooth scroll trigger
  const scrollToCategorySection = (catId) => {
    // If selectedCategory filter is active but it's not the target one, clear it to reveal all sections
    if (selectedCategory && selectedCategory !== catId) {
      setSelectedCategory('');
      setTimeout(() => {
        const el = document.getElementById(`cat-section-${catId}`);
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 180;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const el = document.getElementById(`cat-section-${catId}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 180;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  const allBrands = Array.from(new Set(products.map(p => p.brand))).filter(Boolean);

  // Define Chips list for active filters
  const activeChips = [];
  if (selectedCategory) {
    const catName = categories.find(c => c.id === selectedCategory)?.name || selectedCategory;
    activeChips.push({
      label: `Category: ${catName}`,
      clear: () => setSelectedCategory('')
    });
  }
  selectedSubcategories.forEach(subId => {
    let subName = subId;
    for (const cat of categories) {
      const found = cat.subcategories.find(s => s.id === subId);
      if (found) {
        subName = found.name;
        break;
      }
    }
    activeChips.push({
      label: subName,
      clear: () => setSelectedSubcategories(prev => prev.filter(id => id !== subId))
    });
  });
  if (selectedBrand) {
    activeChips.push({
      label: `Brand: ${selectedBrand}`,
      clear: () => setSelectedBrand('')
    });
  }
  if (priceRange.max < priceMaxLimit) {
    activeChips.push({
      label: `Max Price: ₹${priceRange.max.toLocaleString('en-IN')}`,
      clear: () => setPriceRange({ ...priceRange, max: priceMaxLimit })
    });
  }
  if (showInStockOnly) {
    activeChips.push({
      label: 'In Stock Only',
      clear: () => setShowInStockOnly(false)
    });
  }
  if (searchTerm) {
    activeChips.push({
      label: `Search: "${searchTerm}"`,
      clear: () => setSearchTerm('')
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 font-sans relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-slate-900 text-white text-xs font-bold px-4.5 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-slate-800 animate-bounce">
          <ShoppingCart className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Title Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-black text-slate-950">
          Drisha Trading Company Store
        </h1>
        <p className="text-xs text-slate-500 mt-1 font-semibold">
          Premium building materials, electrical switchgears, cables, tools, CCTV security systems, solar setups, home appliances and professional installation services.
        </p>
      </div>

      {/* ── STICKY HORIZONTAL CATEGORY NAVIGATION BAR ── */}
      <div className="sticky top-[117px] z-30 bg-white/95 backdrop-blur-md border border-slate-150 rounded-xl px-4 py-2 mb-6 flex items-center gap-3 overflow-x-auto shadow-sm">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest pr-2 border-r border-slate-100 shrink-0">Jump To:</span>
        <div className="flex items-center gap-2 overflow-x-auto relative flex-1 pr-2 scrollbar-none py-1">
          {categories.map(cat => {
            const hasProducts = products.some(p => p.subcategory?.categoryId === cat.id);
            if (!hasProducts) return null;
            const isActive = activeSection === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => scrollToCategorySection(cat.id)}
                className={`px-3 py-1 text-xs font-bold rounded-lg whitespace-nowrap transition-all duration-200 cursor-pointer relative ${
                  isActive 
                    ? 'text-[#1e40af] bg-blue-50/70' 
                    : 'text-slate-650 hover:text-[#1e40af] hover:bg-slate-50'
                }`}
              >
                {cat.name}
                {isActive && (
                  <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-[#1e40af] rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* 1. SIDEBAR FILTER CONSOLE */}
        <div className="w-full lg:w-66 shrink-0 flex flex-col gap-6 bg-white p-5 border border-slate-150 rounded-2xl shadow-sm self-start">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-orange-500" />
              Filters
            </span>
            <button 
              onClick={resetFilters}
              className="text-[11px] font-bold text-orange-500 hover:text-orange-600 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset All
            </button>
          </div>

          {/* Search box within filters */}
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Search Within Catalog</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Type keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-3 pr-8 py-1.5 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#1e40af] outline-none"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="absolute right-2.5 top-2 text-slate-450 hover:text-slate-700 text-xs font-bold cursor-pointer">
                  &times;
                </button>
              )}
            </div>
          </div>

          {/* Categories & Subcategories Collapsible Accordion List */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Category Tree</h4>
            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {isLoading ? (
                // Sidebar Tree Skeleton Loading
                <div className="space-y-3 animate-pulse">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="space-y-1">
                      <div className="h-6 bg-slate-100 rounded w-11/12"></div>
                      <div className="h-4 bg-slate-50 rounded w-3/4 ml-4"></div>
                    </div>
                  ))}
                </div>
              ) : (
                categories.map((cat) => {
                  const isExpanded = !!expandedCategories[cat.id];
                  const isSelected = selectedCategory === cat.id;
                  const catCount = counts.categories[cat.id] || 0;

                  return (
                    <div key={cat.id} className="border-b border-slate-50 pb-2 last:border-0">
                      <div className="flex items-center justify-between hover:bg-slate-50 rounded-lg p-1.5 transition">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCategory(isSelected ? '' : cat.id);
                            setExpandedCategories(prev => ({ ...prev, [cat.id]: !prev[cat.id] }));
                          }}
                          className={`flex-1 text-left text-xs font-extrabold flex items-center justify-between pr-2 cursor-pointer ${
                            isSelected ? 'text-[#1e40af]' : 'text-slate-800 hover:text-[#1e40af]'
                          }`}
                        >
                          <span className="truncate">{cat.name} ({catCount})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpandedCategories(prev => ({ ...prev, [cat.id]: !prev[cat.id] }))}
                          className="text-slate-400 hover:text-slate-650 p-1 cursor-pointer"
                        >
                          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-250 ${isExpanded ? 'rotate-180' : ''}`} />
                        </button>
                      </div>

                      {/* Accordion content */}
                      <div 
                        className={`pl-4 space-y-1.5 overflow-hidden transition-all duration-350 ${
                          isExpanded ? 'max-h-80 mt-2 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        {cat.subcategories.map((sub) => {
                          const subCount = counts.subcategories[sub.id] || 0;
                          const isChecked = selectedSubcategories.includes(sub.id);
                          return (
                            <label 
                              key={sub.id} 
                              className={`flex items-center gap-2 text-[11px] cursor-pointer py-0.5 transition ${
                                isChecked ? 'text-[#1e40af] font-bold' : 'text-slate-550 hover:text-slate-900'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => handleSubcategoryToggle(sub.id)}
                                className="rounded border-slate-300 text-orange-500 focus:ring-orange-400 w-3.5 h-3.5 cursor-pointer"
                              />
                              <span className="truncate">{sub.name} ({subCount})</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Brand Checklist */}
          {allBrands.length > 0 && (
            <div>
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Filter Brand</h4>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {allBrands.map((brand) => (
                  <label key={brand} className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer hover:text-slate-800">
                    <input
                      type="checkbox"
                      checked={selectedBrand === brand}
                      onChange={() => setSelectedBrand(selectedBrand === brand ? '' : brand)}
                      className="rounded border-slate-300 text-orange-555 focus:ring-orange-400 cursor-pointer"
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Pricing Slider */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Max Price Limit</h4>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max={priceMaxLimit}
                step="100"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-500 font-mono">
                <span>₹0</span>
                <span className="text-[#1e40af]">₹{priceRange.max.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* In Stock toggle */}
          <div className="border-t border-slate-100 pt-4">
            <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer font-semibold">
              <input
                type="checkbox"
                checked={showInStockOnly}
                onChange={(e) => setShowInStockOnly(e.target.checked)}
                className="rounded border-slate-350 text-orange-500 focus:ring-orange-400 w-4 h-4 cursor-pointer"
              />
              <span>In Stock Items Only</span>
            </label>
          </div>
        </div>

        {/* 2. PRODUCTS SHOWCASE AREA */}
        <div className="flex-1">
          
          {/* Active Tags and Sorting bar */}
          <div className="bg-white border border-slate-150 p-4 rounded-2xl shadow-sm mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-slate-500 font-semibold">
              Found <span className="text-slate-900 font-extrabold">{filteredProducts.length}</span> matching listings
            </div>
            
            <div className="flex items-center gap-3.5">
              <label className="text-xs font-bold text-slate-650 whitespace-nowrap">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-slate-200 rounded-lg px-2.5 py-1 text-xs outline-none bg-slate-50 focus:bg-white text-slate-700 cursor-pointer"
              >
                <option value="name_asc">Name (A to Z)</option>
                <option value="price_asc">Price (Low to High)</option>
                <option value="price_desc">Price (High to Low)</option>
              </select>
            </div>
          </div>

          {/* Render Active Filter Chips */}
          {activeChips.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center mb-6 bg-slate-50/50 p-3 border border-slate-100 rounded-xl">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-1">Active:</span>
              {activeChips.map((chip, idx) => (
                <div 
                  key={idx} 
                  className="bg-white border border-slate-200 rounded-full px-3 py-1 flex items-center gap-1.5 text-xs text-slate-700 shadow-sm transition-all duration-200 hover:border-red-300"
                >
                  <span className="font-semibold">{chip.label}</span>
                  <button 
                    onClick={chip.clear} 
                    className="text-slate-400 hover:text-red-500 rounded-full hover:bg-slate-100 p-0.5 cursor-pointer transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              <button 
                onClick={resetFilters}
                className="text-[10px] font-bold text-red-500 hover:underline ml-auto pl-2 cursor-pointer"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Catalog content */}
          {isLoading ? (
            // Premium Product Grid Loading Skeletons
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 space-y-4 shadow-sm animate-pulse">
                  <div className="w-full h-44 bg-slate-100 rounded-xl"></div>
                  <div className="h-4 bg-slate-100 w-1/3 rounded"></div>
                  <div className="h-5 bg-slate-100 w-11/12 rounded"></div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-5 bg-slate-100 w-1/3 rounded"></div>
                    <div className="h-8 bg-slate-100 w-1/3 rounded-lg"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white border border-slate-150 rounded-3xl p-16 text-center shadow-sm flex flex-col items-center max-w-lg mx-auto mt-6">
              <div className="bg-slate-50 p-4 rounded-full text-slate-400 mb-4">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="font-extrabold text-slate-800 text-lg">No Matching Items</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                We couldn't find matches for your selection. Try adjusting your filters, modifying search keywords, or clearing constraints.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 bg-[#1e40af] hover:bg-blue-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md cursor-pointer"
              >
                Clear Search Filters
              </button>
            </div>
          ) : (
            // Show products grouped section-by-section
            <div className="space-y-10">
              {Object.entries(groupedProducts).map(([catId, catProds]) => {
                const catName = categories.find(c => c.id === catId)?.name || catId;
                return (
                  <div 
                    id={`cat-section-${catId}`} 
                    key={catId} 
                    className="category-section-block mb-10 scroll-mt-20"
                  >
                    <div className="flex items-center gap-3 mb-5 border-b border-slate-155 pb-2">
                      <h2 className="text-base font-black text-slate-900 tracking-tight capitalize">{catName}</h2>
                      <span className="bg-slate-50 border border-slate-150 text-slate-500 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full">
                        {catProds.length} Listings
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {catProds.map((prod) => (
                        <ProductCard 
                          key={prod.id} 
                          prod={prod} 
                          handleAddToCartClick={handleAddToCartClick}
                          setSelectedProductId={setSelectedProductId}
                          setCurrentPage={setCurrentPage}
                          setActiveDivision={setActiveDivision}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
