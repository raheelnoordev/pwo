import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, ArrowRight, HelpCircle, AlertCircle, Heart } from 'lucide-react';

export default function ZakatCalculator() {
  const navigate = useNavigate();

  // Asset states
  const [cash, setCash] = useState('');
  const [goldWeight, setGoldWeight] = useState('');
  const [goldPrice, setGoldPrice] = useState('22000'); // PKR per gram default
  const [silverWeight, setSilverWeight] = useState('');
  const [silverPrice, setSilverPrice] = useState('250');   // PKR per gram default
  const [investments, setInvestments] = useState('');
  const [businessAssets, setBusinessAssets] = useState('');

  // Liability states
  const [debts, setDebts] = useState('');
  const [expenses, setExpenses] = useState('');

  // Calculation states
  const [totalAssets, setTotalAssets] = useState(0);
  const [totalLiabilities, setTotalLiabilities] = useState(0);
  const [netWealth, setNetWealth] = useState(0);
  const [nisabThreshold, setNisabThreshold] = useState(0);
  const [zakatPayable, setZakatPayable] = useState(0);
  const [isEligible, setIsEligible] = useState(false);

  // Recalculate values whenever inputs change
  useEffect(() => {
    const numCash = parseFloat(cash) || 0;
    const numGoldWeight = parseFloat(goldWeight) || 0;
    const numGoldPrice = parseFloat(goldPrice) || 0;
    const numSilverWeight = parseFloat(silverWeight) || 0;
    const numSilverPrice = parseFloat(silverPrice) || 0;
    const numInvestments = parseFloat(investments) || 0;
    const numBusinessAssets = parseFloat(businessAssets) || 0;

    const numDebts = parseFloat(debts) || 0;
    const numExpenses = parseFloat(expenses) || 0;

    // Assets sum
    const goldValue = numGoldWeight * numGoldPrice;
    const silverValue = numSilverWeight * numSilverPrice;
    const assetsSum = numCash + goldValue + silverValue + numInvestments + numBusinessAssets;
    setTotalAssets(assetsSum);

    // Liabilities sum
    const liabilitiesSum = numDebts + numExpenses;
    setTotalLiabilities(liabilitiesSum);

    // Net wealth
    const wealth = Math.max(0, assetsSum - liabilitiesSum);
    setNetWealth(wealth);

    // Nisab Threshold calculation based on Silver Nisab (52.5 tolas = 612.36 grams of silver)
    const calculatedNisab = 612.36 * numSilverPrice;
    setNisabThreshold(calculatedNisab);

    // Eligibility check
    const eligible = wealth >= calculatedNisab;
    setIsEligible(eligible);

    // Zakat payable (2.5% of net wealth if eligible)
    if (eligible) {
      setZakatPayable(Math.round(wealth * 0.025));
    } else {
      setZakatPayable(0);
    }
  }, [cash, goldWeight, goldPrice, silverWeight, silverPrice, investments, businessAssets, debts, expenses]);

  const handleDonateZakat = () => {
    // Navigate with state
    navigate('/ways-to-donate', { state: { amount: zakatPayable > 0 ? zakatPayable.toString() : '5000' } });
  };

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full border border-white/10 text-xs font-bold mb-4 uppercase tracking-wider">
            <Calculator size={14} />
            <span>Fulfill Your Religious Obligation</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Zakat Calculator</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Calculate your Zakat liability accurately using current silver Nisab thresholds and direct asset valuations.
          </p>
        </div>
      </section>

      {/* Main content grid */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Input Form Column (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-slate-150 shadow-sm flex flex-col gap-6">
              <div>
                <h2 className="text-lg font-extrabold text-slate-800 uppercase tracking-tight">Your Assets & Wealth</h2>
                <p className="text-slate-500 text-[11px] mt-0.5">Enter the values of assets owned for a complete lunar year.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Cash in Bank */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="cash" className="text-xs font-bold text-slate-600 uppercase">Cash (In hand & Bank)</label>
                  <input
                    type="number"
                    id="cash"
                    placeholder="Enter cash amount"
                    value={cash}
                    onChange={(e) => setCash(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green"
                  />
                </div>

                {/* Investment Value */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="investments" className="text-xs font-bold text-slate-600 uppercase">Shares & Investments</label>
                  <input
                    type="number"
                    id="investments"
                    placeholder="Enter shares value"
                    value={investments}
                    onChange={(e) => setInvestments(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green"
                  />
                </div>

                {/* Gold Weight */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="goldWeight" className="text-xs font-bold text-slate-600 uppercase">Gold Weight (Grams)</label>
                  <input
                    type="number"
                    id="goldWeight"
                    placeholder="e.g. 87.48"
                    value={goldWeight}
                    onChange={(e) => setGoldWeight(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green"
                  />
                </div>

                {/* Gold Price Helper */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="goldPrice" className="text-xs font-bold text-slate-600 uppercase">Gold Price (PKR/Gram)</label>
                  <input
                    type="number"
                    id="goldPrice"
                    value={goldPrice}
                    onChange={(e) => setGoldPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green"
                  />
                </div>

                {/* Silver Weight */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="silverWeight" className="text-xs font-bold text-slate-600 uppercase">Silver Weight (Grams)</label>
                  <input
                    type="number"
                    id="silverWeight"
                    placeholder="e.g. 612.36"
                    value={silverWeight}
                    onChange={(e) => setSilverWeight(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green"
                  />
                </div>

                {/* Silver Price Helper */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="silverPrice" className="text-xs font-bold text-slate-600 uppercase">Silver Price (PKR/Gram)</label>
                  <input
                    type="number"
                    id="silverPrice"
                    value={silverPrice}
                    onChange={(e) => setSilverPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green"
                  />
                </div>

                {/* Business Assets */}
                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label htmlFor="businessAssets" className="text-xs font-bold text-slate-600 uppercase">Business Cash & Merchandise Value</label>
                  <input
                    type="number"
                    id="businessAssets"
                    placeholder="Value of business merchandise/cash"
                    value={businessAssets}
                    onChange={(e) => setBusinessAssets(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green"
                  />
                </div>
              </div>

              <hr className="border-slate-100 my-2" />

              <div>
                <h2 className="text-lg font-extrabold text-slate-800 uppercase tracking-tight">Your Liabilities & Debts</h2>
                <p className="text-slate-500 text-[11px] mt-0.5">Enter outstanding obligations to subtract from your total assets.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Short-term Debts */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="debts" className="text-xs font-bold text-slate-600 uppercase">Outstanding Debts / Loans</label>
                  <input
                    type="number"
                    id="debts"
                    placeholder="Amount owed to others"
                    value={debts}
                    onChange={(e) => setDebts(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green"
                  />
                </div>

                {/* Due Expenses */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="expenses" className="text-xs font-bold text-slate-600 uppercase">Immediate Expenses / Bills Due</label>
                  <input
                    type="number"
                    id="expenses"
                    placeholder="Bills / rent pending"
                    value={expenses}
                    onChange={(e) => setExpenses(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 placeholder-slate-400 font-bold focus:outline-none focus:border-brand-green"
                  />
                </div>
              </div>
            </div>

            {/* Results Sidebar Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Calculation Card */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-150 shadow-md flex flex-col gap-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-brand-green"></div>
                
                <div>
                  <h3 className="font-extrabold text-slate-800 text-base uppercase tracking-tight">Calculation Summary</h3>
                  <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mt-0.5">Live Valuation</p>
                </div>

                <div className="flex flex-col gap-3 text-xs font-medium text-slate-700">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span>Total Assets:</span>
                    <strong className="text-slate-900 font-mono">PKR {totalAssets.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span>Total Liabilities:</span>
                    <strong className="text-red-600 font-mono">- PKR {totalLiabilities.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2 bg-slate-50 p-2 rounded-lg">
                    <span>Net wealth subject to Zakat:</span>
                    <strong className="text-slate-950 font-mono">PKR {netWealth.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span>Silver Nisab Threshold:</span>
                    <span className="text-slate-500 font-mono">PKR {Math.round(nisabThreshold).toLocaleString()}</span>
                  </div>
                </div>

                {/* Eligibility callout */}
                <div className={`p-4 rounded-2xl flex items-start gap-3 border text-[11px] ${
                  isEligible 
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}>
                  {isEligible ? (
                    <>
                      <AlertCircle className="text-brand-green shrink-0 mt-0.5 animate-bounce" size={16} />
                      <div>
                        <strong className="uppercase block mb-0.5">Zakat is Applicable</strong>
                        Your net wealth exceeds the silver Nisab threshold (equivalent to value of 52.5 tolas of silver). Your Zakat rate is 2.5%.
                      </div>
                    </>
                  ) : (
                    <>
                      <HelpCircle className="text-slate-400 shrink-0 mt-0.5" size={16} />
                      <div>
                        <strong className="uppercase block mb-0.5">Zakat is Not Applicable</strong>
                        Your net wealth is below the silver Nisab threshold. No Zakat is due on this amount, though you can still make voluntary donations.
                      </div>
                    </>
                  )}
                </div>

                {/* Zakat Payable display */}
                <div className="bg-brand-green/5 border border-brand-green/10 rounded-2xl p-5 text-center flex flex-col items-center">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">
                    Calculated Zakat Due
                  </span>
                  <strong className="text-brand-green font-mono text-3xl tracking-tight">
                    PKR {zakatPayable.toLocaleString()}
                  </strong>
                </div>

                {/* Submit button */}
                <button
                  onClick={handleDonateZakat}
                  className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-extrabold text-xs py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-brand-red/20 hover:shadow-brand-red/35 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <Heart size={16} fill="currentColor" />
                  <span>DONATE ZAKAT NOW</span>
                </button>
              </div>

              {/* Informative Guidance Card */}
              <div className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm flex flex-col gap-4 text-xs leading-relaxed text-slate-500">
                <h4 className="font-extrabold text-slate-800 text-xs uppercase mb-1">Frequently Asked Questions</h4>
                <div>
                  <strong className="text-slate-700 block mb-0.5">What is Nisab?</strong>
                  Nisab is the minimum threshold of wealth that a Muslim must possess for a full lunar year before Zakat becomes compulsory. It is determined by Gold (7.5 tola / 87.48g) or Silver (52.5 tola / 612.36g).
                </div>
                <div>
                  <strong className="text-slate-700 block mb-0.5">When is Zakat due?</strong>
                  Zakat is due once a full year has passed since you first owned the Nisab-equivalent wealth.
                </div>
                <div>
                  <strong className="text-slate-700 block mb-0.5">Where does PWO distribute Zakat?</strong>
                  PWO operates under a strict Shariah compliance charter, distributing Zakat only to eligible beneficiaries (Mustahikkeen) under programs such as Orphan Care, Hunger Care, and Qasb-e-Hunar toolkits.
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
