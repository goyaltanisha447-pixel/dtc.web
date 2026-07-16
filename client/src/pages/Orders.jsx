import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { ShoppingBag, Calendar, MapPin, CreditCard, ArrowRight, Clock, Loader2, ChevronDown, ChevronUp, FileText, Sparkles, AlertCircle } from 'lucide-react';

export default function Orders({ setCurrentPage, setSelectedProductId }) {
  const { userName } = useStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    if (!userName) return;
    
    setLoading(true);
    setErrorMsg('');
    
    fetch(`http://localhost:5000/api/orders?name=${encodeURIComponent(userName)}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to retrieve your orders list.');
        }
        return res.json();
      })
      .then((data) => {
        setOrders(data);
        // Expand the first order by default if it exists
        if (data.length > 0) {
          setExpandedOrderId(data[0].id);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching customer orders:', err);
        setErrorMsg('Unable to retrieve your order history. Please try again.');
        setLoading(false);
      });
  }, [userName]);

  const toggleExpand = (id) => {
    setExpandedOrderId(expandedOrderId === id ? null : id);
  };

  const handleTrackClick = (orderId) => {
    window.dispatchEvent(new CustomEvent('fill-tracking-id', { detail: orderId }));
    setCurrentPage('tracking');
  };

  // Helper to get status color badge styles
  const getStatusBadge = (status) => {
    const styles = {
      'PLACED': 'bg-amber-50 text-amber-700 border-amber-200/50',
      'PACKED': 'bg-sky-50 text-sky-700 border-sky-200/50',
      'SHIPPED': 'bg-indigo-50 text-indigo-700 border-indigo-200/50',
      'DELIVERED': 'bg-emerald-50 text-emerald-700 border-emerald-200/50',
    };
    return styles[status] || 'bg-slate-50 text-slate-700 border-slate-200';
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 flex flex-col items-center justify-center font-sans">
        <Loader2 className="w-10 h-10 text-primary-600 animate-spin mb-4" />
        <p className="text-sm text-slate-500 font-semibold">Loading your order history...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 font-sans select-text">
      
      {/* Title */}
      <div className="mb-10 text-center">
        <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-2.5 py-0.5 rounded">
          Customer Portal
        </span>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 mt-2">Your Orders & Inquiries</h1>
        <p className="text-xs text-slate-500 mt-1">View past orders, track live shipping status, and access billing compliance.</p>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-100 text-rose-700 p-4 rounded-xl text-xs text-center font-medium max-w-md mx-auto mb-8 flex items-center justify-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-500" />
          {errorMsg}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-3xl p-10 text-center shadow-premium max-w-lg mx-auto">
          <div className="bg-slate-50 p-4 rounded-2xl w-14 h-14 flex items-center justify-center mx-auto mb-5 text-slate-400">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">No Orders Found</h2>
          <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
            Hi {userName}, you haven't placed any orders yet. Visit the catalog to explore our premium building hardware and services!
          </p>
          <button
            onClick={() => setCurrentPage('catalog')}
            className="mt-6 inline-flex items-center gap-1.5 bg-primary-600 hover:bg-primary-750 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-200"
          >
            Start Shopping
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const itemsList = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
            const totalItems = itemsList.reduce((acc, item) => acc + item.quantity, 0);
            const isExpanded = expandedOrderId === order.id;

            // Calculate total price
            const totalPrice = itemsList.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);

            return (
              <div 
                key={order.id} 
                className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-premium-hover transition-all duration-300 overflow-hidden"
              >
                {/* Card Header Info summary */}
                <div 
                  onClick={() => toggleExpand(order.id)}
                  className="p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-4 md:gap-8">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Order Reference</div>
                      <div className="text-sm font-extrabold text-slate-800 font-mono mt-0.5">{order.id}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Date Logged</div>
                      <div className="text-xs font-semibold text-slate-700 mt-0.5 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Order Value</div>
                      <div className="text-xs font-black text-primary-600 mt-0.5">
                        ₹{totalPrice.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Packages</div>
                      <div className="text-xs font-bold text-slate-700 mt-0.5">{totalItems} {totalItems === 1 ? 'item' : 'items'}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-extrabold border ${getStatusBadge(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </div>

                {/* Card Expanded details list */}
                {isExpanded && (
                  <div className="border-t border-slate-50 bg-slate-50/20 p-5 md:p-6 space-y-6 animate-in slide-in-from-top-2 duration-300">
                    
                    {/* Items table */}
                    <div className="space-y-4">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Products in Order</div>
                      <div className="divide-y divide-slate-100">
                        {itemsList.map((item) => {
                          const itemSubtotal = (item.discountPrice || item.price) * item.quantity;
                          return (
                            <div key={item.id} className="py-3 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                              <div className="flex items-center gap-3.5 min-w-0">
                                <img 
                                  src={item.images?.split(',')[0] || 'https://via.placeholder.com/60'} 
                                  alt={item.name} 
                                  className="w-12 h-12 object-cover rounded-lg border border-slate-100 bg-white"
                                />
                                <div className="min-w-0">
                                  <h4 
                                    onClick={() => { setSelectedProductId(item.id); setCurrentPage('details'); }}
                                    className="text-xs font-bold text-slate-800 hover:text-primary-600 transition cursor-pointer truncate"
                                  >
                                    {item.name}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">Brand: {item.brand || 'DTC'}</p>
                                </div>
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-xs font-semibold text-slate-800">
                                  ₹{(item.discountPrice || item.price).toLocaleString('en-IN')} <span className="text-slate-400 font-normal text-[10px]">x {item.quantity}</span>
                                </div>
                                <div className="text-xs font-bold text-slate-900 mt-0.5">₹{itemSubtotal.toLocaleString('en-IN')}</div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Metadata split info grids */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-slate-150/60">
                      
                      {/* Shipping details */}
                      <div className="space-y-3 bg-slate-50/50 p-4 rounded-xl border border-slate-150/40">
                        <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-primary-500" />
                          Delivery Coordinates
                        </h4>
                        <ul className="text-xs space-y-1.5 text-slate-600">
                          <li><strong>Recipient:</strong> {order.customerName}</li>
                          <li><strong>Mobile:</strong> {order.customerPhone}</li>
                          <li><strong>Email:</strong> {order.customerEmail}</li>
                          <li className="leading-relaxed"><strong>Address:</strong> {order.address}</li>
                        </ul>
                      </div>

                      {/* Payment & GST compliance details */}
                      <div className="space-y-3 bg-slate-50/50 p-4 rounded-xl border border-slate-150/40">
                        <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                          <CreditCard className="w-4 h-4 text-secondary-400" />
                          Compliance & Payment
                        </h4>
                        <ul className="text-xs space-y-1.5 text-slate-600">
                          <li className="flex items-center gap-1.5">
                            <strong>Payment Status:</strong>
                            <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                              order.paymentStatus === 'SUCCESS' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                            }`}>
                              {order.paymentStatus}
                            </span>
                          </li>
                          {order.paymentId && <li><strong>Transaction ID:</strong> <span className="font-mono text-[11px] bg-white border px-1 rounded">{order.paymentId}</span></li>}
                          <li>
                            <strong>Billing Type:</strong> {order.gstClaimed ? 'GST Input Credit Invoice' : 'Consumer B2C Bill'}
                          </li>
                          {order.gstClaimed && (
                            <>
                              <li><strong>Company:</strong> {order.gstCompany}</li>
                              <li><strong>GSTIN Number:</strong> <span className="font-mono text-[11px] text-primary-600 font-semibold">{order.gstNumber}</span></li>
                            </>
                          )}
                        </ul>
                      </div>

                    </div>

                    {/* Actions panel */}
                    <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-50">
                      <button
                        onClick={() => setCurrentPage('support')}
                        className="px-4 py-2 border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg text-xs font-semibold transition"
                      >
                        Help & Support
                      </button>
                      <button
                        onClick={() => handleTrackClick(order.id)}
                        className="px-4.5 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-xs font-bold shadow-sm hover:shadow flex items-center gap-1 transition"
                      >
                        Track Live Status
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
