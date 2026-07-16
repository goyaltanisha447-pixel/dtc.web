import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, ShieldAlert, Sparkles, Phone, ArrowRight, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

const STEPS = [
  { id: 1, title: "Service Selection" },
  { id: 2, title: "Pincode & Site" },
  { id: 3, title: "Budget & Timeline" },
  { id: 4, title: "Contact Details" }
];

const SERVICE_TYPES = [
  { id: "solar-rooftop", name: "Rooftop Solar Installation", desc: "Premium tier-1 panels with complete net metering integration." },
  { id: "heat-pumps", name: "Space & Water Heat Pumps", desc: "Energy-efficient residential climate control setup." },
  { id: "ev-chargers", name: "EV Charging Infrastructure", desc: "Safe home and commercial fast charging points." },
  { id: "smart-home", name: "Smart Home Automation", desc: "Integrated wireless controllers and security sensors." },
  { id: "electrical-safety", name: "Electrical Safety Audits", desc: "Certified thermal scanning and risk assessment audits." }
];

export default function QuoteForm({ setCurrentPage }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: '',
    pincode: '',
    propertyDetails: '',
    budgetRange: '',
    preferredDate: '',
    name: '',
    phone: '',
    email: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState(null);

  const handleServiceSelect = (id) => {
    setFormData({ ...formData, serviceType: id });
    setErrorMsg('');
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg('');
  };

  const handleNextStep = () => {
    if (step === 1 && !formData.serviceType) {
      setErrorMsg("Please select a service type to proceed.");
      return;
    }
    if (step === 2) {
      if (!formData.pincode || formData.pincode.length !== 6 || isNaN(formData.pincode)) {
        setErrorMsg("Please enter a valid 6-digit pincode.");
        return;
      }
      // Check serviceability: must start with 500 (Hyderabad region)
      if (!formData.pincode.startsWith('500')) {
        setErrorMsg("Pincode outside Hyderabad. CVR Enersol only provides physical engineering and installation services in Hyderabad (pincodes starting with 500). Standard hardware can be shipped nationwide from our DTC catalog instead.");
        return;
      }
      if (!formData.propertyDetails.trim()) {
        setErrorMsg("Please describe your property site details.");
        return;
      }
    }
    if (step === 3 && !formData.budgetRange) {
      setErrorMsg("Please select a budget range.");
      return;
    }
    
    setErrorMsg('');
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setErrorMsg('');
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg("Please fill in your name and contact phone number.");
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/service-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        const data = await res.json();
        setSuccessData(data);
      } else {
        const err = await res.json();
        setErrorMsg(err.error || "Failed to submit request. Please try again.");
      }
    } catch (err) {
      console.error("Submit quote error:", err);
      setErrorMsg("Backend server connection failed. Please check your network.");
    }
  };

  if (successData) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 font-sans text-center">
        <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-premium flex flex-col items-center">
          <div className="bg-emerald-50 text-emerald-500 p-4 rounded-full mb-5">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <span className="text-xs font-bold text-accent-600 bg-accent-50 px-2.5 py-0.5 rounded uppercase tracking-wider">
            Quote Request Logged
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-3.5">Thank You, {successData.name}!</h2>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-sm">
            Your request for **{SERVICE_TYPES.find(s => s.id === successData.serviceType)?.name}** has been sent to CVR Enersol engineering queue. Our technical lead will call you within 24 hours to schedule the site audit.
          </p>

          {/* Reference ID box */}
          <div className="my-6 bg-slate-50 border border-slate-150 p-4 rounded-xl w-full">
            <div className="text-[10px] uppercase font-bold text-slate-400">Request reference ID</div>
            <div className="text-base font-mono font-bold text-slate-800 tracking-wider mt-1">{successData.id}</div>
            <p className="text-[10px] text-slate-400 mt-1">Write down this ID to track your quotation status.</p>
          </div>

          <div className="flex gap-4 w-full">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs py-3 rounded-lg shadow-sm"
            >
              Go to Home Page
            </button>
            <button
              onClick={() => {
                // Pre-fill tracking ID
                window.dispatchEvent(new CustomEvent('fill-tracking-id', { detail: successData.id }));
                setCurrentPage('tracking');
              }}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-3 rounded-lg border border-slate-150"
            >
              Track Request Status
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 font-sans">
      {/* Back to Catalog button */}
      <button 
        type="button"
        onClick={() => setCurrentPage('catalog')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Catalog
      </button>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-premium p-6 md:p-10">
        
        {/* Header Title */}
        <div className="mb-8 text-center">
          <span className="text-xs font-bold text-secondary-500 uppercase tracking-widest bg-secondary-50 px-2.5 py-0.5 rounded">
            CVR Enersol Smart Energy
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mt-2">Get Smart Service Quotation</h1>
          <p className="text-xs text-slate-500 mt-1">Get customized engineering budget plans for rooftop solar and electrical safety audits.</p>
        </div>

        {/* Timeline Steps Tracker */}
        <div className="flex justify-between items-center mb-10 border-b border-slate-100 pb-5">
          {STEPS.map((s) => (
            <div key={s.id} className="flex flex-col items-center flex-1 relative">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition ${
                step >= s.id ? 'bg-secondary-500 text-white shadow-sm' : 'bg-slate-100 text-slate-400'
              }`}>
                {s.id}
              </div>
              <span className={`text-[10px] font-bold mt-1.5 hidden sm:inline ${
                step >= s.id ? 'text-slate-800' : 'text-slate-400'
              }`}>
                {s.title}
              </span>
            </div>
          ))}
        </div>

        {/* Error warning box */}
        {errorMsg && (
          <div className="mb-6 bg-red-50 border border-red-100 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-red-700 font-medium">
            <ShieldAlert className="w-4.5 h-4.5 shrink-0 text-red-500 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Steps forms content */}
        <form onSubmit={handleSubmit} className="min-h-56">
          
          {/* STEP 1: Service Type selection */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 mb-3">Which service do you need?</h3>
              <div className="space-y-3">
                {SERVICE_TYPES.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition flex justify-between items-center ${
                      formData.serviceType === service.id
                        ? 'border-secondary-500 bg-secondary-50/20'
                        : 'border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-xs text-slate-800">{service.name}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{service.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      formData.serviceType === service.id ? 'border-secondary-500 bg-secondary-550' : 'border-slate-200'
                    }`}>
                      {formData.serviceType === service.id && <span className="w-2.5 h-2.5 rounded-full bg-white"></span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Pincode and details */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">Hyderabad Site Pincode</label>
                <input
                  type="text"
                  maxLength="6"
                  name="pincode"
                  required
                  placeholder="e.g. 500003"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-secondary-500"
                />
                <p className="text-[10px] text-slate-400 mt-1 font-semibold">CVR Enersol engineering service audits are available only within Hyderabad (500xxx).</p>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">Property / Site Details</label>
                <textarea
                  rows="4"
                  name="propertyDetails"
                  required
                  placeholder="Describe your site (e.g. Rooftop space available 400 sq.ft, 3-phase connection, residential duplex house in Jubilee Hills...)"
                  value={formData.propertyDetails}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-secondary-500"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Budget and dates */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-3">Estimated Budget Range</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Below ₹1,00,000",
                    "₹1,00,000 - ₹3,00,000",
                    "₹3,00,000 - ₹6,00,000",
                    "Above ₹6,00,000"
                  ].map((range) => (
                    <div
                      key={range}
                      onClick={() => setFormData({ ...formData, budgetRange: range })}
                      className={`p-3 rounded-lg border-2 text-center text-xs font-bold cursor-pointer transition ${
                        formData.budgetRange === range
                          ? 'border-secondary-500 bg-secondary-50/20 text-secondary-700'
                          : 'border-slate-100 hover:border-slate-200 text-slate-600'
                      }`}
                    >
                      {range}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">Preferred Audit Date (Optional)</label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-2 border border-slate-200 rounded-lg text-xs outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Client coordinates */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 mb-3">Your Contact Coordinates</h3>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Ramesh Reddy"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-secondary-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. +91 98480 12345"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-secondary-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="e.g. ramesh@gmail.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-2 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-secondary-500"
                />
              </div>
            </div>
          )}

          {/* Nav buttons */}
          <div className="flex justify-between items-center border-t border-slate-100 pt-6 mt-8">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-5 py-2.5 rounded-lg flex items-center gap-1.5 transition border border-slate-200"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous Step
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCurrentPage('catalog')}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-5 py-2.5 rounded-lg flex items-center gap-1.5 transition border border-slate-200"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Catalog
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-secondary-500 hover:bg-secondary-600 text-white font-bold text-xs px-6 py-2.5 rounded-lg flex items-center gap-1.5 shadow-sm transition-all ml-auto"
              >
                Next Step
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                onClick={handleSubmit}
                className="bg-secondary-550 hover:bg-secondary-650 text-white font-bold text-xs px-6 py-2.5 rounded-lg flex items-center gap-1.5 shadow-md transition-all ml-auto"
              >
                Submit Quote Request
                <Send className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}
