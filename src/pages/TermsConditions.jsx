import React from 'react';

export default function TermsConditions() {
  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Terms & Conditions</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Read our terms of web use, donation policies, and volunteer liability guidelines.
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-xs sm:text-sm text-slate-650 leading-relaxed flex flex-col gap-6">
          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">1. General Terms</h2>
          <p>
            By browsing the People Welfare Organization website (pwopak.org) and using our online forms, you agree to comply with these terms. The site contents (text, graphic files, program images, credentials) are owned by PWO and protected under copyright laws.
          </p>

          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">2. Donation Policy</h2>
          <p>
            Bank transfers, Easypaisa deposits, and in-kind contributions are treated as non-refundable donations. All funds are mapped to active social welfare campaigns (clean water, hunger relief, orphan support) unless sent as general charity. We provide receipt confirmation on request.
          </p>

          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">3. Volunteer & Member Conduct</h2>
          <p>
            Volunteers and Executive Members registered on our portal are expected to act ethically during field operations. PWO holds no liability for individual actions executed outside officially organized drives. Abuse of organization credentials yields immediate dismissal.
          </p>

          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">4. Modifications to Charters</h2>
          <p>
            PWO reserves legal authority to update welfare programs pricing, add audit documents, or modify website files without prior notification to the public.
          </p>

          <div className="border-t border-slate-200 pt-6 mt-4 text-[10px] text-slate-400 font-bold">
            Last Updated: January 01, 2025
          </div>
        </div>
      </section>
    </div>
  );
}
