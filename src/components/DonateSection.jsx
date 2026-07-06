import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Landmark, HelpCircle } from 'lucide-react';

export default function DonateSection() {
  const [selectedAmount, setSelectedAmount] = useState('5000');
  const [customAmount, setCustomAmount] = useState('');
  const navigate = useNavigate();

  const handlePresetSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
    setSelectedAmount('');
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    const finalAmount = customAmount || selectedAmount;
    // Redirect to ways-to-donate with amount state
    navigate('/ways-to-donate', { state: { amount: finalAmount } });
  };

  return (
    <section className="py-16 bg-slate-50 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">

          {/* Highlight Left Block */}
          <div className="lg:col-span-5 bg-gradient-to-br from-brand-green to-brand-green-dark p-8 md:p-10 text-white flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-white/10">
                Together We Serve
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold mt-4 mb-4 leading-tight uppercase">
                Single Donation, Multiple Impacts
              </h3>
              <p className="text-slate-200 text-xs md:text-sm leading-relaxed mb-6">
                Your general donations support PWO’s immediate projects on the ground—To transform lives and build resilient communities through
                compassionate action, sustainable development, and equal
                opportunities for all.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-xs font-bold text-emerald-300">
                <Landmark size={16} />
                <span>100% Transparency Audited Organization</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold text-emerald-300">
                <HelpCircle size={16} />
                <span>Government Regulatery Compliance</span>
              </div>
            </div>
          </div>

          {/* Quick Form Right Block */}
          <form onSubmit={handleDonateSubmit} className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between">
            <div>
              <h4 className="text-slate-800 font-extrabold text-lg mb-2">
                Make an Immediate Contribution
              </h4>
              <p className="text-slate-500 text-xs mb-6">
                Select an amount to sponsor a campaign or enter a custom sum.
              </p>

              {/* Preset buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {['1000', '2000', '5000', '10000'].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handlePresetSelect(amt)}
                    className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all text-center ${selectedAmount === amt
                      ? 'bg-brand-green border-brand-green text-white shadow-md shadow-brand-green/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                  >
                    PKR {parseInt(amt).toLocaleString()}
                  </button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="relative mb-6">
                <span className="absolute left-4 top-3.5 text-xs font-bold text-slate-400">
                  PKR
                </span>
                <input
                  type="number"
                  placeholder="Enter custom donation amount"
                  value={customAmount}
                  onChange={handleCustomChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green transition-all"
                  min="100"
                />
              </div>
            </div>

            {/* Submit Trigger */}
            <button
              type="submit"
              className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-brand-red/20 hover:shadow-brand-red/35 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Heart size={16} fill="currentColor" />
              <span>PROCEED TO DONATE NOW</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
