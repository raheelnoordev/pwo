import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { CreditCard, Loader2, ShieldAlert, XCircle } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const TEST_CARD = '4242424242424242';

function digitsOnly(value) {
  return String(value || '').replace(/\D/g, '');
}

function formatCardNumber(value) {
  return digitsOnly(value).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
}

export default function PaymentDemo() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderRef = searchParams.get('order');

  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [cardNumber, setCardNumber] = useState('');

  useEffect(() => {
    if (!orderRef) {
      setLoading(false);
      setError('Missing order reference.');
      return;
    }

    const fetchStatus = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/donations/status/${orderRef}`);
        const data = await res.json();
        if (!res.ok || !data.success) {
          setError(data.message || 'Donation record not found.');
          return;
        }
        if (data.data.paymentGateway !== 'demo') {
          setError('This order is not a test payment.');
          return;
        }
        if (data.data.paymentStatus !== 'Pending') {
          setError(`This test payment is already ${data.data.paymentStatus.toLowerCase()}.`);
          return;
        }
        setDonation(data.data);
      } catch (err) {
        console.error('Failed to load demo checkout:', err);
        setError('Could not load this test checkout. Please try again from the donate form.');
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, [orderRef]);

  const completePayment = async (outcome) => {
    setError('');

    if (outcome === 'success' && digitsOnly(cardNumber) !== TEST_CARD) {
      setError('Use test card 4242 4242 4242 4242 to complete a successful demo payment.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/payment/demo/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderReference: orderRef, outcome }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || 'Could not complete the test payment.');
        setSubmitting(false);
        return;
      }

      const path = outcome === 'success' ? '/payment-success' : '/payment-failed';
      navigate(`${path}?order=${encodeURIComponent(orderRef)}`);
    } catch (err) {
      console.error('Demo complete error:', err);
      setError('Connection to payment server failed. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        <div className="bg-amber-50 border-b border-amber-100 px-6 py-4 flex items-start gap-3">
          <ShieldAlert className="text-amber-600 shrink-0 mt-0.5" size={20} />
          <p className="text-xs text-amber-800 leading-relaxed">
            <strong>Test payment — no real money is charged.</strong> This page mirrors a hosted checkout so you can learn the PayFast flow before merchant keys are added.
          </p>
        </div>

        <div className="p-8">
          {loading && (
            <div className="flex items-center justify-center gap-2 text-sm text-slate-500 py-10">
              <Loader2 size={18} className="animate-spin" />
              Loading test checkout...
            </div>
          )}

          {!loading && error && !donation && (
            <div className="text-center py-6">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <XCircle className="text-brand-red" size={28} />
              </div>
              <p className="text-sm text-slate-600">{error}</p>
              <Link
                to="/donate"
                className="inline-block mt-6 bg-brand-green hover:bg-brand-green-dark text-white font-bold px-6 py-3 rounded-xl text-xs"
              >
                Back to Donate
              </Link>
            </div>
          )}

          {donation && (
            <>
              <h1 className="text-xl font-extrabold text-slate-800 uppercase text-center">Demo Checkout</h1>
              <p className="text-xs text-slate-500 text-center mt-2">People Welfare Organization</p>

              <div className="mt-6 bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs space-y-2">
                <p><strong>Reference:</strong> {donation.orderReference}</p>
                <p><strong>Donor:</strong> {donation.donorName}</p>
                <p><strong>Amount:</strong> PKR {parseFloat(donation.amount).toLocaleString()}</p>
                <p><strong>Type:</strong> {donation.donationType}</p>
              </div>

              <label className="block mt-6 text-xs font-bold text-slate-700">Test card number</label>
              <div className="relative mt-1.5">
                <CreditCard size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  placeholder="4242 4242 4242 4242"
                  inputMode="numeric"
                  autoComplete="off"
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-mono focus:outline-none focus:border-brand-green"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1.5">Use 4242 4242 4242 4242 for a successful test. Any other number is declined.</p>

              {error && donation && (
                <div className="mt-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl px-4 py-3">
                  {error}
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => completePayment('success')}
                  className="w-full bg-brand-green hover:bg-brand-green-dark disabled:opacity-60 text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2"
                >
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <CreditCard size={16} />}
                  Pay successfully
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => completePayment('cancel')}
                  className="w-full border border-slate-200 hover:bg-slate-50 disabled:opacity-60 text-slate-700 font-bold py-3.5 rounded-xl text-sm"
                >
                  Cancel payment
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
