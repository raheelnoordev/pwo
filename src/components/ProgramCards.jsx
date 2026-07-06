import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowRight, Droplet, Users, Utensils, HeartHandshake, ShieldAlert, Award } from 'lucide-react';
import { programsData } from '../data/programs';
import { useApi, uploadsUrl } from '../hooks/useApi';

// Helper function to dynamically import program images
import aquaImg from '../assets/images/program_aqua_care.png';
import orphanImg from '../assets/images/program_orphan_care.png';
import hungerImg from '../assets/images/program_hunger_care.png';
import disasterImg from '../assets/images/program_disaster_relief.png';
import communityImg from '../assets/images/program_community_care.png';
import empowerImg from '../assets/images/program_empowerment.png';

const imageMap = {
  'aqua-care': aquaImg,
  'orphan-care': orphanImg,
  'hunger-care': hungerImg,
  'disaster-relief': disasterImg,
  'community-care': communityImg,
  'empowerment': empowerImg
};

const iconMap = {
  'aqua-care': <Droplet size={20} className="text-blue-500" />,
  'orphan-care': <Users size={20} className="text-brand-green" />,
  'hunger-care': <Utensils size={20} className="text-yellow-600" />,
  'disaster-relief': <ShieldAlert size={20} className="text-red-500" />,
  'community-care': <HeartHandshake size={20} className="text-emerald-500" />,
  'empowerment': <Award size={20} className="text-indigo-500" />
};

export default function ProgramCards() {
  const { data: programs } = useApi('/public/programs');

  const displayPrograms = React.useMemo(() => {
    if (!programs || programs.length === 0) {
      return programsData.map((prog) => ({
        id: prog.id,
        title: prog.title,
        shortDescription: prog.shortDescription,
        imageSrc: imageMap[prog.id] || aquaImg,
        icon: iconMap[prog.id] || <Droplet size={20} />,
        path: prog.path
      }));
    }

    return programs.map((dbProg) => {
      const slug = (dbProg.Slug || dbProg.slug || '').toLowerCase();
      const staticProg = programsData.find((p) => p.id.toLowerCase() === slug);

      const imageSrc = dbProg.Image ? uploadsUrl(dbProg.Image) : (staticProg ? imageMap[staticProg.id] : aquaImg);
      const icon = staticProg ? iconMap[staticProg.id] : (iconMap[slug] || <Droplet size={20} />);
      const path = staticProg ? staticProg.path : `/programs/${dbProg.Slug || dbProg.slug}`;

      return {
        id: dbProg.ProgramId || slug,
        title: dbProg.Title,
        shortDescription: dbProg.ShortDescription,
        imageSrc,
        icon,
        path
      };
    });
  }, [programs]);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-3 py-1 rounded-full">
            Our Key Programs
          </span>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-3 mb-4 uppercase">
            What We Serve Nation
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            PWO implements sustainable and impact-driven programs to address critical socio-economic challenges, helping vulnerable individuals thrive.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayPrograms.map((prog) => {
            return (
              <div key={prog.id} className="glass-card flex flex-col h-full group overflow-hidden">
                {/* Visual Cover */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-950/30 z-10 transition-opacity group-hover:opacity-20" />
                  <img
                    src={prog.imageSrc}
                    alt={prog.title}
                    onError={(e) => { e.target.src = aquaImg; }}
                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Floating Icon Indicator */}
                  <div className="absolute bottom-4 right-4 z-20 bg-white p-2.5 rounded-full shadow-lg flex items-center justify-center">
                    {prog.icon}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-extrabold text-slate-800 text-lg mb-2 group-hover:text-brand-green transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-6 flex-1">
                    {prog.shortDescription}
                  </p>

                  {/* Program links */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                    <RouterLink
                      to={prog.path}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-green hover:text-brand-green-light transition-colors"
                    >
                      <span>Read Details</span>
                      <ArrowRight size={14} />
                    </RouterLink>
                    <RouterLink
                      to="/ways-to-donate"
                      className="bg-brand-red/10 hover:bg-brand-red hover:text-white text-brand-red font-extrabold text-[10px] px-3 py-1.5 rounded-lg transition-all uppercase tracking-wider"
                    >
                      DONATE
                    </RouterLink>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
