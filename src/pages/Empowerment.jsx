import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Check, Heart } from 'lucide-react';
import { programsData } from '../data/programs';
import { useApi, uploadsUrl } from '../hooks/useApi';
import empowerImg from '../assets/images/program_empowerment.png';

export default function Empowerment() {
  const { data: dbPrograms } = useApi('/public/programs');
  const dbData = dbPrograms?.find(p => (p.Slug || p.slug || '').toLowerCase() === 'empowerment');
  const staticData = programsData.find(p => p.id === 'empowerment');

  const data = {
    ...staticData,
    title: dbData?.Title || staticData.title,
    shortDescription: dbData?.ShortDescription || staticData.shortDescription,
    description: dbData?.FullDescription || staticData.description,
    imageSrc: dbData?.Image ? uploadsUrl(dbData.Image) : empowerImg
  };

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">{data.title}</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            {data.shortDescription}
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Cover image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
              <img
                src={data.imageSrc}
                alt="Empowerment Project"
                onError={(e) => { e.target.src = empowerImg; }}
                className="w-full h-auto object-cover"
              />
              <div className="absolute top-4 right-4 bg-indigo-500 text-white p-3 rounded-full shadow-lg">
                <Award size={24} />
              </div>
            </div>
          </div>

          {/* Texts */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="text-2xl font-extrabold text-slate-800 uppercase tracking-tight">
              Qasb-e-Hunar: Providing Livelihood Skills & Business Tools
            </h2>
            <p className="text-slate-655 text-xs md:text-sm leading-relaxed">
              {data.description}
            </p>

            <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-2">
              Empowerment Projects
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 font-medium">
              {data.features.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <Check size={16} className="text-brand-green shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-4">
              <Link
                to="/ways-to-donate"
                className="bg-brand-red hover:bg-brand-red-dark text-white font-bold text-xs py-3 px-6 rounded-xl flex items-center gap-2 shadow-lg shadow-brand-red/20 transition-all hover:scale-105"
              >
                <Heart size={14} fill="currentColor" />
                <span>Support Qasb-e-Hunar</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Sponsoring Models */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-extrabold text-slate-800 uppercase tracking-tight text-center mb-8">
            Empowerment Toolkit Costs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { title: 'Sponsor a Sewing Machine', cost: 'PKR 12,000', desc: 'Provides a premium mechanical sewing machine and starter threads for a graduating widow.' },
              { title: 'Sponsor a Mobile Repair Toolkit', cost: 'PKR 15,000', desc: 'Provides multimeters, soldering irons, screwdrivers, and testing boards for youth.' },
              { title: 'Sponsor Interest-Free Startup Micro-loan', cost: 'PKR 25,000', desc: 'Provides basic working capital to buy clothing stock or repair spares to open a store.' }
            ].map((pkg, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-150 p-6 shadow-md text-center flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-855 text-xs sm:text-sm uppercase mb-1">{pkg.title}</h3>
                  <span className="text-brand-green font-extrabold text-sm block mb-3 font-mono">{pkg.cost}</span>
                  <p className="text-slate-555 text-[10px] leading-relaxed mb-4">{pkg.desc}</p>
                </div>
                <Link
                  to="/ways-to-donate"
                  className="bg-slate-800 hover:bg-brand-red text-white text-[10px] font-bold py-2 rounded-xl transition-all uppercase tracking-wider"
                >
                  Sponsor Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
