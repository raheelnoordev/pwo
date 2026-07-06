import React, { useState, useMemo } from 'react';
import { ChevronDown, HelpCircle, Search, RefreshCw } from 'lucide-react';
import { WhatsappIcon } from '../components/SocialIcons';
import { contactInfo } from '../data/contactInfo';
import { useApi } from '../hooks/useApi';

function SkeletonAccordion() {
  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-150 shadow-md animate-pulse">
      <div className="h-4 w-32 bg-slate-200 rounded-full mb-5" />
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-10 bg-slate-100 rounded-xl mb-2" />
      ))}
    </div>
  );
}

export default function FAQs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItem, setOpenItem] = useState(null); // 'Category||idx' format

  const { data: faqs, loading, error } = useApi('/public/faqs');

  const handleToggle = (category, idx) => {
    const key = `${category}||${idx}`;
    setOpenItem(openItem === key ? null : key);
  };

  // Group flat FAQ rows by Category field
  const grouped = useMemo(() => {
    const map = {};
    faqs.forEach((faq) => {
      const cat = faq.Category || 'General';
      if (!map[cat]) map[cat] = [];
      map[cat].push(faq);
    });
    return Object.entries(map); // [ [category, [faqs...]], ... ]
  }, [faqs]);

  // Apply search filter across grouped structure
  const filteredGroups = useMemo(() => {
    if (!searchTerm.trim()) return grouped;
    const term = searchTerm.toLowerCase();
    return grouped
      .map(([cat, items]) => [
        cat,
        items.filter(
          (f) =>
            f.Question?.toLowerCase().includes(term) ||
            f.Answer?.toLowerCase().includes(term)
        ),
      ])
      .filter(([, items]) => items.length > 0);
  }, [grouped, searchTerm]);

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">FAQs</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Find answers to frequently asked questions about PWO registration, programs, audits, and donations.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">

          {/* Search Bar */}
          <div className="relative mb-10 shadow-md rounded-2xl bg-white p-2 border border-slate-100 flex items-center gap-2">
            <Search size={18} className="text-slate-400 ml-2" />
            <input
              type="text"
              placeholder="Search FAQ database..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent py-2.5 px-2 text-xs font-bold text-slate-800 placeholder-slate-400 focus:outline-none"
            />
          </div>

          {/* Loading skeletons */}
          {loading && (
            <div className="flex flex-col gap-8">
              {[1, 2].map((i) => <SkeletonAccordion key={i} />)}
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <div className="text-center py-16 flex flex-col items-center gap-4">
              <RefreshCw size={32} className="text-slate-300" />
              <p className="text-slate-500 font-bold text-sm">Could not load FAQs. Please try again later.</p>
            </div>
          )}

          {/* FAQ Accordion grouped by category */}
          {!loading && !error && (
            <div className="flex flex-col gap-8">
              {filteredGroups.map(([category, items]) => (
                <div key={category} className="bg-white rounded-3xl p-6 border border-slate-150 shadow-md">
                  <h2 className="text-slate-800 font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <HelpCircle size={16} className="text-brand-green" />
                    <span>{category}</span>
                  </h2>

                  <div className="flex flex-col gap-2">
                    {items.map((faq, idx) => {
                      const key = `${category}||${idx}`;
                      const isOpen = openItem === key;

                      return (
                        <div
                          key={faq.FAQId || idx}
                          className={`rounded-xl border transition-all duration-200 ${
                            isOpen ? 'bg-slate-50 border-brand-green/20' : 'bg-white border-slate-150 hover:bg-slate-50'
                          }`}
                        >
                          <button
                            onClick={() => handleToggle(category, idx)}
                            className="w-full flex justify-between items-center p-4 text-left font-bold text-slate-700 hover:text-brand-green text-xs"
                          >
                            <span className="leading-snug">{faq.Question}</span>
                            <ChevronDown
                              size={16}
                              className={`transform transition-transform duration-200 shrink-0 ml-4 ${
                                isOpen ? 'rotate-180 text-brand-green' : 'text-slate-400'
                              }`}
                            />
                          </button>

                          <div
                            className={`overflow-hidden transition-all duration-300 ${
                              isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
                            }`}
                          >
                            <div className="px-4 pb-4 pt-1 text-[11px] text-slate-550 leading-relaxed border-t border-slate-150/40">
                              {faq.Answer}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty / no search results */}
          {!loading && !error && filteredGroups.length === 0 && (
            <div className="text-center py-16 text-slate-400 font-bold text-sm">
              {searchTerm
                ? 'No matching questions found in FAQ registry.'
                : 'No FAQs published yet — check back soon!'}
            </div>
          )}

          {/* Need help footer */}
          <div className="mt-12 text-center bg-white rounded-3xl p-8 border border-slate-150 shadow-md">
            <h3 className="font-extrabold text-slate-800 text-sm mb-2 uppercase tracking-tight">Still have questions?</h3>
            <p className="text-slate-500 text-xs mb-6 leading-relaxed">
              If you can't find answers in our FAQ database, our customer care officers are standing by on WhatsApp.
            </p>
            <a
              href={contactInfo.whatsappPrimaryLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md shadow-emerald-500/20"
            >
              <WhatsappIcon size={16} />
              <span>Connect on WhatsApp</span>
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
