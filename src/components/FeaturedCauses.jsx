import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, X, CheckCircle2, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// Project images
import qasbImg from '../assets/images/projects/project_2.png';
import dastarkwanImg from '../assets/images/projects/project_1.png';
import sarprastImg from '../assets/images/projects/sarprast_care_rehab.jpg';

const projectsData = [
  {
    id: 1,
    title: "QASB-E-HUNAR",
    category: "Skill Development",
    imageSrc: qasbImg,
    shortDescription: "Empowering individuals through market-driven skills development and vocational training.",
    overview: [
      "Qasb-e-Hunar is one of the flagship initiatives of People Welfare Organization, established to empower individuals through market-driven skills development and vocational training.",
      "The project aims to equip youth, women, and underserved communities with practical skills, technical knowledge, and entrepreneurial capabilities that enhance employability and create sustainable livelihood opportunities.",
      "Through industry relevant training programs, mentorship, and career guidance, Qasb-e-Hunar enables participants to become self-reliant, financially independent, and active contributors to their communities. The initiative focuses on bridging the gap between education and employment by developing skills that align with current market demands and emerging economic opportunities."
    ],
    services: [
      "Vocational Skills Development",
      "Embroidery, Textile & Handicraft Training",
      "Career Counseling, Mentorship & Job Readiness",
      "Stitching, Tailoring & Dress Making",
      "Women Empowerment",
      "Entrepreneurship & Small Business Development",
      "Technical & Trade-Based Courses",
      "Home-Based Enterprise Development"
    ]
  },
  {
    id: 2,
    title: "NIWALA DASTARKHAN",
    category: "Food Security",
    imageSrc: dastarkwanImg,
    shortDescription: "Addressing hunger and food insecurity among vulnerable and underserved communities.",
    overview: [
      "Wali Dastarkhwan is a flagship food assistance initiative of People Welfare Organization, dedicated to addressing hunger and food insecurity among vulnerable and underserved communities.",
      "Wali Dastarkhwan aims to ensure that no individual sleeps hungry by delivering timely food assistance through sustainable and community-driven approaches. Beyond immediate relief, the project promotes nutritional wellbeing, community solidarity, and long-term food security."
    ],
    services: [
      "Nutrition Support for Children",
      "Emergency Food Relief During Disasters",
      "Home Delivery of Food Support for Vulnerable Families",
      "Monthly Ration & Food Package Distribution",
      "Community Kitchens & Volunteer Engagement",
      "Daily Cooked Meal Distribution",
      "Food Assistance for Elderly Individuals",
      "Support for Persons with Disabilities",
      "Nutrition Awareness & Healthy Eating Education"
    ]
  },
  {
    id: 3,
    title: "SARPRAST CARE & REHAB COMPLEX",
    category: "Care & Rehabilitation",
    imageSrc: sarprastImg,
    isLogo: true,
    shortDescription: "Providing a safe, nurturing, and dignified home for orphaned children and elderly individuals.",
    overview: [
      "Sarprast Care & Rehab Complex is the flagship residential care initiative of People Welfare Organization, dedicated to providing a safe, nurturing, and dignified home for orphaned children and elderly individuals who lack adequate family support."
    ],
    services: [
      "Orphan Care & Protection",
      "Safe and Family Accommodation",
      "Recreation & Creative Activities",
      "Digital Literacy & Future Readiness",
      "Personal Grooming & Life Skills Development",
      "Healthcare & Medical Services",
      "Quality Education & Academic Support",
      "Psychosocial Support & Counseling",
      "Social Inclusion & Community Engagement",
      "Nutrition & Healthy Meals",
      "Career Guidance & Higher Education Support",
      "Elderly Care & Assisted Living",
      "Independent Living & Future Empowerment"
    ]
  }
];

