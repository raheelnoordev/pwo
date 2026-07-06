import React from 'react';
import { ExecutiveMemberForm } from '../components/Forms';
import { Landmark, Users, Gavel } from 'lucide-react';

export default function BecomeExecutiveMember() {
  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Executive Membership</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Apply to become an Executive Member of the PWO board, participating in audits, strategic governance, and board assemblies.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Details Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl flex flex-col gap-5">
              <h3 className="font-extrabold text-slate-800 text-lg uppercase tracking-tight pb-2 border-b border-slate-100">
                Member Responsibilities
              </h3>
              
              <ul className="flex flex-col gap-5 text-slate-600 text-xs leading-relaxed">
                <li className="flex gap-3">
                  <div className="bg-emerald-50 text-brand-green p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Gavel size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Strategic Governance</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Participate in board meetings to steer organizational policies, campaign budgets, and geographic expansion directives.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <div className="bg-indigo-50 text-indigo-600 p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Landmark size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Audit Surveillance</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Oversee financial reporting audits, ensuring compliance with charity commissioners, FBR, and SECP codes.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <div className="bg-emerald-50 text-brand-green p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Users size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Community Ambassador</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Represent PWO in public conventions, media conferences, and draft bilateral NGO partnerships.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
            <h3 className="font-extrabold text-slate-800 text-lg uppercase tracking-tight mb-2">
              Membership Application Form
            </h3>
            <p className="text-slate-500 text-xs mb-6">
              Complete the registration details. Executive memberships are subject to validation checks and approval by the Board.
            </p>

            <ExecutiveMemberForm />
          </div>

        </div>
      </section>

    </div>
  );
}
