import React from 'react';
import { VolunteerForm } from '../components/Forms';
import { Heart, Globe, Award } from 'lucide-react';

export default function BecomeVolunteer() {
  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Become Volunteer</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Join our volunteer force and participate on the ground to distribute meals, ration bags, and construct water wells.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
              <h3 className="font-extrabold text-slate-800 text-lg uppercase mb-4 tracking-tight pb-2 border-b border-slate-100">
                Why Volunteer with PWO?
              </h3>
              
              <ul className="flex flex-col gap-5 text-slate-600 text-xs leading-relaxed">
                <li className="flex gap-3">
                  <div className="bg-brand-green/10 text-brand-green p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Heart size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Community Impact</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Participate in direct meal delivery at Wali Dastarkwan or water well surveys, impacting poor families.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <div className="bg-brand-green/10 text-brand-green p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Globe size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Develop Skills</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Gain hands-on management experience in disaster response mobilization, community engagement, and teamwork.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <div className="bg-blue-100 text-blue-600 p-2.5 rounded-full shrink-0 h-10 w-10 flex items-center justify-center">
                    <Award size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 uppercase text-[10px]">Official Certificate</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Receive an official PWO Volunteer Service Certificate signed by the Chairman, recognizing your hours.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
            <h3 className="font-extrabold text-slate-800 text-lg uppercase tracking-tight mb-2">
              Volunteer Enrollment Form
            </h3>
            <p className="text-slate-500 text-xs mb-6">
              Fill out the form to register in our volunteer database. Our regional lead will contact you during drives.
            </p>

            <VolunteerForm />
          </div>

        </div>
      </section>

    </div>
  );
}
