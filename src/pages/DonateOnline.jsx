import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Heart, CreditCard, ShieldCheck, Loader2 } from 'lucide-react';
import { redirectToPaymentCheckout } from '../utils/paymentCheckout';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const PRESET_AMOUNTS = ['1000', '2500', '5000', '10000'];

const DONATION_TYPES = [
  'General Donation',
  'Zakat',
  'Sadaqah',
  'Orphan Care',
  'Hunger Care',
  'Aqua Care',
  'Disaster Relief',
  'Community Care',
];

export default function DonateOnline() {
  const location = useLocation();
  const prefillAmount = location.state?.amount ? String(location.state.amount) : '5000';

  const [form, setForm] = useState({
    donorName: '',
    donorEmail: '',
    donorPhone: '',
    amount: prefillAmount,
    customAmount: '',
    donationType: location.state?.donationType || 'General Donation',
    message: '',
  });
  const [selectedPreset, setSelectedPreset] = useState(
    PRESET_AMOUNTS.includes(prefillAmount) ? prefillAmount : ''
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const finalAmount = form.customAmount || selectedPreset || form.amount;

  const handlePreset = (amt) => {
    setSelectedPreset(amt);
    setForm((prev) => ({ ...prev, customAmount: '', amount: amt }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/donations/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorName: form.donorName,
          donorEmail: form.donorEmail,
          donorPhone: form.donorPhone,
          amount: finalAmount,
          donationType: form.donationType,
          message: form.message,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.message || 'Unable to start payment. Please try again.');
        setLoading(false);
        return;
      }

      redirectToPaymentCheckout({
        checkoutUrl: data.data.checkoutUrl,
        checkoutFields: data.data.checkoutFields,
      });
    } catch (err) {
      console.error('Donation checkout error:', err);
      setError('Connection to payment server failed. Please check your internet and try again.');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Donate Online</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Secure online donation via PayFast. Your contribution supports welfare programs across Pakistan.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            <div className="bg-emerald-50 border-b border-emerald-100 px-6 py-4 flex items-center gap-3">
              <ShieldCheck className="text-brand-green shrink-0" size={22} />
              <p className="text-xs text-slate-600 leading-relaxed">
                Payments are processed securely through <strong>PayFast</strong>. PWO does not store your card details.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 flex flex-col gap-5">
              <div>
                <h2 className="text-lg font-extrabold text-slate-800 mb-1">Your Donation Details</h2>
                <p className="text-xs text-slate-500">All fields marked with * are required.</p>
              </div>

              {/* Amount presets */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Select Amount (PKR) *</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
                  {PRESET_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handlePreset(amt)}
                      className={`py-3 rounded-xl text-xs font-bold border transition-all ${
                        selectedPreset === amt
                          ? 'bg-brand-green border-brand-green text-white shadow-md'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {parseInt(amt).toLocaleString()}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min="100"
                  placeholder="Custom amount (min PKR 100)"
                  value={form.customAmount}
                  onChange={(e) => {
                    setSelectedPreset('');
                    setForm((prev) => ({ ...prev, customAmount: e.target.value }));
                  }}
                  className="mt-3 w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">Full Name *</label>
                  <input
                    required
                    value={form.donorName}
                    onChange={(e) => setForm({ ...form, donorName: e.target.value })}
                    className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green"
                    placeholder="Your full name"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">Phone *</label>
                  <input
                    required
                    value={form.donorPhone}
                    onChange={(e) => setForm({ ...form, donorPhone: e.target.value })}
                    className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green"
                    placeholder="03XX XXXXXXX"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700">Email *</label>
                <input
                  required
                  type="email"
                  value={form.donorEmail}
                  onChange={(e) => setForm({ ...form, donorEmail: e.target.value })}
                  className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green"
                  placeholder="you@email.com"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700">Donation Type *</label>
                <select
                  required
                  value={form.donationType}
                  onChange={(e) => setForm({ ...form, donationType: e.target.value })}
                  className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green bg-white"
                >
                  {DONATION_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700">Message (optional)</label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green resize-none"
                  placeholder="Dedicate this donation or leave a note..."
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl px-4 py-3">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-brand-red/20 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Redirecting to PayFast...
                  </>
                ) : (
                  <>
                    <CreditCard size={18} />
                    Donate PKR {finalAmount ? parseInt(finalAmount).toLocaleString() : '0'} Securely
                  </>
                )}
              </button>

              <p className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
                <Heart size={12} className="text-brand-green" />
                100% of your donation supports PWO welfare programs
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
