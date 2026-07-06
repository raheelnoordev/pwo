import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApi, uploadsUrl } from '../hooks/useApi';
import { Droplet, Heart, Check, RefreshCw, FileText } from 'lucide-react';

// Fallback placeholder image (inline SVG data URI)
const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-size='16' font-family='sans-serif'%3ENo Image Available%3C/text%3E%3C/svg%3E";

export default function ProgramDetail() {
  const { slug } = useParams();
  const { data: programs, loading, error } = useApi('/public/programs');

  const program = React.useMemo(() => {
    if (!programs) return null;
    return programs.find(p => (p.Slug || p.slug || '').toLowerCase() === (slug || '').toLowerCase());
  }, [programs, slug]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-[60vh] justify-center items-center gap-4 bg-slate-50">
        <RefreshCw size={36} className="animate-spin text-brand-green" />
        <span className="text-slate-500 font-bold text-xs uppercase tracking-wider">Loading Program Details...</span>
      </div>
    );
  }

  if (error || !program) {
    return (
      <div className="flex flex-col min-h-[60vh] justify-center items-center gap-4 bg-slate-50 px-4 text-center">
        <FileText size={48} className="text-slate-300" />
        <h2 className="text-xl font-extrabold text-slate-800 uppercase tracking-tight">Program Not Found</h2>
        <p className="text-slate-500 text-xs md:text-sm max-w-md">
          The program you are looking for does not exist or may have been deactivated.
        </p>
        <Link
          to="/programs"
          className="mt-2 bg-brand-green hover:bg-brand-green-light text-white text-xs font-bold py-2.5 px-6 rounded-xl transition-all shadow-md shadow-brand-green/20"
        >
          View All Programs
        </Link>
      </div>
    );
  }

  const imageSrc = program.Image ? uploadsUrl(program.Image) : PLACEHOLDER;
  const isPublished = program.IsActive !== 0;

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">{program.Title}</h1>
          {program.ShortDescription && (
            <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              {program.ShortDescription}
            </p>
          )}
        </div>
      </section>

      {/* Detail Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Cover image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
              <img
                src={imageSrc}
                alt={program.Title}
                onError={(e) => { e.target.src = PLACEHOLDER; }}
                className="w-full h-auto object-cover"
              />
              <div className="absolute top-4 right-4 bg-brand-green text-white p-3 rounded-full shadow-lg">
                <Droplet size={24} />
              </div>
            </div>
          </div>

          {/* Texts */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="text-2xl font-extrabold text-slate-800 uppercase tracking-tight">
              About This Initiative
            </h2>
            <div className="text-slate-650 text-xs md:text-sm leading-relaxed whitespace-pre-line">
              {program.FullDescription || program.ShortDescription}
            </div>

            <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-100 pt-6">
              <Link
                to="/ways-to-donate"
                className="bg-brand-red hover:bg-brand-red-dark text-white font-bold text-xs py-3 px-6 rounded-xl flex items-center gap-2 shadow-lg shadow-brand-red/20 transition-all hover:scale-105"
              >
                <Heart size={14} fill="currentColor" />
                <span>Support This Initiative</span>
              </Link>
              <Link
                to="/programs"
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-3 px-6 rounded-xl transition-all"
              >
                All Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
