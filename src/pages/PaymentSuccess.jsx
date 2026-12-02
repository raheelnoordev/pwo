import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle, Loader2 } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const orderRef = searchParams.get('order');
  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(Boolean(orderRef));

  useEffect(() => {
    if (!orderRef) return;

    const fetchStatus = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/donations/status/${orderRef}`);
        const data = await res.json();
        if (data.success) setDonation(data.data);
      } catch (err) {
        console.error('Failed to fetch donation status:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 4000);
    const timeout = setTimeout(() => clearInterval(interval), 30000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [orderRef]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-emerald-100 shadow-xl p-8 text-center">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-brand-green" size={36} />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-800 uppercase">Thank You!</h1>
        <p className="text-slate-500 text-sm mt-3 leading-relaxed">
          Your donation to People Welfare Organization has been received. A confirmation email will be sent to you shortly.
        </p>

        {loading && (
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
            <Loader2 size={14} className="animate-spin" />
            Confirming payment status...
          </div>
        )}

        {donation && (
          <div className="mt-6 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-left text-xs space-y-2">
            <p><strong>Reference:</strong> {donation.orderReference}</p>
            <p><strong>Amount:</strong> PKR {parseFloat(donation.amount).toLocaleString()}</p>
            <p><strong>Type:</strong> {donation.donationType}</p>
            <p><strong>Status:</strong> {donation.paymentStatus}</p>
            {donation.paymentGateway === 'demo' && (
              <p className="text-amber-700"><strong>Note:</strong> This was a test payment. No real money was charged.</p>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="bg-brand-green hover:bg-brand-green-dark text-white font-bold px-6 py-3 rounded-xl text-xs transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/ways-to-donate"
            className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold px-6 py-3 rounded-xl text-xs transition-colors"
          >
            Other Ways to Donate
          </Link>
        </div>
      </div>
    </div>
  );
}
