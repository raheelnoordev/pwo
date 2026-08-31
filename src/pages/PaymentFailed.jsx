import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { XCircle } from 'lucide-react';

export default function PaymentFailed() {
  const [searchParams] = useSearchParams();
  const orderRef = searchParams.get('order');

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-red-100 shadow-xl p-8 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <XCircle className="text-brand-red" size={36} />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-800 uppercase">Payment Not Completed</h1>
        <p className="text-slate-500 text-sm mt-3 leading-relaxed">
          Your payment was cancelled or could not be processed. No amount has been charged.
        </p>

        {orderRef && (
          <p className="mt-4 text-xs text-slate-400 font-mono">Reference: {orderRef}</p>
        )}

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/donate"
            className="bg-brand-red hover:bg-brand-red-dark text-white font-bold px-6 py-3 rounded-xl text-xs transition-colors"
          >
            Try Again
          </Link>
          <Link
            to="/ways-to-donate"
            className="border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold px-6 py-3 rounded-xl text-xs transition-colors"
          >
            Bank Transfer Options
          </Link>
        </div>
      </div>
    </div>
  );
}
