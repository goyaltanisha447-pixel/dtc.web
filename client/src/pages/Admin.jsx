import React, { useState, useEffect } from 'react';
import { ShieldAlert, RefreshCw, BarChart2, ShoppingCart, Sun, Eye, CheckCircle2, ArrowLeft, MessageSquare } from 'lucide-react';

export default function Admin({ setCurrentPage }) {
  const [orders, setOrders] = useState([]);
  const [serviceRequests, setServiceRequests] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [activeTab, setActiveTab] = useState('orders');
  const [loading, setLoading] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const ordersRes = await fetch('http://localhost:5000/api/admin/orders');
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setOrders(ordersData);
      }

      const servicesRes = await fetch('http://localhost:5000/api/admin/services');
      if (servicesRes.ok) {
        const servicesData = await servicesRes.json();
        setServiceRequests(servicesData);
      }

      const complaintsRes = await fetch('http://localhost:5000/api/admin/complaints');
      if (complaintsRes.ok) {
        const complaintsData = await complaintsRes.json();
        setComplaints(complaintsData);
      }
    } catch (err) {
      console.error("Error fetching admin stats:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ orderStatus: newStatus })
      });
      if (response.ok) {
        setOrders(orders.map(o => o.id === orderId ? { ...o, orderStatus: newStatus } : o));
      }
    } catch (err) {
      console.error("Error updating order status:", err);
    }
  };

  const updatePaymentStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ paymentStatus: newStatus })
      });
      if (response.ok) {
        setOrders(orders.map(o => o.id === orderId ? { ...o, paymentStatus: newStatus } : o));
      }
    } catch (err) {
      console.error("Error updating payment status:", err);
    }
  };

  const updateServiceStatus = async (reqId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/services/${reqId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        setServiceRequests(serviceRequests.map(s => s.id === reqId ? { ...s, status: newStatus } : s));
        if (selectedRequest && selectedRequest.id === reqId) {
          setSelectedRequest({ ...selectedRequest, status: newStatus });
        }
      }
    } catch (err) {
      console.error("Error updating service status:", err);
    }
  };

  const updateComplaintStatus = async (complaintId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/complaints/${complaintId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        setComplaints(complaints.map(c => c.id === complaintId ? { ...c, status: newStatus } : c));
      }
    } catch (err) {
      console.error("Error updating complaint status:", err);
    }
  };

  // Stats summaries
  const pendingOrders = orders.filter(o => o.paymentStatus === 'PENDING').length;
  const newServices = serviceRequests.filter(s => s.status === 'NEW').length;
  const openComplaints = complaints.filter(c => c.status === 'OPEN').length;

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
      
      {/* Header with quick statistics */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <BarChart2 className="w-6.5 h-6.5 text-primary-600" />
            Operations Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">Manage physical hardware orders and check incoming solar quote requests.</p>
        </div>

        <button
          onClick={fetchAdminData}
          disabled={loading}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-lg px-4 py-2 text-xs font-bold transition flex items-center gap-1.5 self-start"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Reload System Logs
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="bg-primary-50 text-primary-600 p-3 rounded-xl shrink-0">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total DTC Orders</div>
            <div className="text-xl font-black text-slate-800 mt-0.5">{orders.length}</div>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="bg-red-50 text-red-500 p-3 rounded-xl shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Unpaid DTC invoices</div>
            <div className="text-xl font-black text-slate-800 mt-0.5">{pendingOrders}</div>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="bg-secondary-50 text-secondary-500 p-3 rounded-xl shrink-0">
            <Sun className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Solar Requests</div>
            <div className="text-xl font-black text-slate-800 mt-0.5">{serviceRequests.length}</div>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="bg-amber-50 text-amber-500 p-3 rounded-xl shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">New Service Leads</div>
            <div className="text-xl font-black text-slate-800 mt-0.5">{newServices}</div>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="bg-purple-50 text-purple-500 p-3 rounded-xl shrink-0">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Open Complaints</div>
            <div className="text-xl font-black text-slate-800 mt-0.5">{openComplaints}</div>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-slate-200 mb-6 font-semibold text-sm">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-4 border-b-2 transition ${
            activeTab === 'orders' ? 'border-primary-600 text-primary-700' : 'border-transparent text-slate-500'
          }`}
        >
          DTC Orders Logs ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('services')}
          className={`pb-3 px-4 border-b-2 transition ${
            activeTab === 'services' ? 'border-secondary-500 text-secondary-650' : 'border-transparent text-slate-500'
          }`}
        >
          CVR Solar Quote Inquiries ({serviceRequests.length})
        </button>
        <button
          onClick={() => setActiveTab('complaints')}
          className={`pb-3 px-4 border-b-2 transition ${
            activeTab === 'complaints' ? 'border-purple-500 text-purple-700' : 'border-transparent text-slate-500'
          }`}
        >
          Customer Complaints ({complaints.length})
        </button>
      </div>

      {/* 1. ORDERS LOGS PANEL */}
      {activeTab === 'orders' && (
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-400 font-bold uppercase">
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Delivery Area</th>
                  <th className="p-4 text-center">B2B GSTIN</th>
                  <th className="p-4 text-center">Payment Status</th>
                  <th className="p-4 text-center">Shipping Stepper</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/50">
                    <td className="p-4 font-mono font-bold text-slate-800">{o.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-slate-800">{o.customerName}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{o.customerPhone} | {o.customerEmail || 'No email'}</div>
                    </td>
                    <td className="p-4 max-w-xs truncate" title={o.address}>
                      {o.address}
                    </td>
                    <td className="p-4 text-center">
                      {o.gstClaimed ? (
                        <span className="bg-primary-50 text-primary-700 px-2 py-0.5 rounded text-[9px] font-bold block w-max mx-auto font-mono">
                          {o.gstNumber}
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[10px]">-</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <select
                        value={o.paymentStatus}
                        onChange={(e) => updatePaymentStatus(o.id, e.target.value)}
                        className={`text-[10px] font-bold border rounded px-1.5 py-0.5 outline-none font-mono ${
                          o.paymentStatus === 'SUCCESS' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="SUCCESS">SUCCESS</option>
                        <option value="FAILED">FAILED</option>
                      </select>
                    </td>
                    <td className="p-4 text-center">
                      <select
                        value={o.orderStatus}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className="text-[10px] font-bold border border-slate-200 rounded bg-slate-50 px-1.5 py-0.5 outline-none"
                      >
                        <option value="PLACED">PLACED</option>
                        <option value="PACKED">PACKED</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. CVR SOLAR INQUIRIES PANEL */}
      {activeTab === 'services' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Requests list table */}
          <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-400 font-bold uppercase">
                    <th className="p-4">Requester</th>
                    <th className="p-4">Pincode</th>
                    <th className="p-4">Service Type</th>
                    <th className="p-4 text-center">Sales Status</th>
                    <th className="p-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {serviceRequests.map((s) => (
                    <tr key={s.id} className={`hover:bg-slate-50/50 ${selectedRequest?.id === s.id ? 'bg-secondary-50/10' : ''}`}>
                      <td className="p-4">
                        <div className="font-bold text-slate-800">{s.name}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{s.phone}</div>
                      </td>
                      <td className="p-4 font-mono font-semibold text-slate-600">{s.pincode}</td>
                      <td className="p-4 font-semibold text-slate-700 capitalize">
                        {s.serviceType.replace('-', ' ')}
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-wider font-mono ${
                          s.status === 'NEW' ? 'bg-amber-100 text-amber-800' :
                          s.status === 'CONTACTED' ? 'bg-blue-100 text-blue-800' :
                          s.status === 'QUOTED' ? 'bg-purple-100 text-purple-800' :
                          'bg-emerald-100 text-emerald-800'
                        }`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => setSelectedRequest(s)}
                          className="text-slate-500 hover:text-secondary-500 p-1 rounded transition"
                          title="View Site details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Selected Request details card */}
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm self-start space-y-4">
            <h3 className="font-extrabold text-sm text-slate-800 border-b border-slate-50 pb-2">Site Inquiry Details</h3>
            
            {selectedRequest ? (
              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Request reference ID</span>
                  <div className="font-mono text-[10px] text-slate-800 break-all select-all font-semibold mt-0.5 bg-slate-50 p-1.5 rounded border border-slate-100">
                    {selectedRequest.id}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Preferred Date</span>
                    <div className="font-bold text-slate-700 mt-0.5">
                      {selectedRequest.preferredDate ? new Date(selectedRequest.preferredDate).toLocaleDateString() : 'Immediate'}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Budget Limit</span>
                    <div className="font-bold text-slate-700 mt-0.5">{selectedRequest.budgetRange}</div>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Property details & Site spec</span>
                  <p className="text-slate-600 leading-relaxed font-semibold mt-1 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    {selectedRequest.propertyDetails}
                  </p>
                </div>

                {/* Sales logs update stepper */}
                <div className="border-t border-slate-100 pt-4 space-y-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Update Sales Status</span>
                  
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                    <button
                      onClick={() => updateServiceStatus(selectedRequest.id, 'CONTACTED')}
                      className={`py-1.5 rounded transition ${selectedRequest.status === 'CONTACTED' ? 'bg-blue-600 text-white' : 'bg-slate-50 border border-slate-200 text-slate-600'}`}
                    >
                      Mark Contacted
                    </button>
                    <button
                      onClick={() => updateServiceStatus(selectedRequest.id, 'QUOTED')}
                      className={`py-1.5 rounded transition ${selectedRequest.status === 'QUOTED' ? 'bg-purple-600 text-white' : 'bg-slate-50 border border-slate-200 text-slate-600'}`}
                    >
                      Mark Quoted
                    </button>
                  </div>
                  
                  <button
                    onClick={() => updateServiceStatus(selectedRequest.id, 'CONVERTED')}
                    className={`w-full py-2 rounded text-[10px] font-extrabold flex items-center justify-center gap-1.5 transition ${
                      selectedRequest.status === 'CONVERTED' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700 border border-emerald-250 hover:bg-emerald-100'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Convert to Customer
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic text-center py-6">Select a request from the table to view site layout parameters and update sales tracking status.</p>
            )}
          </div>
        </div>
      )}

      {/* 3. CUSTOMER COMPLAINTS PANEL */}
      {activeTab === 'complaints' && (
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-400 font-bold uppercase">
                  <th className="p-4">Ticket ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Issue Type</th>
                  <th className="p-4">Description</th>
                  <th className="p-4">Order Ref</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-center">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {complaints.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50">
                    <td className="p-4 font-mono font-bold text-slate-800">{c.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-slate-800">{c.customerName}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{c.phone} | {c.email || 'No email'}</div>
                    </td>
                    <td className="p-4 font-semibold text-slate-700 capitalize">{c.issueType?.replace('-', ' ') || '-'}</td>
                    <td className="p-4 max-w-xs truncate text-slate-600" title={c.description}>{c.description}</td>
                    <td className="p-4 font-mono text-[10px] text-slate-500">{c.orderId || '-'}</td>
                    <td className="p-4 text-center">
                      <select
                        value={c.status}
                        onChange={(e) => updateComplaintStatus(c.id, e.target.value)}
                        className={`text-[10px] font-bold border rounded px-1.5 py-0.5 outline-none font-mono ${
                          c.status === 'RESOLVED' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          c.status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        <option value="OPEN">OPEN</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="RESOLVED">RESOLVED</option>
                      </select>
                    </td>
                    <td className="p-4 text-center text-[10px] text-slate-400">{new Date(c.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
