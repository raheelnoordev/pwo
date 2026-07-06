import React from 'react';
import { CareerForm } from '../components/Forms';
import { Briefcase, Landmark, ShieldCheck } from 'lucide-react';

export default function Careers() {
  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Join Our Team</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Apply for full-time job openings, field offices work, or administrative roles at PWO head offices.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Work Culture Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl flex flex-col gap-5">
              <h3 className="font-extrabold text-slate-800 text-lg uppercase tracking-tight pb-2 border-b border-slate-100">
                Work Culture at PWO
              </h3>
              
              <ul className="flex flex-col gap-5 text-slate-600 text-xs leading-relaxed">
                <li className="flex gap-3">
                  <div className="bg-emerald-50 text-brand-green p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Impact Oriented</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Work directly alongside local beneficiaries, creating concrete improvements in food security and clean water access.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <div className="bg-blue-50 text-blue-600 p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Career Growth</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Join a structured organization that values professional development, leadership training, and transparent governance.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <div className="bg-emerald-50 text-brand-green p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Landmark size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Compliance & Ethics</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      PWO enforces a strict zero-tolerance code on financial misconduct, child abuse, and gender discrimination.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
            <h3 className="font-extrabold text-slate-800 text-lg uppercase tracking-tight mb-2">
              Apply for Job Vacancy
            </h3>
            <p className="text-slate-500 text-xs mb-6">
              Complete the employment form and upload your CV. Our Human Resources department will get in touch if shortlisted.
            </p>

            <CareerForm />
          </div>

        </div>
      </section>

    </div>
  );
}
