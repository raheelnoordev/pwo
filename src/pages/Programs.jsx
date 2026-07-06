import React from 'react';
import ProgramCards from '../components/ProgramCards';
import { Target, Users, ShieldCheck } from 'lucide-react';

export default function Programs() {
  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Our Programs</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Discover our six pillars of humanitarian and social welfare initiatives operating across Pakistan.
          </p>
        </div>
      </section>

      {/* Reused ProgramCards Grid */}
      <ProgramCards />

      {/* Program implementation flow */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight uppercase">
              How We Deliver Projects
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-3 leading-relaxed">
              We employ a structured three-step lifecycle for every single community welfare project, ensuring maximum efficiency and transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Needs Assessment',
                desc: 'Our field teams conduct local surveys, verify household incomes, check local water tables, and inspect schools to identify the most vulnerable beneficiaries.',
                icon: <Target size={24} className="text-brand-green" />
              },
              {
                title: 'Transparent Execution',
                desc: 'Project budgets are finalized, materials are sourced locally, and installations/distributions are recorded with visual proofs and beneficiary signatures.',
                icon: <ShieldCheck size={24} className="text-brand-green" />
              },
              {
                title: 'Monitoring & Audit',
                desc: 'We conduct follow-up inspections, verify water quality, monitor orphan school grades, and submit all accounts for annual CA financial audit.',
                icon: <Users size={24} className="text-indigo-500" />
              }
            ].map((step, idx) => (
              <div key={idx} className="glass-card bg-white p-8 flex flex-col gap-4">
                <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl w-14 h-14 flex items-center justify-center shadow-sm">
                  {step.icon}
                </div>
                <h3 className="font-extrabold text-slate-800 text-sm uppercase">{step.title}</h3>
                <p className="text-slate-550 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
