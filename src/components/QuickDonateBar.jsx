import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Landmark, HelpCircle, ArrowRight } from 'lucide-react';

export default function QuickDonateBar() {
  const [showBar, setShowBar] = useState(false);
  const [cause, setCause] = useState('general');
  const [amount, setAmount] = useState('');
  const [donationType, setDonationType] = useState('general');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Show bar past 350px scroll, but hide when approaching the footer at the bottom
      const footerThreshold = 450; // Approximate footer height
      const isNearBottom = (documentHeight - scrollY - windowHeight) < footerThreshold;

      if (scrollY > 350 && !isNearBottom) {
        setShowBar(true);
      } else {
        setShowBar(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    // Navigate to ways-to-donate with amount state
    navigate('/ways-to-donate', {
      state: {
        amount: amount || '5000', // Default if empty
        cause,
        donationType
      }
    });
  };

  return (
    <div
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl bg-emerald-50/95 backdrop-blur-md border border-emerald-200/60 shadow-2xl rounded-2xl md:rounded-full px-5 py-3 transition-all duration-500 ease-out pointer-events-auto ${showBar ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
        }`}
    >
      <form
        onSubmit={handleDonateSubmit}
        className="flex flex-col md:flex-row items-center justify-between gap-3 text-brand-green"
      >
        {/* Title */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="bg-brand-green text-white p-1.5 rounded-full animate-pulse">
            <Heart size={14} fill="currentColor" />
          </div>
          <span className="font-extrabold text-sm tracking-wide text-brand-green uppercase">
            Quick Donate :
          </span>
        </div>

        {/* Form Fields Wrapper */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3 w-full md:w-auto md:flex-1 md:justify-end">
          {/* Select Program */}
          <select
            value={cause}
            onChange={(e) => setCause(e.target.value)}
            className="w-full sm:w-40 bg-white border border-emerald-200/50 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:border-brand-green transition-all"
            aria-label="Select Cause"
          >
            <option value="general">General Cause</option>
            <option value="aqua-care">Aqua Care (Water)</option>
            <option value="orphan-care">Orphan Care</option>
            <option value="hunger-care">Hunger Care</option>
            <option value="disaster-relief">Disaster Relief</option>
            <option value="empowerment">Empowerment</option>
            <option value="health-care">Health Care</option>
            <option value="rights-care">Rights Care</option>
          </select>

          {/* Amount input */}
          <div className="relative w-full sm:w-36">
            <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400">
              PKR
            </span>
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-white border border-emerald-200/50 rounded-xl py-2 pl-10 pr-3 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green transition-all"
              min="10"
              aria-label="Donation Amount"
            />
          </div>

          {/* Donation Category */}
          <select
            value={donationType}
            onChange={(e) => setDonationType(e.target.value)}
            className="w-full sm:w-36 bg-white border border-emerald-200/50 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:border-brand-green transition-all"
            aria-label="Select Category"
          >
            <option value="general">General Fund</option>
            <option value="zakat">Zakat</option>
            <option value="sadaqah">Sadaqah</option>
          </select>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full sm:w-auto bg-brand-red hover:bg-brand-red-dark text-white font-extrabold text-xs px-5 py-2.5 rounded-xl md:rounded-full transition-all duration-300 flex items-center justify-center gap-1.5 shadow-md shadow-brand-red/20 hover:shadow-brand-red/35 hover:-translate-y-0.5"
          >
            <span>DONATE</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </form>
    </div>
  );
}
