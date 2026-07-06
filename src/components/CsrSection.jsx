import React from 'react';
import { Link } from 'react-router-dom';
import { Handshake, Award, ShieldCheck } from 'lucide-react';

export default function CsrSection() {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Text content */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <span className="text-xs font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-3 py-1 rounded-full">
                CSR Partnerships
              </span>
              <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-4 uppercase">
                CSR & Social Impact Collaboration
              </h2>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed mt-4">
                PWO collaborates with corporate entities and national brands to execute impactful Corporate Social Responsibility (CSR) projects. Together, we can solve water scarcity, distribute nutritional staples, and sponsor vocational toolkits to lift families out of poverty.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex gap-3.5 items-start">
                <div className="bg-emerald-50 text-brand-green p-2 rounded-xl shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs uppercase">FBR Tax Rebate Benefits</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    PWO is recognized under Section 2(36) of the Income Tax Ordinance 2001, providing tax credits for corporate partners.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="bg-emerald-50 text-brand-green p-2 rounded-xl shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs uppercase">CA-Audited Transparency</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    Access transparent ledger sheets, visual logs of field installations, and formal audit logs for compliance.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="bg-emerald-50 text-brand-green p-2 rounded-xl shrink-0">
                  <Handshake size={20} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs uppercase">Co-Branded Executions</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    Gain visibility through branding placement on water pumps, ration bags, and regional welfare centers.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/become-csr-partners"
                className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-light text-white font-bold text-xs py-3 px-6 rounded-xl transition-all shadow-md shadow-brand-green/20"
              >
                <span>Partner with PWO</span>
                <Handshake size={16} />
              </Link>
            </div>
          </div>

          {/* Graphics block */}
          <div className="lg:col-span-6">
            <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-8 relative overflow-hidden shadow-sm">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand-green/5 rounded-full blur-2xl" />
              <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-brand-green/5 rounded-full blur-2xl" />

              <h3 className="font-extrabold text-slate-800 text-sm uppercase mb-4 tracking-tight border-b border-slate-200/60 pb-3 text-center">
                Our Corporate Partners Commitments
              </h3>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
                  <span className="text-brand-green font-extrabold text-xl sm:text-2xl block mb-1">100%</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Audited Ledger</span>
                </div>
                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
                  <span className="text-brand-green font-extrabold text-xl sm:text-2xl block mb-1">Tax-Complaince</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">FBR Charter</span>
                </div>
                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
                  <span className="text-brand-green font-extrabold text-xl sm:text-2xl block mb-1">12+</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Locations Serviced</span>
                </div>
                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
                  <span className="text-brand-green font-extrabold text-xl sm:text-2xl block mb-1">Verified</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Ground Proofs</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
