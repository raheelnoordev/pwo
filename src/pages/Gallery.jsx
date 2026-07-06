import React, { useState, useMemo } from 'react';
import Modal from '../components/Modal';
import { Eye, Image as ImageIcon, RefreshCw } from 'lucide-react';
import { useApi, uploadsUrl } from '../hooks/useApi';

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-size='14' font-family='sans-serif'%3ENo Image%3C/text%3E%3C/svg%3E";

function SkeletonPhoto() {
  return (
    <div className="h-64 rounded-2xl bg-slate-200 animate-pulse shadow-md" />
  );
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null);
  const { data: items, loading, error } = useApi('/public/gallery');

  // Build category list dynamically from what the DB returns
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(items.map((i) => i.Category).filter(Boolean))];
    return cats;
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return items;
    return items.filter((i) => i.Category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Our Gallery</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            A visual documentation of PWO activities, operations, and programs on the ground.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category Filter Tags — hidden during loading */}
          {!loading && !error && items.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition-all border ${
                    selectedCategory === cat
                      ? 'bg-brand-green border-brand-green text-white shadow-md shadow-brand-green/20'
                      : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Loading skeletons */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonPhoto key={i} />)}
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <div className="text-center py-16 flex flex-col items-center gap-4">
              <RefreshCw size={32} className="text-slate-300" />
              <p className="text-slate-500 font-bold text-sm">Could not load gallery. Please try again later.</p>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && items.length === 0 && (
            <div className="text-center py-16 flex flex-col items-center gap-3">
              <ImageIcon size={40} className="text-slate-300" />
              <p className="text-slate-500 font-bold text-sm">No gallery photos uploaded yet — check back soon!</p>
            </div>
          )}

          {/* Photo Grid */}
          {!loading && !error && filteredItems.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const img = uploadsUrl(item.Image) || PLACEHOLDER;
                const capturedDate = item.CreatedAt
                  ? new Date(item.CreatedAt).toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' })
                  : '';

                return (
                  <div
                    key={item.GalleryId}
                    onClick={() => setActivePhoto({ ...item, _img: img, _date: capturedDate })}
                    className="relative h-64 rounded-2xl overflow-hidden group shadow-md border border-slate-100 bg-white cursor-pointer"
                  >
                    <img
                      src={img}
                      alt={item.Title}
                      onError={(e) => { e.target.src = PLACEHOLDER; }}
                      className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 z-10">
                      {item.Category && (
                        <span className="bg-brand-green text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-2 self-start">
                          {item.Category}
                        </span>
                      )}
                      <h3 className="text-white font-bold text-sm leading-tight mb-1">{item.Title}</h3>
                      {capturedDate && (
                        <span className="text-slate-350 text-[10px]">{capturedDate}</span>
                      )}
                    </div>

                    {/* Icon flag */}
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-xs p-1.5 rounded-full text-white pointer-events-none group-hover:opacity-0 transition-opacity z-20">
                      <ImageIcon size={16} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Filtered empty */}
          {!loading && !error && items.length > 0 && filteredItems.length === 0 && (
            <div className="text-center py-16 text-slate-400 font-bold text-sm flex flex-col items-center gap-2">
              <ImageIcon size={32} className="text-slate-300" />
              <span>No photos found for the selected category.</span>
            </div>
          )}

        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <Modal
          isOpen={!!activePhoto}
          onClose={() => setActivePhoto(null)}
          title={activePhoto.Title}
        >
          <div className="flex flex-col gap-4">
            <div className="w-full bg-slate-50 p-2 border border-slate-200 rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src={activePhoto._img}
                alt={activePhoto.Title}
                onError={(e) => { e.target.src = PLACEHOLDER; }}
                className="max-h-[60vh] w-auto object-contain rounded-lg shadow-sm"
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
              {activePhoto.Category && (
                <span className="bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-md uppercase">
                  {activePhoto.Category}
                </span>
              )}
              {activePhoto._date && <span>Captured: {activePhoto._date}</span>}
            </div>
            {activePhoto.Description && (
              <p className="text-slate-500 text-xs leading-relaxed">{activePhoto.Description}</p>
            )}
          </div>
        </Modal>
      )}

    </div>
  );
}
