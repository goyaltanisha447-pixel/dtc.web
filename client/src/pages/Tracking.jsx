import React, { useState, useEffect } from 'react';
import { Search, MapPin, Truck, Calendar, ShieldCheck, Box, ArrowLeft } from 'lucide-react';

export default function Tracking({ setCurrentPage }) {
  const [searchId, setSearchId] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle auto-filling tracking ID via custom events (e.g. from checkout or chatbot redirection)
  useEffect(() => {
    const handleFillEvent = (e) => {
      setSearchId(e.detail);
      fetchTrackingDetails(e.detail);
    };
    window.addEventListener('fill-tracking-id', handleFillEvent);
    return () => window.removeEventListener('fill-tracking-id', handleFillEvent);
  }, []);

  const fetchTrackingDetails = async (idToQuery) => {
    const queryId = idToQuery || searchId;
    if (!queryId.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setOrderData(null);

    try {
      // Query physical DTC order endpoint
      const response = await fetch(`http://localhost:5000/api/orders/${queryId.trim().toUpperCase()}`);
      if (response.ok) {
        const data = await response.json();
        setOrderData({ type: 'order', ...data });
      } else {
        // Try CVR Service request check
        setErrorMsg("Inquiry / Order ID not found. Please double-check your ID prefix (e.g. DTC-123456).");
      }
    } catch (err) {
      console.error("Tracking lookup error:", err);
      setErrorMsg("Failed to connect to tracking API.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchTrackingDetails();
  };

  // Status mapping to steps
  const getStepProgress = (status) => {
    const statusMap = {
      'PLACED': 1,
      'PACKED': 2,
      'SHIPPED': 3,
      'DELIVERED': 4
    };
    return statusMap[status] || 1;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 font-sans">
      {/* Back to Catalog button */}
      <button 
        type="button"
        onClick={() => setCurrentPage('back')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Previous Page
      </button>

      <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-10 shadow-premium">
        
        {/* Title */}
        <div className="mb-8 text-center">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-2.5 py-0.5 rounded">
            Live Order Tracking
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mt-2">Track Your Inquiry Status</h1>
          <p className="text-xs text-slate-500 mt-1">Enter your unique Inquiry reference ID to view real-time delivery timelines.</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="max-w-md mx-auto mb-10">
          <div className="relative flex gap-2">
            <input
              type="text"
              placeholder="e.g. DTC-840192"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="flex-1 pl-4 pr-10 py-2.5 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-primary-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg flex items-center gap-1.5 transition shrink-0 shadow-sm"
            >
              <Search className="w-4 h-4" />
              {loading ? 'Searching...' : 'Track'}
            </button>
          </div>
        </form>

        {/* Error / info alert */}
        {errorMsg && (
          <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-xl text-xs text-center font-medium max-w-md mx-auto mb-6">
            {errorMsg}
          </div>
        )}

        {/* Tracking Timeline Stepper */}
        {orderData && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Quick summary metadata */}
            <div className="bg-slate-50 border border-slate-150 p-4 rounded-2xl flex flex-col sm:flex-row justify-between gap-4 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Reference Order ID</span>
                <div className="text-sm font-extrabold text-slate-800 mt-0.5">{orderData.id}</div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Recipient Coordinates</span>
                <div className="text-sm font-bold text-slate-700 mt-0.5">{orderData.customerName} ({orderData.customerPhone})</div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">GSTIN compliance</span>
                <div className="text-sm font-semibold text-slate-700 mt-0.5">
                  {orderData.gstClaimed ? 'Input Claimed' : 'Individual bill'}
                </div>
              </div>
            </div>

            {/* Stepper Grid */}
            <div className="relative pt-6 max-w-2xl mx-auto">
              {/* Central connection line */}
              <div className="absolute top-[39px] left-10 right-10 h-0.5 bg-slate-200 z-0"></div>

              {/* Dynamic filled line */}
              <div 
                className="absolute top-[39px] left-10 h-0.5 bg-primary-600 z-0 transition-all duration-500"
                style={{ 
                  width: `${((getStepProgress(orderData.orderStatus) - 1) / 3) * 100}%` 
                }}
              ></div>

              <div className="relative z-10 flex justify-between">
                {[
                  { label: "Placed", code: "PLACED", desc: "Sales queue logged" },
                  { label: "Packed", code: "PACKED", desc: "Secured in showroom" },
                  { label: "Shipped", code: "SHIPPED", desc: "Out for transit" },
                  { label: "Delivered", code: "DELIVERED", desc: "Handed to recipient" }
                ].map((s, idx) => {
                  const stepNumber = idx + 1;
                  const currentStep = getStepProgress(orderData.orderStatus);
                  const isCompleted = currentStep >= stepNumber;
                  const isActive = currentStep === stepNumber;

                  return (
                    <div key={s.code} className="flex flex-col items-center text-center w-20">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-primary-600 text-white ring-4 ring-primary-100 scale-110'
                          : isCompleted
                            ? 'bg-primary-600 text-white shadow-sm'
                            : 'bg-slate-200 text-slate-400'
                      }`}>
                        {stepNumber}
                      </div>
                      <span className={`text-xs font-bold mt-2.5 block ${
                        isCompleted ? 'text-slate-800' : 'text-slate-400'
                      }`}>
                        {s.label}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5 hidden sm:inline">
                        {s.desc}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* In Transit Details Details */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 mt-10">
              <h3 className="font-extrabold text-sm text-slate-800 mb-3 flex items-center gap-1.5">
                <Truck className="w-5 h-5 text-primary-600" />
                Transit Parameters
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex gap-2">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span><strong>Destination Address:</strong> {orderData.address}</span>
                </li>
                <li className="flex gap-2">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                  <span><strong>Logged On:</strong> {new Date(orderData.createdAt).toLocaleString()}</span>
                </li>
                <li className="flex gap-2">
                  <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />
                  <span><strong>Compliance Verified:</strong> GST billing logs generated successfully.</span>
                </li>
              </ul>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
