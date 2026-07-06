import React from 'react';
import { Link } from 'react-router-dom';
import { Image, ArrowRight } from 'lucide-react';
import { galleryData } from '../data/gallery';

// Helper to map gallery images locally
import aqua1 from '../assets/images/program_aqua_care.png';
import hunger1 from '../assets/images/cause_wali_dastarkwan.jpeg';
import empower1 from '../assets/images/cause_qasb_e_hunar.jpeg';
import disaster1 from '../assets/images/program_disaster_relief.png';

const localGalleryImages = [
  hunger1,    // Dastarkwan/hunger
  empower1,   // Sewing/empowerment
  disaster1,  // Disaster relief
  aqua1,      // Clean water
];

export default function GallerySection() {
  const previewItems = galleryData.slice(0, 4);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-3 py-1 rounded-full">
              PWO Ground Actions
            </span>
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-3 mb-4 uppercase">
              Our Visual Journey
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Witness the concrete changes we carry out day by day. These moments tell stories of hope, relief, and self-reliance in remote communities.
            </p>
          </div>
          
          <Link
            to="/our-gallery"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-orange transition-colors shrink-0 border-b border-brand-green hover:border-brand-orange pb-0.5"
          >
            <span>View Full Gallery</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previewItems.map((item, idx) => {
            const imgSrc = localGalleryImages[idx] || item.image;
            return (
              <div
                key={item.id}
                className="relative h-64 rounded-2xl overflow-hidden group shadow-md border border-slate-100"
              >
                {/* Image */}
                <img
                  src={imgSrc}
                  alt={item.title}
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 z-10">
                  <span className="bg-brand-orange text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-2 self-start">
                    {item.category}
                  </span>
                  <h3 className="text-white font-bold text-sm leading-tight mb-1">
                    {item.title}
                  </h3>
                  <span className="text-slate-300 text-[10px]">
                    {item.date}
                  </span>
                </div>

                {/* Default icon indicator */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-1.5 rounded-full text-white pointer-events-none group-hover:opacity-0 transition-opacity z-20">
                  <Image size={16} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
