import React, { useState, useEffect } from 'react';
import { X, AlertTriangle } from 'lucide-react';

export default function DevelopmentModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check session storage to see if user has already dismissed the popup in this session
    const dismissed = sessionStorage.getItem('pwo_dev_modal_dismissed');
    if (!dismissed) {
      // Small timeout to give page a chance to render
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    sessionStorage.setItem('pwo_dev_modal_dismissed', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl border border-slate-100 max-w-md w-full shadow-2xl p-6 relative overflow-hidden transform transition-all duration-300 scale-100">
        
        {/* Accent Top Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-orange to-amber-500" />
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Warning Icon and Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-brand-orange/10 p-2.5 rounded-full text-brand-orange flex items-center justify-center">
            <AlertTriangle size={24} className="animate-pulse" />
          </div>
          <h2 className="text-lg font-bold text-slate-800 tracking-tight uppercase">
            Website Under Development
          </h2>
        </div>

        {/* Modal Body */}
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          Our website is currently under development. Some content may be incomplete or incorrect. We apologize for any inconvenience.
        </p>

        {/* Action Button */}
        <button
          onClick={handleClose}
          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold text-sm py-2.5 px-4 rounded-xl shadow-md transition-colors"
        >
          I Understand & Proceed
        </button>
      </div>
    </div>
  );
}