export default function FeaturedCauses() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section className="py-16 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-3 py-1 rounded-full">
            Featured Projects
          </span>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-3 mb-4 uppercase">
            Our Flagship Projects
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Discover the impactful projects we lead to uplift communities and bring lasting change.
          </p>
        </div>

        {/* Causes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => {
            return (
              <div key={project.id} className="glass-card flex flex-col h-full group">
                {/* Image & Category Overlay */}
                <div className={`relative h-48 overflow-hidden rounded-t-2xl ${project.isLogo ? 'bg-white' : 'bg-slate-100'}`}>
                  {!project.isLogo && (
                    <div className="absolute inset-0 bg-slate-950/20 z-10 transition-opacity group-hover:opacity-10" />
                  )}
                  <img
                    src={project.imageSrc}
                    alt={project.title}
                    onError={(e) => { e.target.src = qasbImg; }}
                    className={`w-full h-full transform transition-transform duration-500 group-hover:scale-105 ${
                      project.isLogo ? 'object-contain p-4' : 'object-cover group-hover:scale-110'
                    }`}
                  />
                  <span className="absolute top-4 left-4 z-20 bg-brand-green text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                    PROJECT
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-slate-800 text-base leading-snug mb-2 group-hover:text-brand-green transition-colors min-h-[44px]">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-6 flex-1 line-clamp-3">
                    {project.shortDescription}
                  </p>

                  <div className="flex gap-2 mt-auto">
                    {/* View Details Button */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white text-slate-700 font-bold text-xs py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md border border-slate-200 hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
                    >
                      <Eye size={14} className="opacity-70" />
                      <span>View</span>
                    </button>
                    {/* Donate Trigger Button */}
                    <Link
                      to="/ways-to-donate"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-brand-red hover:text-white text-brand-red font-bold text-xs py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md border border-brand-red/20 hover:border-brand-red"
                    >
                      <Heart size={14} fill="currentColor" className="opacity-80" />
                      <span>DONATE</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/65 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col relative border border-slate-200/80"
            >
              {/* Floating Close button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 bg-white/95 hover:bg-white text-slate-700 hover:text-slate-950 rounded-full p-2.5 shadow-lg border border-slate-200/80 backdrop-blur-sm transition-all hover:scale-105 cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Scrollable Content (Large Hero + Details) */}
              <div className="flex-1 overflow-y-auto">
                {/* Large Hero Image */}
                <div className={`relative w-full h-64 sm:h-80 md:h-96 border-b border-slate-100 ${
                  selectedProject.isLogo ? 'bg-white' : 'bg-slate-900/5'
                }`}>
                  <img
                    src={selectedProject.imageSrc}
                    alt={selectedProject.title}
                    className={`w-full h-full ${
                      selectedProject.isLogo ? 'object-contain p-3 sm:p-5' : 'object-cover'
                    }`}
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-brand-green text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-md border border-slate-200/60">
                    <Sparkles size={13} />
                    <span>{selectedProject.category}</span>
                  </span>
                </div>

                {/* Title, Overview & Services */}
                <div className="px-6 sm:px-8 py-6 sm:py-7 space-y-6">
                  <div className="border-b border-slate-100 pb-5">
                    <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                      {selectedProject.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                      {selectedProject.shortDescription}
                    </p>
                  </div>

                  {/* Overview */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Project Overview
                    </h4>
                    {selectedProject.overview.map((paragraph, idx) => (
                      <p key={idx} className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Key Focus Services */}
                  {selectedProject.services?.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Key Focus Services ({selectedProject.services.length})
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {selectedProject.services.map((service, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 bg-slate-50/90 hover:bg-emerald-50/50 border border-slate-100 rounded-xl px-3.5 py-2.5 transition-colors"
                          >
                            <CheckCircle2 size={16} className="text-brand-green shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm font-medium text-slate-700 leading-snug">
                              {service}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Sticky Footer */}
              <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <Link
                  to="/ways-to-donate"
                  onClick={() => setSelectedProject(null)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  <Heart size={16} fill="currentColor" />
                  <span>Support this Project</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
