import React from 'react';
import { ShieldCheck } from 'lucide-react';

// Import trust logos
import certFbr from '../assets/images/imageye___-_imgi_36_fbr-150x150-1.png';
import certSecp from '../assets/images/imageye___-_imgi_40_secp-logo-150x150-1.jpg';
import certCharity from '../assets/images/society-renewal-with-punjab-charity-commission-150x150.jpg';
import certGovtPak from '../assets/images/govt_pakistan.svg';
import certGovtPunjab from '../assets/images/govt_punjab.svg';
import certIpo from '../assets/images/ipo_pakistan.jpeg';
import certPcp from '../assets/images/pcb-logo.jpeg';
import certShariah from '../assets/images/shariah-seal.png';

export default function RegulatoryCompliance() {
  const complianceBadges = [
    {
      name: 'Federal Board of Revenue (FBR)',
      //label: 'FBR',
      desc: 'Active Income Tax Exemption Status under Section 2(36) of the Income Tax Ordinance.',
      isImage: true,
      src: certFbr,
    },
    {
      name: 'Government of the Punjab',
      //label: 'Govt of Punjab',
      desc: 'Welfare charter and operations permission under the regional Social Welfare Department.',
      isImage: true,
      src: certGovtPunjab,
    },
    {
      name: 'Securities & Exchange Commission of Pakistan (SECP)',
      //label: 'SECP',
      desc: 'Registered Section 4 Company under UIN: 0239401 verifying corporate governance standards.',
      isImage: true,
      src: certSecp,
    },
    {
      name: 'Punjab Charity Commission (PCC)',
      //label: 'Punjab Charity',
      desc: 'Official fundraising and charity collection registration license PB-LHR-2024-9028.',
      isImage: true,
      src: certCharity,
    },
    {
      name: 'Intellectual Property Organization (IPO) Pakistan',
      //label: 'IPO Pakistan',
      desc: 'Trademark, copyright protection, and intellectual assets registered under IPO laws.',
      isImage: true,
      src: certIpo,
    },
    {
      name: 'Government of Pakistan',
      //label: 'Govt of Pakistan',
      desc: 'Societies Registration Act XXI of 1860 licensing charter issued by federal authorities.',
      isImage: true,
      src: certGovtPak,
    },
    {
      name: 'Pakistan Centre for Philanthropy (PCP)',
      //label: 'PCP',
      desc: 'Demonstrates excellence and leadership as per NPO evaluation standards.',
      isImage: true,
      src: certPcp,
    },
    {
      name: 'Al-Kitab Shariah Advisory (AKSA)',
      //label: 'AKSA',
      desc: 'Certified Shariah Compliance for Zakat Collection and Distribution under SECP Registration SECP/IFD/SA/165/2026.',
      isImage: true,
      src: certShariah,
    }
  ];

  return (
    <section className="py-16 bg-white border-t border-slate-100 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-brand-green font-bold text-[10px] px-3 py-1 rounded-full border border-brand-green/20 uppercase tracking-wider mb-3">
            <ShieldCheck size={12} className="text-brand-green" />
            <span>Under Surveillance & Compliance</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight uppercase">
            Under Surveillance
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-2 max-w-xl mx-auto">
            PWO's registrations reflect  credibility as a responsible and trustworthy
            organization and provide assurance to our beneficiaries, partners, donors,
            and stakeholders that our operations are ethical, transparent, and
            professionally managed.
          </p>
        </div>

        {/* Scrolling Ticker Wrapper */}
        <div className="w-full overflow-hidden relative group pt-4 pb-6">
          {/* Fading Edges */}
          <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          <div className="whitespace-nowrap animate-ticker">
            {[...complianceBadges, ...complianceBadges].map((badge, idx) => (
              <div
                key={idx}
                className="inline-flex flex-col items-center gap-3 text-center group/item relative mx-10 shrink-0 select-none"
              >
                {/* Circular Wrapper Seal Card */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-slate-150 bg-white flex items-center justify-center shadow-sm hover:shadow-md hover:border-brand-green hover:scale-105 transition-all duration-300 relative p-4 cursor-pointer">
                  {/* Dashed Rotating Border inside (Micro-animation!) */}
                  <div className="absolute inset-1.5 rounded-full border border-dashed border-slate-200 group-hover/item:border-brand-green/40 group-hover/item:rotate-180 transition-all duration-[2000ms] pointer-events-none"></div>

                  {badge.isImage ? (
                    <img
                      src={badge.src}
                      alt={badge.name}
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                    />
                  ) : (
                    badge.svg
                  )}
                </div>

                {/* Label */}
                <span className="font-extrabold text-slate-700 text-xs tracking-tight transition-colors group-hover/item:text-brand-green">
                  {badge.label}
                </span>

                {/* Tooltip Description overlay */}
                <div className="absolute bottom-full mb-3 bg-slate-900 text-white text-[10px] leading-relaxed p-3 rounded-xl shadow-xl w-48 opacity-0 pointer-events-none group-hover/item:opacity-100 transition-opacity duration-300 z-50 border border-slate-800 whitespace-normal">
                  <div className="font-bold border-b border-slate-700 pb-1 mb-1 text-brand-green-light">
                    {badge.name}
                  </div>
                  {badge.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
