import React, { useState, useEffect } from 'react';
import { Heart, Activity, ShoppingBag, ShieldAlert, Award } from 'lucide-react';

const stats = [
  { label: 'Disaster Relief Support', target: 480, suffix: '+ Projects', icon: <ShieldAlert size={24} /> },
  { label: 'Medical Assistance', target: 1233, suffix: '+ Patients', icon: <Activity size={24} /> },
  { label: 'Ration Bags Distributed', target: 1319, suffix: '+ Families', icon: <ShoppingBag size={24} /> },
  { label: 'Community Care Beneficiaries', target: 5637, suffix: '+ People', icon: <Heart size={24} /> },
  { label: 'Marriage Support Gifts', target: 120, suffix: '+ Brides', icon: <Award size={24} /> }
];

const sdgLogos = [
  '/sdgs/E_SDG_Icons-01.jpg',
  '/sdgs/E_SDG_Icons-02.jpg',
  '/sdgs/E_SDG_Icons-03.jpg',
  '/sdgs/E_SDG_Icons-04.jpg',
  '/sdgs/E_SDG_Icons-05.jpg',
  '/sdgs/E_SDG_Icons-06.jpg',
  '/sdgs/E_SDG_Icons-08.jpg',
  '/sdgs/E_SDG_Icons-10.jpg',
  '/sdgs/E_SDG_Icons-11.jpg',
  '/sdgs/E_SDG_Icons-13.jpg',
  '/sdgs/E_SDG_Icons-16.jpg',
  '/sdgs/E_SDG_Icons-17.jpg'
];

function Counter({ target }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2 seconds animation
    const steps = 50;
    const increment = Math.ceil(target / steps);
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count.toLocaleString()}</span>;
}

export default function ImpactCounters() {
  return (
    <div className="w-full px-4 my-4 flex flex-col gap-8">
      {/* SDG Logos Section */}
      <section className="py-8 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden relative">
        <div className="text-center max-w-xl mx-auto mb-6">
          <span className="text-[10px] font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-2.5 py-0.5 rounded-full border border-brand-green/20">
            Global Alignment
          </span>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight mt-2 uppercase">
            Sustainable Development Goals (SDGs)
          </h2>
          <p className="text-slate-500 text-xs mt-2 font-medium">
            PWO's Contribution to Sustainable Development Goals
          </p>
        </div>

        {/* Marquee Wrapper */}
        <div className="w-full overflow-hidden relative group pt-2 pb-4">
          {/* Fading Edges */}
          <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          <div className="whitespace-nowrap animate-ticker">
            {[...sdgLogos, ...sdgLogos].map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt={`SDG Goal ${index + 1}`}
                className="inline-block h-24 w-24 object-contain mx-4 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 hover:scale-105 transition-all duration-300"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section className="py-8 bg-gradient-to-br from-brand-green-dark to-brand-green text-white rounded-3xl relative overflow-hidden shadow-lg">
        {/* Decorative floating grids */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">

          {/* Section Header */}
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
              PWO Live Impact Metrics
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight mt-2 mb-2 uppercase">
              Our Footprint of Hope
            </h2>
            <p className="text-slate-200 text-xs leading-relaxed">
              Since its establishment, People Welfare Organization (PWO) has remained
              committed to creating meaningful impact through community-focused
              welfare initiatives, healthcare support, emergency relief, and social
              development activities. While our journey is still in its early stages, our
              dedication to serving vulnerable communities continues to grow through the
              collective efforts of our volunteers, partners, and supporters.
            </p>
          </div>

          {/* Counter Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Floating icon */}
                <div className="bg-white text-brand-green p-2 rounded-full inline-flex items-center justify-center mb-3 shadow-md">
                  {React.cloneElement(stat.icon, { size: 18 })}
                </div>
                <div className="text-xl font-extrabold text-white block mb-0.5">
                  <Counter target={stat.target} />
                  <span className="text-emerald-300 text-sm font-bold ml-0.5">
                    {stat.suffix.split(' ')[0]}
                  </span>
                </div>
                <div className="text-[9.5px] text-slate-200 font-bold uppercase tracking-wider block leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
