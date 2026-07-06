import React from 'react';

const newsItems = [
  { text: 'Event: Charity Drive this Eid Al-Adha is active!', type: 'event' },
  { text: 'New Vacancy: Join us as a Senior Software Engineer (Lahore)', type: 'job' },
  { text: 'Latest Update: Our new official React website is live!', type: 'update' },
  { text: 'New Vacancy: Marketing Executive wanted - apply under Careers', type: 'job' },
  { text: 'Urgent: Sponsor clean water wells under Aqua Care program', type: 'urgent' }
];

export default function NewsTicker() {
  // Duplicate list to make scrolling infinite/seamless
  const tickerItems = [...newsItems, ...newsItems];

  return (
    <div className="relative bg-brand-green-dark text-white/90 text-xs py-2 overflow-hidden flex items-center border-b border-brand-green/30">
      <div className="absolute left-0 top-0 bottom-0 bg-brand-green-dark px-3 font-semibold text-yellow-400 z-10 flex items-center border-r border-brand-green/30 shadow-md uppercase tracking-wider">
        Latest Update
      </div>
      <div className="w-full pl-36 overflow-hidden relative">
        <div className="inline-block whitespace-nowrap animate-ticker">
          {tickerItems.map((item, idx) => (
            <span key={idx} className="mx-8 inline-flex items-center">
              <span className={`w-2 h-2 rounded-full mr-2 inline-block ${
                item.type === 'urgent' ? 'bg-red-500 animate-pulse' :
                item.type === 'job' ? 'bg-blue-400' :
                item.type === 'event' ? 'bg-brand-orange' : 'bg-green-400'
              }`} />
              <span className="hover:text-brand-orange transition-colors cursor-pointer font-medium">
                {item.text}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
