import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Check, Heart } from 'lucide-react';
import { programsData } from '../data/programs';
import { useApi, uploadsUrl } from '../hooks/useApi';
import communityImg from '../assets/images/program_community_care.png';

export default function CommunityCare() {
  const { data: dbPrograms } = useApi('/public/programs');
  const dbData = dbPrograms?.find(p => (p.Slug || p.slug || '').toLowerCase() === 'community-care');
  const staticData = programsData.find(p => p.id === 'community-care');

  const data = {
    ...staticData,
    title: dbData?.Title || staticData.title,
    shortDescription: dbData?.ShortDescription || staticData.shortDescription,
    description: dbData?.FullDescription || staticData.description,
    imageSrc: dbData?.Image ? uploadsUrl(dbData.Image) : communityImg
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
                alt="Community Care Project"
                onError={(e) => { e.target.src = communityImg; }}
                className="w-full h-auto object-cover"
              />
              <div className="absolute top-4 right-4 bg-emerald-500 text-white p-3 rounded-full shadow-lg">
                <HeartHandshake size={24} />
              </div>
            </div>
          </div>

          {/* Texts */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="text-2xl font-extrabold text-slate-800 uppercase tracking-tight">
              Promoting Long-Term Community Support & Development
            </h2>
            <p className="text-slate-655 text-xs md:text-sm leading-relaxed">
              {data.description}
            </p>

            <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-2">
              Community Programs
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
                <span>Support Community Care</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Sponsoring Models */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-extrabold text-slate-800 uppercase tracking-tight text-center mb-8">
            Community Support Packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Marriage Support Grant (Beti ki Rukhsati)',
                cost: 'PKR 65,000 / Bride',
                desc: 'Provides vital dowry furniture, home utensils, sewing machine, bridal clothes, and wedding food packages to help orphan/needy girls begin their marriage with dignity.'
              },
              {
                title: 'Solar Street Lighting Plant',
                cost: 'PKR 18,000 / Light',
                desc: 'Installs a solar-powered street post in off-grid rural pathways to enhance security, reduce crime, and allow children to read under light at night.'
              }
            ].map((model, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-150 p-8 shadow-md flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-850 text-base mb-2 uppercase">{model.title}</h3>
                  <span className="text-brand-green font-bold text-sm block mb-4 font-mono">{model.cost}</span>
                  <p className="text-slate-500 text-xs leading-relaxed mb-6">{model.desc}</p>
                </div>
                <Link
                  to="/ways-to-donate"
                  className="bg-slate-800 hover:bg-brand-red text-white text-xs font-bold text-center py-2.5 rounded-xl transition-all uppercase tracking-wider"
                >
                  Sponsor Grant
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
