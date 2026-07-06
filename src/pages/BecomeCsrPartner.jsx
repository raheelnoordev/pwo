import React from 'react';
import { CsrPartnerForm } from '../components/Forms';
import { ShieldCheck, Award, Handshake } from 'lucide-react';

export default function BecomeCsrPartner() {
  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">CSR Partnerships</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Collaborate with PWO to execute Corporate Social Responsibility (CSR) projects, impacting water access, hunger, and skills training.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Info Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl flex flex-col gap-5">
              <h3 className="font-extrabold text-slate-800 text-lg uppercase tracking-tight pb-2 border-b border-slate-100">
                Partner with PWO
              </h3>
              
              <ul className="flex flex-col gap-5 text-slate-600 text-xs leading-relaxed">
                <li className="flex gap-3">
                  <div className="bg-emerald-50 text-brand-green p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Verified Audit Auditing</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      PWO provides comprehensive corporate ledger sheets and visual project completion reports for auditing compliance.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <div className="bg-indigo-50 text-indigo-600 p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Handshake size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Co-Branded Operations</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Water wells, hand pumps, and Dastarkwan centers can be co-branded with corporate logos, highlighting public welfare.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <div className="bg-emerald-50 text-brand-green p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Award size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Tax Rebate Claims</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      PWO's FBR Section 2(36) tax exemption status allows corporate partners to claim standard tax deductions.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
            <h3 className="font-extrabold text-slate-800 text-lg uppercase tracking-tight mb-2">
              CSR Registration Form
            </h3>
            <p className="text-slate-500 text-xs mb-6">
              Complete the corporate partnership application. Our relations officer will coordinate to draft the proposal.
            </p>

            <CsrPartnerForm />
          </div>

        </div>
      </section>

    </div>
  );
}
