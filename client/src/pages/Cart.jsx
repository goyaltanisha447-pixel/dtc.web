import React from 'react';
import { useStore } from '../store/useStore';
import { ShoppingBag, Trash2, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Cart({ setCurrentPage, setSelectedProductId }) {
  const { cart, updateQuantity, removeFromCart, clearCart } = useStore();

  const handleProductClick = (productId) => {
    setSelectedProductId(productId);
    setCurrentPage('details');
  };

  // Financial calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gstRate = 0.18; // 18% GST
  const gstAmount = subtotal * gstRate;
  
  // Hyderabad free delivery for orders above 2000, otherwise flat 150
  const shippingFee = subtotal === 0 || subtotal > 2000 ? 0 : 150;
  const grandTotal = subtotal + gstAmount + shippingFee;

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center font-sans">
        <div className="bg-slate-50 p-6 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 text-slate-400">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-800">Your Inquiry Cart is Empty</h2>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          You haven't added any building hardware, cables, or locks to your checkout list yet.
        </p>
        <button
          onClick={() => setCurrentPage('catalog')}
          className="mt-6 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow-sm"
        >
          Explore Showroom Store
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
      {/* Back to Catalog button */}
      <button 
        type="button"
        onClick={() => setCurrentPage('back')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Previous Page
      </button>

      <h1 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-2">
        <ShoppingBag className="w-6.5 h-6.5 text-primary-600" />
        Inquiry Cart Checklist
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Cart items list */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">{cart.length} distinct item types selected</span>
            <button 
              onClick={clearCart}
              className="text-xs font-bold text-red-500 hover:text-red-650 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear Cart
            </button>
          </div>

          {cart.map((item) => {
            const images = item.images ? item.images.split(',') : [];
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-100 p-4.5 shadow-sm hover:border-slate-200 transition flex flex-col sm:flex-row items-center gap-5 justify-between"
              >
                <div 
                  onClick={() => handleProductClick(item.id)}
                  className="flex items-center gap-4 cursor-pointer flex-1 min-w-0"
                >
                  <img
                    src={images[0] || 'https://via.placeholder.com/60'}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg border border-slate-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.brand}</span>
                    <h3 className="font-bold text-slate-800 text-sm truncate hover:text-primary-600 transition">{item.name}</h3>
                    <div className="text-xs text-primary-600 font-bold mt-1">₹{item.price.toLocaleString('en-IN')} / {item.unit || 'pcs'}</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 shrink-0 w-full sm:w-auto justify-between sm:justify-start">
                  {/* Stepper quantities */}
                  <div className="flex items-center border border-slate-200 rounded-lg p-1 bg-slate-50">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center font-bold text-slate-600 hover:bg-white rounded"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-xs font-extrabold text-slate-800">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center font-bold text-slate-600 hover:bg-white rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* Price subtotal */}
                  <div className="text-right">
                    <div className="text-sm font-black text-slate-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                    <span className="text-[9px] text-slate-400 font-semibold font-mono">Excl. GST</span>
                  </div>

                  {/* Trash icon */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-red-500 p-1.5 rounded transition"
                    title="Remove item"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>
            );
          })}

          <button
            onClick={() => setCurrentPage('catalog')}
            className="flex items-center gap-1.5 text-xs font-bold text-primary-600 hover:underline pt-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping Showroom Store
          </button>
        </div>

        {/* Right Column: Order breakdown summary */}
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm self-start space-y-5">
          <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-50 pb-3 uppercase tracking-wider">Inquiry Summary</h3>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-500 font-medium">
              <span>Item Subtotal</span>
              <span className="font-bold text-slate-700">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            
            <div className="flex justify-between text-slate-500 font-medium">
              <span>GST Compliance (18%)</span>
              <span className="font-bold text-slate-700">₹{gstAmount.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-slate-500 font-medium">
              <span>Shipping & Logistics</span>
              <span className="font-bold text-slate-700">
                {shippingFee === 0 ? (
                  <span className="text-emerald-600 uppercase font-extrabold text-[10px]">Free Delivery</span>
                ) : (
                  `₹${shippingFee}`
                )}
              </span>
            </div>
          </div>

          {/* B2B Claim note */}
          <div className="bg-slate-50 border border-slate-150 p-3 rounded-lg flex items-start gap-2 text-[10px] text-slate-500 font-medium leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Provide your business GSTIN on the next page to claim input credit tax benefits.</span>
          </div>

          <div className="border-t border-slate-100 pt-4 flex justify-between items-end">
            <div className="text-xs font-bold text-slate-800">Grand Total (Incl. GST)</div>
            <div className="text-right">
              <div className="text-lg font-black text-slate-950">₹{grandTotal.toLocaleString('en-IN')}</div>
              <span className="text-[9px] text-slate-400 font-bold block">Tax compliant invoice generated</span>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('checkout')}
            className="w-full bg-secondary-500 hover:bg-secondary-600 text-white font-bold text-xs py-3 rounded-lg flex items-center justify-center gap-1.5 shadow-sm transition-all"
          >
            Proceed to Checkout Billing
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
