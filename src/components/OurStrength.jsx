import React, { useState, useEffect } from 'react';
import { ShieldCheck, Target, Heart, Award } from 'lucide-react';

// Import corporate partner logos
import logoHigro from '../assets/images/os-1.png';
import logoWali from '../assets/images/os-2.png';
import logoVsa from '../assets/images/os-3.png';
import logoFriends from '../assets/images/os-4.1.png';
import logoHijaz from '../assets/images/os-5.1.png';
import logoMuqeet from '../assets/images/os-6.1.png';
import logoSogo from '../assets/images/os-7.1.png';

export default function OurStrength() {
  const [radius, setRadius] = useState(110);

  // Handle responsive circle radius
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setRadius(185);
      } else if (window.innerWidth >= 640) {
        setRadius(150);
      } else {
        setRadius(110);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const partners = [
    { name: 'Wali Enterprises', logo: logoWali, logoScale: 1.15 },
    { name: 'VSA', logo: logoVsa, logoScale: 1.2 },
    { name: 'Friends Stationers', logo: logoFriends, logoScale: 1.5 },
    { name: 'Al-Hijaz Group', logo: logoHijaz, logoScale: 1.25 },
    { name: 'Muqeet Tijarah', logo: logoMuqeet, logoScale: 1.45 },
    { name: 'Sogo Zapp It', logo: logoSogo, logoScale: 1.15 },
    { name: 'Higro', logo: logoHigro, logoScale: 1.4 },
  ];

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Context Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="text-xs font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-3 py-1 rounded-full">
                Our Corporate Network
              </span>
              <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-4 uppercase">
                Our Strength
              </h2>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed mt-4">
                PWO works hand-in-hand with prominent bilateral partners and corporate alliances to build long-term impact on the ground. Our transparent audit systems and track records enable companies to fulfill their CSR mandates with total confidence.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex gap-3.5 items-start">
                <div className="bg-emerald-50 text-brand-green p-2 rounded-xl shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs uppercase">Compliance & Audited Integrity</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    Complete compliance with regulatory charters ensures tax-efficient allocations for all CSR disbursements.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="bg-emerald-50 text-brand-green p-2 rounded-xl shrink-0">
                  <Target size={20} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs uppercase">Targeted Direct Welfare</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    Direct co-branded execution of clean water filtration, food distribution, and vocational toolkits.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="bg-emerald-50 text-brand-green p-2 rounded-xl shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs uppercase">Trusted Alliances</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    Backed by leading local and national enterprises supporting vulnerable groups across Punjab and beyond.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Orbiting Logos Circular Layout */}
          <div className="lg:col-span-7 flex items-center justify-center py-6">
            <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[500px] lg:h-[500px] flex items-center justify-center orbit-container">
              {/* Outer Dashed Orbit Circle */}
              <div className="absolute inset-0 rounded-full border border-dashed border-emerald-600/30"></div>

              {/* Rotating Wrapper */}
              <div className="absolute w-full h-full animate-orbit">
                {partners.map((partner, idx) => {
                  const angle = (360 / partners.length) * idx;
                  return (
                    <div
                      key={idx}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translate(${radius}px) rotate(${-angle}deg)`
                      }}
                    >
                      {/* Counter-orbit element to keep logos upright */}
                      <div className="animate-counter-orbit">
                        {/* Diamond Border Frame (Rotated Square) */}
                        <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-white border border-emerald-500/80 rounded-2xl rotate-45 flex items-center justify-center shadow-md hover:shadow-xl hover:border-brand-green hover:scale-110 transition-all duration-300 cursor-pointer group relative overflow-hidden">

                          {/* Tooltip (re-rotated back to be horizontal) */}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-slate-900 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none z-30 -rotate-45">
                            {partner.name}
                          </div>

                          {/* Logo Image */}
                          <img
                            src={partner.logo}
                            alt={partner.name}
                            className="w-14 h-14 sm:w-[4.5rem] sm:h-[4.5rem] lg:w-20 lg:h-20 object-contain transition-transform"
                            style={{ transform: `rotate(-45deg) scale(${partner.logoScale || 1})` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Central Hub Graphic */}
              <div className="absolute bg-white rounded-full w-24 h-24 sm:w-28 sm:h-28 shadow-xl border border-slate-100/60 flex flex-col items-center justify-center text-center p-3 z-10 select-none">
                <div className="bg-brand-green text-white p-2 rounded-full mb-1">
                  <Heart size={16} fill="currentColor" />
                </div>
                <span className="text-[10px] font-black text-brand-green uppercase tracking-wider leading-none">PWO Strength</span>
                <span className="text-[8px] font-bold text-slate-400 mt-1 uppercase leading-none">7+ Alliances</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
