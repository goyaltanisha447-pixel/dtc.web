import React, { useState } from 'react';
import {
  ArrowLeft,
  Send,
  Search,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Headphones,
} from 'lucide-react';
import Logo from '../components/Logo';

export default function Support({ setCurrentPage }) {
  const [activeTab, setActiveTab] = useState('file'); // 'file' | 'track'

  // ── File a Complaint state ──
  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    email: '',
    orderId: '',
    issueType: '',
    description: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null); // { id, status }
  const [submitError, setSubmitError] = useState('');

  // ── Track Complaint state ──
  const [ticketId, setTicketId] = useState('');
  const [tracking, setTracking] = useState(false);
  const [trackResult, setTrackResult] = useState(null);
  const [trackError, setTrackError] = useState('');

  // ── Helpers ──
  const issueTypes = [
    'Product Quality',
    'Delivery Issue',
    'Wrong Item',
    'Payment Problem',
    'Installation Service',
    'Other',
  ];

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!form.customerName.trim()) errors.customerName = 'Name is required';
    if (!form.phone.trim()) errors.phone = 'Phone number is required';
    if (!form.issueType) errors.issueType = 'Please select an issue type';
    if (!form.description.trim()) errors.description = 'Description is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitComplaint = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    setSubmitError('');
    setSubmitResult(null);

    try {
      const res = await fetch('http://localhost:5000/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Failed to submit complaint');

      const data = await res.json();
      setSubmitResult({ id: data.id || data.complaintId, status: data.status || 'OPEN' });
      setForm({ customerName: '', phone: '', email: '', orderId: '', issueType: '', description: '' });
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrackComplaint = async (e) => {
    e.preventDefault();
    if (!ticketId.trim()) return;

    setTracking(true);
    setTrackError('');
    setTrackResult(null);

    try {
      const res = await fetch(`http://localhost:5000/api/complaints/${ticketId}`);
      if (!res.ok) throw new Error('Complaint not found');

      const data = await res.json();
      setTrackResult(data);
    } catch (err) {
      setTrackError(err.message || 'Unable to find that ticket. Please check the ID.');
    } finally {
      setTracking(false);
    }
  };

  const statusBadge = (status) => {
    const map = {
      OPEN: 'bg-amber-100 text-amber-700 ring-amber-300',
      IN_PROGRESS: 'bg-blue-100 text-blue-700 ring-blue-300',
      RESOLVED: 'bg-emerald-100 text-emerald-700 ring-emerald-300',
    };
    return map[status] || 'bg-slate-100 text-slate-600 ring-slate-300';
  };

  // ── Shared input classes ──
  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200';

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50/30">
      {/* ── Top bar ── */}
      <div className="sticky top-0 z-30 backdrop-blur-md bg-white/70 border-b border-slate-100">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <button
            onClick={() => setCurrentPage('back')}
            className="flex items-center justify-center rounded-xl p-2 text-slate-500 transition hover:bg-primary-50 hover:text-primary-600"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold text-slate-800">Support</h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-20 pt-8">
        {/* ── Hero section ── */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="relative mb-5">
            {/* decorative ring */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-primary-200 to-secondary-200 opacity-40 blur-lg animate-pulse" />
            <div className="relative rounded-full bg-white p-3 shadow-md ring-1 ring-slate-100">
              <Logo className="w-28 h-28" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Customer Care Center
          </h2>
          <p className="mt-2 max-w-md text-sm text-slate-500 leading-relaxed">
            We're here to help! File a new complaint or track an existing one —
            our team typically responds within 24 hours.
          </p>

          {/* quick-info pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 ring-1 ring-primary-200">
              <Headphones className="h-3.5 w-3.5" /> 24 / 7 Support
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" /> Quick Resolution
            </span>
          </div>
        </div>

        {/* ── Tab switcher ── */}
        <div className="mb-8 flex items-center justify-center">
          <div className="inline-flex rounded-2xl bg-slate-100/80 p-1 ring-1 ring-slate-200/60">
            <button
              onClick={() => { setActiveTab('file'); setSubmitResult(null); setSubmitError(''); }}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                activeTab === 'file'
                  ? 'bg-white text-primary-700 shadow-sm ring-1 ring-slate-200'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              File a Complaint
            </button>
            <button
              onClick={() => { setActiveTab('track'); setTrackResult(null); setTrackError(''); }}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                activeTab === 'track'
                  ? 'bg-white text-primary-700 shadow-sm ring-1 ring-slate-200'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Search className="h-4 w-4" />
              Track Complaint
            </button>
          </div>
        </div>

        {/* ════════════════════════════════════════════
            FILE A COMPLAINT
        ════════════════════════════════════════════ */}
        {activeTab === 'file' && (
          <div className="rounded-3xl border border-slate-100 bg-white/60 backdrop-blur-lg shadow-sm p-6 sm:p-8 transition-all duration-300 animate-in fade-in">
            {/* ── Success card ── */}
            {submitResult ? (
              <div className="flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 p-8 text-center ring-1 ring-emerald-200">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-emerald-800">
                  Complaint Submitted!
                </h3>
                <p className="text-sm text-emerald-600">
                  Your complaint has been registered successfully.
                </p>
                <div className="mt-2 rounded-xl bg-white px-6 py-4 shadow-sm ring-1 ring-emerald-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                    Ticket ID
                  </p>
                  <p className="text-lg font-bold text-primary-700 tracking-wide">
                    {submitResult.id}
                  </p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold ring-1 ${statusBadge(
                      submitResult.status
                    )}`}
                  >
                    {submitResult.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Save this ID to track your complaint later.
                </p>
                <button
                  onClick={() => setSubmitResult(null)}
                  className="mt-3 rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-medium text-white shadow transition hover:bg-primary-700 active:scale-95"
                >
                  File Another Complaint
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitComplaint} className="space-y-5">
                {submitError && (
                  <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 ring-1 ring-red-200">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {submitError}
                  </div>
                )}

                {/* Row 1: Name + Phone */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-600">
                      Customer Name <span className="text-secondary-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="customerName"
                      value={form.customerName}
                      onChange={handleFormChange}
                      placeholder="Your full name"
                      className={`${inputClass} ${formErrors.customerName ? 'border-red-300 ring-red-100' : ''}`}
                    />
                    {formErrors.customerName && (
                      <p className="mt-1 text-xs text-red-500">{formErrors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-600">
                      Phone <span className="text-secondary-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleFormChange}
                      placeholder="e.g. +91 98765 43210"
                      className={`${inputClass} ${formErrors.phone ? 'border-red-300 ring-red-100' : ''}`}
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-xs text-red-500">{formErrors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email + Order ID */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-600">
                      Email <span className="text-slate-300">(optional)</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleFormChange}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-600">
                      Order ID <span className="text-slate-300">(optional)</span>
                    </label>
                    <input
                      type="text"
                      name="orderId"
                      value={form.orderId}
                      onChange={handleFormChange}
                      placeholder="e.g. ORD-789012"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Issue Type */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">
                    Issue Type <span className="text-secondary-500">*</span>
                  </label>
                  <select
                    name="issueType"
                    value={form.issueType}
                    onChange={handleFormChange}
                    className={`${inputClass} ${formErrors.issueType ? 'border-red-300 ring-red-100' : ''} ${
                      !form.issueType ? 'text-slate-400' : ''
                    }`}
                  >
                    <option value="" disabled>
                      Select an issue type
                    </option>
                    {issueTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {formErrors.issueType && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.issueType}</p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600">
                    Description <span className="text-secondary-500">*</span>
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleFormChange}
                    rows={4}
                    placeholder="Please describe your issue in detail…"
                    className={`${inputClass} resize-none ${formErrors.description ? 'border-red-300 ring-red-100' : ''}`}
                  />
                  {formErrors.description && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.description}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-primary-200 transition-all duration-200 hover:shadow-lg hover:shadow-primary-300 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Complaint
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        )}

        {/* ════════════════════════════════════════════
            TRACK COMPLAINT
        ════════════════════════════════════════════ */}
        {activeTab === 'track' && (
          <div className="rounded-3xl border border-slate-100 bg-white/60 backdrop-blur-lg shadow-sm p-6 sm:p-8 transition-all duration-300 animate-in fade-in">
            <form onSubmit={handleTrackComplaint} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-600">
                  Ticket ID
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={ticketId}
                    onChange={(e) => { setTicketId(e.target.value); setTrackError(''); }}
                    placeholder="e.g. COM-123456"
                    className={`${inputClass} flex-1`}
                  />
                  <button
                    type="submit"
                    disabled={tracking || !ticketId.trim()}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary-200 transition-all duration-200 hover:shadow-lg hover:shadow-primary-300 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {tracking ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                      <Search className="h-4 w-4" />
                    )}
                    Track
                  </button>
                </div>
              </div>
            </form>

            {/* Error */}
            {trackError && (
              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-red-50 px-5 py-4 text-sm text-red-600 ring-1 ring-red-200">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <div>
                  <p className="font-medium">Ticket not found</p>
                  <p className="mt-0.5 text-xs text-red-400">
                    {trackError}
                  </p>
                </div>
              </div>
            )}

            {/* Result card */}
            {trackResult && (
              <div className="mt-6 space-y-4 rounded-2xl bg-gradient-to-br from-slate-50 to-primary-50/40 p-6 ring-1 ring-slate-200/70">
                {/* Header row */}
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">Ticket ID</p>
                    <p className="text-base font-bold text-primary-700 tracking-wide">
                      {trackResult.id || trackResult.complaintId}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusBadge(
                      trackResult.status
                    )}`}
                  >
                    {trackResult.status?.replace('_', ' ')}
                  </span>
                </div>

                <hr className="border-slate-200" />

                {/* Details grid */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-400">Customer Name</p>
                    <p className="text-sm font-medium text-slate-700">
                      {trackResult.customerName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Issue Type</p>
                    <p className="text-sm font-medium text-slate-700">
                      {trackResult.issueType}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-slate-400 mb-1">Description</p>
                  <p className="text-sm leading-relaxed text-slate-600 rounded-xl bg-white/80 p-3 ring-1 ring-slate-100">
                    {trackResult.description}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Created At</p>
                  <p className="text-sm font-medium text-slate-600">
                    {trackResult.createdAt
                      ? new Date(trackResult.createdAt).toLocaleString('en-IN', {
                          dateStyle: 'long',
                          timeStyle: 'short',
                        })
                      : '—'}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
