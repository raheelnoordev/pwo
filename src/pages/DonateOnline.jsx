import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, CreditCard, ShieldCheck, Loader2, Copy, CheckCircle, Landmark, AlertTriangle } from 'lucide-react';
import { redirectToPaymentCheckout } from '../utils/paymentCheckout';
import { donationBanks } from '../data/donationBanks';
import RecaptchaField from '../components/RecaptchaField';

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

const PAYMENT_METHODS = [
  { value: 'demo', label: 'Test Payment (Demo)' },
  { value: 'payfast', label: 'PayFast' },
  { value: 'allied-bank', label: 'Allied Bank' },
  { value: 'easypaisa', label: 'EasyPaisa' },
];

const BANK_METHOD_IDS = {
  'allied-bank': 'allied-bank',
  easypaisa: 'easypaisa',
};

function isBankMethod(method) {
  return method === 'allied-bank' || method === 'easypaisa';
}

function isAccountPending(value) {
  return !value || String(value).trim().toLowerCase() === 'pending';
}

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
    paymentMethod: 'demo',
  });
  const [selectedPreset, setSelectedPreset] = useState(
    PRESET_AMOUNTS.includes(prefillAmount) ? prefillAmount : ''
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [captchaToken, setCaptchaToken] = useState('');
  const recaptchaRef = useRef(null);
  const [gatewayConfig, setGatewayConfig] = useState({
    demoEnabled: true,
    payfastConfigured: false,
    recaptchaSiteKey: '',
  });

  const finalAmount = form.customAmount || selectedPreset || form.amount;
  const selectedBank = isBankMethod(form.paymentMethod)
    ? donationBanks.find((bank) => bank.id === BANK_METHOD_IDS[form.paymentMethod])
    : null;
  const bankAccountReady = selectedBank && !isAccountPending(selectedBank.accountNumber);

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/donations/config`);
        const data = await res.json();
        if (res.ok && data.success) {
          const nextConfig = {
            demoEnabled: Boolean(data.data.demoEnabled),
            payfastConfigured: Boolean(data.data.payfastConfigured),
            recaptchaSiteKey: String(data.data.recaptchaSiteKey || ''),
          };
          setGatewayConfig(nextConfig);
          setForm((prev) => {
            if (prev.paymentMethod === 'demo' && !nextConfig.demoEnabled) {
              return { ...prev, paymentMethod: nextConfig.payfastConfigured ? 'payfast' : 'allied-bank' };
            }
            return prev;
          });
        }
      } catch (err) {
        console.error('Failed to load payment config:', err);
      }
    };
    loadConfig();
  }, []);

  const handlePreset = (amt) => {
    setSelectedPreset(amt);
    setForm((prev) => ({ ...prev, customAmount: '', amount: amt }));
  };

  const handleCopyText = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isBankMethod(form.paymentMethod)) {
      return;
    }

    if (!captchaToken) {
      setError('Please complete the CAPTCHA before submitting.');
      return;
    }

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
          paymentMethod: form.paymentMethod,
          captchaToken,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.message || 'Unable to start payment. Please try again.');
        recaptchaRef.current?.reset();
        setLoading(false);
        return;
      }

      if (data.data.checkoutMethod === 'GET' || data.data.paymentGateway === 'demo') {
        window.location.assign(data.data.checkoutUrl);
        return;
      }

      redirectToPaymentCheckout({
        checkoutUrl: data.data.checkoutUrl,
        checkoutFields: data.data.checkoutFields,
      });
    } catch (err) {
      console.error('Donation checkout error:', err);
      setError('Connection to payment server failed. Please check your internet and try again.');
      recaptchaRef.current?.reset();
      setLoading(false);
    }
  };

  const submitLabel = () => {
    if (loading) {
      return form.paymentMethod === 'demo' ? 'Redirecting to test checkout...' : 'Redirecting to PayFast...';
    }
    const amountLabel = finalAmount ? parseInt(finalAmount).toLocaleString() : '0';
    if (form.paymentMethod === 'demo') return `Pay PKR ${amountLabel} with Test Checkout`;
    return `Donate PKR ${amountLabel} Securely`;
  };

  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Donate Online</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Choose a payment method. Test Payment lets you walk through the checkout flow. PayFast will go live when merchant keys are added. Allied Bank and EasyPaisa are bank/wallet transfers.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            <div className="bg-emerald-50 border-b border-emerald-100 px-6 py-4 flex items-center gap-3">
              <ShieldCheck className="text-brand-green shrink-0" size={22} />
              <p className="text-xs text-slate-600 leading-relaxed">
                {form.paymentMethod === 'demo' && (
                  <>
                    <strong>Test Payment</strong> is a practice checkout. No real money is charged.
                  </>
                )}
                {form.paymentMethod === 'payfast' && (
                  <>
                    {gatewayConfig.payfastConfigured
                      ? <>Payments are processed securely through <strong>PayFast</strong>. PWO does not store your card details.</>
                      : <>PayFast card checkout will work after merchant credentials are added on the server. Until then, use Test Payment to try the flow.</>}
                  </>
                )}
                {isBankMethod(form.paymentMethod) && (
                  <>
                    Allied Bank and EasyPaisa are not connected as online checkouts. Use the account details below to transfer, or pick Test Payment to try the online flow.
                  </>
                )}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 flex flex-col gap-5">
              <div>
                <h2 className="text-lg font-extrabold text-slate-800 mb-1">Your Donation Details</h2>
                <p className="text-xs text-slate-500">All fields marked with * are required.</p>
              </div>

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
                <label className="text-xs font-bold text-slate-700">Payment Method *</label>
                <select
                  required
                  value={form.paymentMethod}
                  onChange={(e) => {
                    setError('');
                    setForm({ ...form, paymentMethod: e.target.value });
                  }}
                  className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green bg-white"
                >
                  {PAYMENT_METHODS.filter((method) => method.value !== 'demo' || gatewayConfig.demoEnabled).map((method) => (
                    <option key={method.value} value={method.value}>{method.label}</option>
                  ))}
                </select>
              </div>

              {form.paymentMethod === 'payfast' && !gatewayConfig.payfastConfigured && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl px-4 py-3 flex gap-2">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                  <p>
                    PayFast is not connected until the client adds merchant keys. Choose <strong>Test Payment (Demo)</strong> to understand the online checkout flow.
                  </p>
                </div>
              )}

              {selectedBank && (
                <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50">
                  <div className="flex items-start gap-3 mb-3">
                    <Landmark size={18} className="text-brand-green shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
                        {selectedBank.bankName}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        Online checkout with {selectedBank.bankName} is not connected yet. You can transfer to this account, or use Test Payment to try the online flow.
                      </p>
                    </div>
                  </div>

                  {bankAccountReady ? (
                    <div className="bg-white rounded-xl border border-slate-100 p-4 space-y-3">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Account Title</span>
                        <strong className="text-slate-800 text-sm">{selectedBank.accountTitle}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Account Number</span>
                        <div className="flex items-center justify-between gap-2 mt-0.5">
                          <strong className="text-brand-green font-mono text-sm">{selectedBank.accountNumber}</strong>
                          <button
                            type="button"
                            onClick={() => handleCopyText(selectedBank.accountNumber, `${selectedBank.id}-num`)}
                            className="text-slate-400 hover:text-brand-green p-1 hover:bg-slate-100 rounded-lg transition-all"
                            title="Copy Account Number"
                          >
                            {copiedId === `${selectedBank.id}-num` ? <CheckCircle size={14} className="text-emerald-500" /> : <Copy size={14} />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">IBAN Number</span>
                        <div className="flex items-center justify-between gap-2 mt-0.5">
                          <strong className="text-slate-800 font-mono text-xs">{selectedBank.iban}</strong>
                          <button
                            type="button"
                            onClick={() => handleCopyText(selectedBank.iban, `${selectedBank.id}-iban`)}
                            className="text-slate-400 hover:text-brand-green p-1 hover:bg-slate-100 rounded-lg transition-all"
                            title="Copy IBAN"
                          >
                            {copiedId === `${selectedBank.id}-iban` ? <CheckCircle size={14} className="text-emerald-500" /> : <Copy size={14} />}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl px-4 py-3">
                      Account details for {selectedBank.bankName} are not published yet. Please use EasyPaisa, another bank on{' '}
                      <Link to="/ways-to-donate" className="font-bold underline">Ways to Donate</Link>, or Test Payment to try the online flow.
                    </div>
                  )}

                  <Link
                    to="/ways-to-donate"
                    className="inline-block mt-3 text-[11px] font-bold text-brand-green hover:underline"
                  >
                    See all bank accounts
                  </Link>
                </div>
              )}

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

              {!isBankMethod(form.paymentMethod) && (
                <div className="flex flex-col gap-2">
                  {gatewayConfig.recaptchaSiteKey ? (
                    <RecaptchaField
                      ref={recaptchaRef}
                      siteKey={gatewayConfig.recaptchaSiteKey}
                      onChange={setCaptchaToken}
                    />
                  ) : (
                    <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl px-4 py-3 flex gap-2">
                      <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                      <p>
                        CAPTCHA is not configured yet. Add Google reCAPTCHA v2 keys on the server before donations can be submitted.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {!isBankMethod(form.paymentMethod) && (
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-brand-red/20 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      {submitLabel()}
                    </>
                  ) : (
                    <>
                      <CreditCard size={18} />
                      {submitLabel()}
                    </>
                  )}
                </button>
              )}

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
