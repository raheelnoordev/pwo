import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

export default function NavbarDropdown({ menu, toggleMobileMenu }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeTimer = useRef(null);

  const handleMouseEnter = () => {
    // Cancel any pending close so moving from trigger → dropdown keeps it open
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    // Delay closing so the mouse has time to travel into the dropdown panel
    closeTimer.current = setTimeout(() => {
      setIsOpen(false);
    }, 120);
  };

  return (
    <div
      className="relative group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 w-full py-2 text-slate-700 hover:text-brand-green font-medium transition-colors text-left"
      >
        <span>{menu.name}</span>
        <ChevronDown
          size={14}
          className={`transform transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-brand-green' : 'text-slate-400'
          }`}
        />
      </button>

      {/* Dropdown Menu Container */}
      {/* Extra top padding creates an invisible bridge so mousing from the
          trigger button into the list doesn't fire a mouseLeave on the wrapper */}
      <div
        className={`absolute left-0 pt-2 w-56 z-50 transition-all duration-200 origin-top-left ${
          isOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible pointer-events-none'
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="rounded-xl bg-white border border-slate-100 shadow-xl py-2">
          {menu.submenu.map((item, idx) => (
            <Link
              key={idx}
              to={item.path}
              onClick={() => {
                setIsOpen(false);
                if (toggleMobileMenu) toggleMobileMenu();
              }}
              className="block px-4 py-2 text-sm text-slate-600 hover:bg-brand-green/5 hover:text-brand-green font-medium transition-colors border-l-2 border-transparent hover:border-brand-green"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
