import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, X } from 'lucide-react';

// Helper function to dynamically import causes images
import qasbImg from '../assets/images/projects/project_2.png';
import dastarkwanImg from '../assets/images/projects/project_1.png';
import eidImg from '../assets/images/projects/project_3.jpeg';
import sarprastImg from '../assets/images/projects/project_4.png';

const projectsData = [
  {
    id: 1,
    title: "QASB-E-HUNAR",
    imageSrc: qasbImg,
    shortDescription: "Empowering individuals through market-driven skills development and vocational training.",
    description: `Qasb-e-Hunar is one of the flagship initiatives of People Welfare Organization, established to empower individuals through market-driven skills development and vocational training.

The project aims to equip youth, women, and underserved communities with practical skills, technical knowledge, and entrepreneurial capabilities that enhance employability and create sustainable livelihood opportunities.

Through industry relevant training programs, mentorship, and career guidance, Qasb-e-Hunar enables participants to become self-reliant, financially independent, and active contributors to their communities. The initiative focuses on bridging the gap between education and employment by developing skills that align with current market demands and emerging economic opportunities.

Key Focus Services:
• Vocational Skills Development
• Embroidery, Textile & Handicraft Training
• Career Counseling, Mentorship & Job Readiness
• Stitching, Tailoring & Dress Making
• Women Empowerment
• Entrepreneurship & Small Business Development
• Technical & Trade-Based Courses
• Home-Based Enterprise Development`
  },
  {
    id: 2,
    title: "NIWALA DASTARKHAN",
    imageSrc: dastarkwanImg,
    shortDescription: "Addressing hunger and food insecurity among vulnerable and underserved communities.",
    description: `Wali Dastarkhwan is a flagship food assistance initiative of People Welfare Organization, dedicated to addressing hunger and food insecurity among vulnerable and underserved communities.

Wali Dastarkhwan aims to ensure that no individual sleeps hungry by delivering timely food assistance through sustainable and community-driven approaches. Beyond immediate relief, the project promotes nutritional wellbeing, community solidarity, and long-term food security.

Key Focus Services:
• Nutrition Support for Children
• Emergency Food Relief During Disasters
• Home Delivery of Food Support for Vulnerable Families
• Monthly Ration & Food Package Distribution
• Community Kitchens & Volunteer Engagement
• Daily Cooked Meal Distribution
• Food Assistance for Elderly Individuals
• Support for Persons with Disabilities
• Nutrition Awareness & Healthy Eating Educa`
  },
  {
    id: 3,
    title: "ELAJ CENTER",
    imageSrc: eidImg,
    shortDescription: "Providing accessible, affordable, and quality healthcare services to underserved communities.",
    description: `Darman Complex is a flagship healthcare initiative of People Welfare Organization, established to provide accessible, affordable, and quality healthcare services to underserved and vulnerable communities.

The project is designed to address the healthcare needs of individuals and families who face barriers to timely medical care. Through an integrated and patient-centered approach, DARMAN Complex delivers preventive, curative, and rehabilitative healthcare services while promoting health awareness and community well-being.

By combining medical expertise, modern healthcare practices, and compassionate care, Complex aims to improve health outcomes, reduce health disparities, and ensure that every individual has the opportunity to live a healthy and dignified life.

Key Focus Services:
• Donation Camps & Blood Support Services
• Primary Healthcare Services
• Maternal, Newborn & Child Healthcare
• Community Dispensary Services
• Diagnostic & Laboratory Services
• Immunization & Vaccination Campaigns
• Eye Care & Vision Screening Camps
• Dental Care & Oral Health Services
• Disease Prevention & Health Awareness Programs
• Nutrition Assessment & Counseling
• Mobile Health Units & Outreach Services
• Mental Health & Psychosocial Support
• Healthcare Support for Persons with Disabilities`
  },
  {
    id: 4,
    title: "SARPRAST HOMES",
    imageSrc: sarprastImg,
    shortDescription: "Providing a safe, nurturing, and dignified home for orphaned children and elderly individuals.",
    description: `Sarparast Homes is the flagship residential care initiative of People Welfare Organization, dedicated to providing a safe, nurturing, and dignified home for orphaned children and elderly individuals who lack adequate family support.

Key Focus Services:
• Orphan Care & Protection
• Safe and Family Accommodation
• Recreation & Creative Activities
• Digital Literacy & Future Readiness
• Personal Grooming & Life Skills Development
• Healthcare & Medical Services
• Quality Education & Academic Support
• Psychosocial Support & Counseling
• Social Inclusion & Community Engagement
• Nutrition & Healthy Meals
• Career Guidance & Higher Education Support
• Elderly Care & Assisted Living
• Independent Living & Future Empowerment`
  }
];

export default function FeaturedCauses() {
  const [selectedProject, setSelectedProject] = useState(null);

  const displayProjects = projectsData;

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayProjects.map((project) => {
            return (
              <div key={project.id} className="glass-card flex flex-col h-full group">
                {/* Image & Category Overlay */}
                <div className="relative h-48 overflow-hidden rounded-t-2xl">
                  <div className="absolute inset-0 bg-slate-950/20 z-10 transition-opacity group-hover:opacity-10" />
                  <img
                    src={project.imageSrc}
                    alt={project.title}
                    onError={(e) => { e.target.src = qasbImg; }}
                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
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
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white text-slate-700 font-bold text-xs py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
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
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300">
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 bg-black/20 hover:bg-black/40 text-white rounded-full p-1.5 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Image Section */}
            <div className="w-full md:w-2/5 h-64 md:h-auto relative">
              <img
                src={selectedProject.imageSrc}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <h3 className="text-2xl font-extrabold text-white">{selectedProject.title}</h3>
              </div>
            </div>

            {/* Content Section */}
            <div className="w-full md:w-3/5 p-6 md:p-8 overflow-y-auto">
              <div className="prose prose-sm md:prose-base prose-slate max-w-none">
                {selectedProject.description.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="whitespace-pre-line leading-relaxed text-slate-700 mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                <Link
                  to="/ways-to-donate"
                  className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  <Heart size={18} fill="currentColor" />
                  <span>Support this Project</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
