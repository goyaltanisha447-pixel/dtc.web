import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Lock, CreditCard, ShieldCheck, CheckCircle2, ChevronRight, FileText, Printer, ArrowLeft, AlertTriangle } from 'lucide-react';

export default function Checkout({ setCurrentPage, setSelectedProductId }) {
  const { cart, clearCart } = useStore();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    pincode: '',
    gstClaimed: false,
    gstCompany: '',
    gstNumber: ''
  });

  const [estimateMsg, setEstimateMsg] = useState('');
  const [estimateColor, setEstimateColor] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successOrder, setSuccessOrder] = useState(null);
  const [showScannerModal, setShowScannerModal] = useState(false);

  // Financial calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gstRate = 0.18;
  const gstAmount = subtotal * gstRate;
  const shippingFee = subtotal === 0 || subtotal > 2000 ? 0 : 150;
  const grandTotal = subtotal + gstAmount + shippingFee;

  // Calculate delivery estimate based on pincode
  useEffect(() => {
    const pin = formData.pincode.trim();
    if (pin.length !== 6 || isNaN(pin)) {
      setEstimateMsg('');
      return;
    }

    const today = new Date();
    if (pin.startsWith('500')) {
      // Hyderabad express delivery: today + 2 days
      const deliveryDate = new Date();
      deliveryDate.setDate(today.getDate() + 2);
      const formattedDate = deliveryDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
      setEstimateMsg(`✓ Hyderabad Region: Express delivery by ${formattedDate} (2-Day Free Shipping)`);
      setEstimateColor('text-emerald-600 bg-emerald-50 border-emerald-100');
    } else {
      // National transit shipping: today + 5 days
      const deliveryDate = new Date();
      deliveryDate.setDate(today.getDate() + 5);
      const formattedDate = deliveryDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
      setEstimateMsg(`✓ National Shipping: Delivery estimate by ${formattedDate} (4-5 Days standard transit)`);
      setEstimateColor('text-amber-700 bg-amber-50 border-amber-100');
    }
  }, [formData.pincode]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    setErrorMsg('');
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim() || !formData.pincode.trim()) {
      setErrorMsg("Please fill in all required delivery details.");
      return;
    }

    if (formData.gstClaimed && (!formData.gstCompany.trim() || !formData.gstNumber.trim())) {
      setErrorMsg("GST Company Name and Number are required when claiming tax inputs.");
      return;
    }

    setIsProcessing(true);
    setShowScannerModal(true);
  };

  const handleSimulatedPaymentSuccess = async () => {
    setShowScannerModal(false);
    setIsProcessing(true);
    
    try {
      const orderPayload = {
        items: cart,
        customerName: formData.name,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        address: `${formData.address}, Pincode: ${formData.pincode}`,
        gstClaimed: formData.gstClaimed,
        gstCompany: formData.gstCompany || null,
        gstNumber: formData.gstNumber || null,
        paymentId: `pay_${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
        paymentStatus: 'SUCCESS'
      };

      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderPayload)
      });

      if (res.ok) {
        const data = await res.json();
        setSuccessOrder(data);
        clearCart(); // clear state cart
      } else {
        const err = await res.json();
        setErrorMsg(err.error || "Order creation failed. Please check parameters.");
      }
    } catch (err) {
      console.error("Checkout order error:", err);
      setErrorMsg("Failed to connect to backend server.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSimulatedPaymentFailure = () => {
    setShowScannerModal(false);
    setIsProcessing(false);
    setErrorMsg("Simulated Razorpay transaction failed. Scanner closed or scan aborted by user.");
  };

  if (successOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 font-sans no-print">
        <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-premium flex flex-col items-center">
          
          <div className="bg-emerald-50 text-emerald-500 p-3.5 rounded-full mb-4">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <span className="text-xs font-bold text-accent-700 bg-accent-50 px-2.5 py-0.5 rounded uppercase tracking-wider">
            Payment Completed Successfully
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-3.5">Payment Verified by Razorpay</h2>
          <p className="text-xs text-slate-500 mt-2 text-center max-w-md leading-relaxed">
            Your payment receipt has been registered. An tax compliant GST invoice was generated for your physical building hardware delivery.
          </p>

          {/* Inquiry / tracking id */}
          <div className="my-6 bg-slate-50 border border-slate-150 p-4 rounded-xl w-full flex flex-col items-center justify-center">
            <div className="text-[10px] uppercase font-bold text-slate-400">Order Inquiry ID (Trackable)</div>
            <div className="text-xl font-mono font-bold text-slate-800 tracking-wider mt-1">{successOrder.id}</div>
            <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1.5 font-semibold">
              <span>Payment ID: {successOrder.paymentId}</span>
              <span>•</span>
              <span>Status: <span className="text-emerald-600 uppercase">{successOrder.paymentStatus}</span></span>
            </div>
          </div>

          {/* GST TAX INVOICE PREVIEW */}
          <div className="printable-invoice border border-slate-200 rounded-2xl w-full p-5 text-xs text-slate-700 bg-slate-50/40 relative shadow-sm mb-6">
            <div className="flex justify-between items-start border-b border-slate-200 pb-3 mb-4">
              <div>
                <h4 className="font-extrabold text-sm text-slate-800">Drisha TRADING COMPANY</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Secunderabad Showroom, Hyderabad, Telangana</p>
                <p className="text-[10px] text-slate-400 font-semibold font-mono">DTC GSTIN: 36DYCPS9656B1Z2</p>
              </div>
              <div className="text-right">
                <h4 className="font-extrabold text-xs uppercase text-slate-800">TAX INVOICE</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Order ID: {successOrder.id}</p>
                <p className="text-[10px] text-slate-400">{new Date(successOrder.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            {/* Billing details */}
            <div className="grid grid-cols-2 gap-4 mb-4 border-b border-slate-150 pb-3">
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-semibold">Billed To</span>
                <span className="font-bold text-slate-800 block mt-0.5">{successOrder.customerName}</span>
                <span className="text-slate-500 block leading-tight mt-0.5">{successOrder.address}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-semibold">GSTIN compliance</span>
                {successOrder.gstClaimed ? (
                  <div className="mt-0.5">
                    <span className="font-bold text-slate-800 block">{successOrder.gstCompany}</span>
                    <span className="text-slate-500 block font-mono">{successOrder.gstNumber}</span>
                  </div>
                ) : (
                  <span className="text-slate-400 block mt-0.5">Individual Purchase (No input credit claimed)</span>
                )}
              </div>
            </div>

            {/* Items calculation */}
            <table className="w-full text-xs text-left mb-4">
              <thead>
                <tr className="border-b border-slate-200 text-[10px] text-slate-400 uppercase font-bold">
                  <th className="pb-1.5">Description</th>
                  <th className="pb-1.5 text-center">Qty</th>
                  <th className="pb-1.5 text-right">Rate</th>
                  <th className="pb-1.5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {JSON.parse(successOrder.items).map((item) => (
                  <tr key={item.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2 font-medium text-slate-800">{item.name}</td>
                    <td className="py-2 text-center text-slate-500">{item.quantity}</td>
                    <td className="py-2 text-right text-slate-500">₹{item.price.toLocaleString('en-IN')}</td>
                    <td className="py-2 text-right font-semibold text-slate-800">₹{(item.price * item.quantity).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Financial math */}
            <div className="border-t border-slate-200 pt-3 flex flex-col items-end gap-1 font-semibold text-slate-500">
              <div className="flex justify-between w-48 text-[11px]">
                <span>Taxable Amount:</span>
                <span className="text-slate-700">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between w-48 text-[11px]">
                <span>CGST + SGST (18%):</span>
                <span className="text-slate-700">₹{gstAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between w-48 text-[11px]">
                <span>Logistics fee:</span>
                <span className="text-slate-700">
                  {shippingFee === 0 ? "Free" : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between w-48 text-xs border-t border-slate-200 pt-1.5 font-bold text-slate-850">
                <span className="text-slate-900">Total Billed:</span>
                <span className="text-primary-700 font-extrabold">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Estimated Delivery Transit in Invoice */}
            <div className="mt-4 bg-blue-50/80 text-blue-800 p-2.5 rounded-lg border border-blue-100 flex items-center justify-between">
              <div>
                <span className="font-bold block text-[11px]">Estimated Shipment Delivery</span>
                <span className="text-[10px] text-blue-700">
                  {formData.pincode.startsWith('500') 
                    ? 'Express 2-Day Delivery (Hyderabad Hub)' 
                    : 'Standard 4-5 Days Transit (National Cargo)'}
                </span>
              </div>
              <div className="text-right">
                <span className="font-extrabold text-[11px]">
                  {(() => {
                    const today = new Date(successOrder.createdAt);
                    const days = formData.pincode.startsWith('500') ? 2 : 5;
                    today.setDate(today.getDate() + days);
                    return today.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
                  })()}
                </span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs py-3 rounded-lg shadow-sm"
            >
              Back to Home
            </button>
            <button
              onClick={() => window.print()}
              className="flex-1 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs py-3 rounded-lg border border-slate-250 shadow-sm flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              Print Tax Invoice
            </button>
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent('fill-tracking-id', { detail: successOrder.id }));
                setCurrentPage('tracking');
              }}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-3 rounded-lg border border-slate-150"
            >
              Track Order Status
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans no-print">
      {/* Back button to cart */}
      <button 
        type="button"
        onClick={() => setCurrentPage('back')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Previous Page
      </button>

      <h1 className="text-2xl font-black text-slate-900 mb-8">Checkout Checkout</h1>

      {/* Error alert box */}
      {errorMsg && (
        <div className="mb-6 bg-red-50 border border-red-100 p-3.5 rounded-xl text-xs text-red-700 font-medium">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns: Delivery & GST Details form */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Coordinates section */}
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-800 border-b border-slate-50 pb-2">1. Delivery Coordinates</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Customer Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. +91 90596 56906"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Email Address (Optional)</label>
                <input
                  type="email"
                  name="email"
                  placeholder="e.g. ramesh@gmail.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Shipping Pincode *</label>
                <input
                  type="text"
                  maxLength="6"
                  name="pincode"
                  required
                  placeholder="e.g. 500003"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* Pincode Estimator warning */}
            {estimateMsg && (
              <div className={`border p-3 rounded-lg text-xs font-semibold flex items-center gap-2 ${estimateColor}`}>
                {estimateMsg}
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Detailed Street Address *</label>
              <textarea
                rows="3"
                name="address"
                required
                placeholder="Door No, building name, landmark, site coordinates..."
                value={formData.address}
                onChange={handleInputChange}
                className="w-full pl-3 pr-3 py-2 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* GST Invoicing section */}
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-50 pb-2">
              <h3 className="font-extrabold text-sm text-slate-800">2. GST Compliance (B2B Input Credit)</h3>
              <span className="text-[10px] text-primary-600 bg-primary-50 px-2 py-0.5 rounded font-bold uppercase">
                Claim CGST + SGST (18%)
              </span>
            </div>

            <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer font-semibold">
              <input
                type="checkbox"
                name="gstClaimed"
                checked={formData.gstClaimed}
                onChange={handleInputChange}
                className="rounded border-slate-300 text-primary-600 focus:ring-primary-500 w-4 h-4"
              />
              <span>I want to claim B2B input tax credits (18% tax discount value)</span>
            </label>

            {formData.gstClaimed && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-50 animate-in fade-in duration-200">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Company Registered Name</label>
                  <input
                    type="text"
                    name="gstCompany"
                    placeholder="e.g. Ramesh Construction Private Limited"
                    value={formData.gstCompany}
                    onChange={handleInputChange}
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">GSTIN Number (15 digits)</label>
                  <input
                    type="text"
                    maxLength="15"
                    name="gstNumber"
                    placeholder="e.g. 36AAACR1234F1Z1"
                    value={formData.gstNumber}
                    onChange={handleInputChange}
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-primary-500 font-mono uppercase"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order summary and Payment Simulator */}
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm self-start space-y-6">
          <h3 className="font-extrabold text-sm text-slate-800 border-b border-slate-50 pb-2 uppercase tracking-wider">Payments Console</h3>

          {/* Secure details row */}
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-100 px-3.5 py-2.5 rounded-xl font-semibold">
            <Lock className="w-4.5 h-4.5 text-primary-600 shrink-0" />
            <span>Secure 256-bit SSL transaction verified.</span>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between text-slate-500 font-semibold">
              <span>Taxable Value</span>
              <span className="text-slate-800 font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-slate-500 font-semibold">
              <span>GST 18% Compliant</span>
              <span className="text-slate-800 font-bold">₹{gstAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-slate-500 font-semibold">
              <span>Logistics Fee</span>
              <span className="text-slate-800 font-bold">
                {shippingFee === 0 ? "Free" : `₹${shippingFee}`}
              </span>
            </div>
            
            <div className="border-t border-slate-100 pt-3 flex justify-between items-end font-bold text-slate-800">
              <span>Total Payable</span>
              <span className="text-base text-primary-700 font-black">₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Razorpay Simulator triggers */}
          <div className="border-t border-slate-100 pt-4 space-y-3">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider text-center">Simulate Payment Gateway</div>
            
            <button
              type="submit"
              disabled={isProcessing || cart.length === 0}
              className={`w-full py-3.5 rounded-xl font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2 ${
                isProcessing
                  ? 'bg-slate-350 text-slate-500 cursor-wait bg-slate-200'
                  : 'bg-primary-600 hover:bg-primary-700 text-white'
              }`}
            >
              <CreditCard className="w-4.5 h-4.5" />
              {isProcessing ? 'Simulating Razorpay API...' : 'Pay with Razorpay Test Mode'}
            </button>

            {/* Lock logo badge */}
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-bold pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Razorpay checkout verified. GSTIN: 36DYCPS9656B1Z2</span>
            </div>
          </div>
        </div>

      </form>

      {/* Razorpay Scanner Simulator Modal overlay */}
      {showScannerModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-100 shadow-2xl animate-in zoom-in-95 duration-200 text-slate-800">
            {/* Razorpay branding header */}
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 text-white font-black px-2 py-0.5 rounded text-[10px] tracking-wider font-mono">
                  razorpay
                </div>
                <span className="text-xs font-bold text-slate-500">Test Simulator</span>
              </div>
              <button 
                type="button"
                onClick={() => { setShowScannerModal(false); setIsProcessing(false); }}
                className="text-slate-400 hover:text-slate-650 text-sm font-bold p-1"
              >
                &times;
              </button>
            </div>

            {/* Merchant info */}
            <div className="text-center mb-5">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Paying To</span>
              <h4 className="font-extrabold text-slate-800 text-base">Drisha Trading Company</h4>
              <div className="mt-1.5 text-2xl font-black text-slate-900">
                ₹{grandTotal.toLocaleString('en-IN')}
              </div>
            </div>

            {/* Scanner visualization */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center space-y-4 relative overflow-hidden">
              {/* Animated Laser Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 shadow-[0_2px_10px_#10b981] animate-scan z-10"></div>
              
              {/* QR Code SVG */}
              <div className="relative inline-block bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                <svg viewBox="0 0 100 100" className="w-40 h-40">
                  {/* Corners */}
                  <rect x="5" y="5" width="22" height="22" fill="#0f172a" stroke="white" strokeWidth="1.5" />
                  <rect x="9.5" y="9.5" width="13" height="13" fill="white" />
                  <rect x="12" y="12" width="8" height="8" fill="#0f172a" />
                  
                  <rect x="73" y="5" width="22" height="22" fill="#0f172a" stroke="white" strokeWidth="1.5" />
                  <rect x="77.5" y="9.5" width="13" height="13" fill="white" />
                  <rect x="80" y="12" width="8" height="8" fill="#0f172a" />

                  <rect x="5" y="73" width="22" height="22" fill="#0f172a" stroke="white" strokeWidth="1.5" />
                  <rect x="9.5" y="77.5" width="13" height="13" fill="white" />
                  <rect x="12" y="80" width="8" height="8" fill="#0f172a" />

                  {/* Random QR pattern */}
                  <path d="M 32 10 h 5 v 5 h -5 z M 42 10 h 10 v 5 h -10 z M 57 10 h 5 v 10 h -5 z M 32 20 h 15 v 5 h -15 z M 52 20 h 5 v 5 h -5 z M 32 30 h 5 v 5 h -5 z M 42 30 h 5 v 15 h -5 z M 52 35 h 10 v 5 h -10 z M 67 35 h 5 v 5 h -5 z M 10 32 h 5 v 10 h -5 z M 20 37 h 10 v 5 h -10 z M 32 45 h 15 v 5 h -15 z M 57 45 h 15 v 5 h -15 z M 10 52 h 15 v 5 h -15 z M 27 52 h 5 v 15 h -5 z M 37 52 h 15 v 5 h -15 z M 62 52 h 5 v 5 h -5 z M 72 52 h 10 v 5 h -10 z M 10 62 h 5 v 5 h -5 z M 20 62 h 5 v 10 h -5 z M 42 62 h 10 v 5 h -10 z M 57 62 h 5 v 5 h -5 z M 67 62 h 5 v 5 h -5 z M 32 72 h 15 v 5 h -15 z M 52 72 h 10 v 5 h -10 z M 72 72 h 5 v 15 h -5 z M 32 82 h 5 v 5 h -5 z M 42 82 h 15 v 5 h -15 z M 62 82 h 5 v 5 h -5 z" fill="#0f172a" />
                </svg>
              </div>

              <p className="text-[11px] text-slate-500 font-semibold px-4">
                Scan QR code with any UPI app (GPay, PhonePe, Paytm) to complete payment.
              </p>
            </div>

            {/* Simulator Actions */}
            <div className="mt-5 space-y-2">
              <button
                type="button"
                onClick={handleSimulatedPaymentSuccess}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                Simulate Successful Scan (Success)
              </button>
              
              <button
                type="button"
                onClick={handleSimulatedPaymentFailure}
                className="w-full bg-red-650 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                <AlertTriangle className="w-4 h-4" />
                Simulate Payment Failure / Cancel
              </button>

              <button
                type="button"
                onClick={() => { setShowScannerModal(false); setIsProcessing(false); }}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 rounded-xl text-xs border border-slate-150"
              >
                Cancel and Return
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
