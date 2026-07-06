import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Heart } from 'lucide-react';
import { navigationData } from '../data/navigation';
import NavbarDropdown from './NavbarDropdown';
import logoImg from '../assets/images/pwo_logo.png';

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Scroll detection to update header styles
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
    setExpandedMobileMenu(null);
  }, [location]);

  const toggleMobileSubmenu = (menuName) => {
    if (expandedMobileMenu === menuName) {
      setExpandedMobileMenu(null);
    } else {
      setExpandedMobileMenu(menuName);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${scrolled
          ? 'glass-nav py-2 border-b border-slate-200/60 shadow-md'
          : 'bg-white py-4 border-b border-slate-100 shadow-sm'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-xl p-1 group"
        >
          <img
            src={logoImg}
            alt="PWO Logo"
            className="h-14 sm:h-16 w-auto object-contain transition-all duration-300 ease-out group-hover:scale-103 group-focus-within:scale-103"
          />
          <div className="flex flex-col items-center text-center">
            <span className="text-sm sm:text-base font-bold text-brand-black leading-tight tracking-normal font-sans group-hover:text-brand-green-light transition-colors">
              ادارہ برائے انسانی فلاح و بہبود
            </span>
            <span className="text-[9px] sm:text-[10px] font-black text-brand-green tracking-wider uppercase group-hover:text-slate-600 transition-colors">
              People Welfare Organization
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Link Items */}
        <nav className="hidden lg:flex items-center gap-6">
          {navigationData.map((menu, index) => {
            if (menu.submenu) {
              return (
                <NavbarDropdown
                  key={index}
                  menu={menu}
                  toggleMobileMenu={() => setIsMobileOpen(false)}
                />
              );
            }
            const isActive = location.pathname === menu.path;
            return (
              <Link
                key={index}
                to={menu.path}
                className={`text-sm font-medium transition-colors py-2 border-b-2 ${isActive
                    ? 'text-brand-green border-brand-green font-semibold'
                    : 'text-slate-600 hover:text-brand-green border-transparent hover:border-brand-green/30'
                  }`}
              >
                {menu.name}
              </Link>
            );
          })}
        </nav>

        {/* Donate Now Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            to="/ways-to-donate"
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-brand-red to-brand-red-light text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-lg shadow-brand-red/20 hover:from-brand-red-dark hover:to-brand-red hover:shadow-brand-red/35 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Heart size={16} fill="currentColor" />
            <span>DONATE NOW</span>
          </Link>

          {/* Mobile Hamburger toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden text-slate-600 hover:text-brand-green p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Responsive Overlay) */}
      <div
        className={`lg:hidden fixed inset-0 top-[73px] bg-slate-900/40 backdrop-blur-sm z-30 transition-opacity duration-300 ${isMobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          }`}
        onClick={() => setIsMobileOpen(false)}
      >
        <div
          className={`w-4/5 max-w-sm bg-white h-[calc(100vh-73px)] border-r border-slate-100 p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Menu link lists */}
          <div className="flex-1 overflow-y-auto pr-2">
            <nav className="flex flex-col gap-3">
              {navigationData.map((menu, index) => {
                if (menu.submenu) {
                  const isExpanded = expandedMobileMenu === menu.name;
                  return (
                    <div key={index} className="flex flex-col border-b border-slate-50 pb-2">
                      <button
                        onClick={() => toggleMobileSubmenu(menu.name)}
                        className="flex justify-between items-center w-full py-2 text-slate-700 font-medium hover:text-brand-green text-left"
                      >
                        <span>{menu.name}</span>
                        <ChevronDown
                          size={16}
                          className={`transform transition-transform ${isExpanded ? 'rotate-180 text-brand-green' : 'text-slate-400'
                            }`}
                        />
                      </button>
                      <div
                        className={`flex flex-col pl-4 gap-2 overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[300px] mt-2 opacity-100' : 'max-h-0 opacity-0'
                          }`}
                      >
                        {menu.submenu.map((item, subIdx) => (
                          <Link
                            key={subIdx}
                            to={item.path}
                            className="py-1 text-sm text-slate-500 hover:text-brand-green transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }

                const isActive = location.pathname === menu.path;
                return (
                  <Link
                    key={index}
                    to={menu.path}
                    className={`block py-2 text-slate-700 font-medium border-b border-slate-50 hover:text-brand-green ${isActive ? 'text-brand-green font-semibold' : ''
                      }`}
                  >
                    {menu.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Quick links & CTA in mobile drawer */}
          <div className="mt-auto border-t border-slate-100 pt-4 flex flex-col gap-4">
            <Link
              to="/ways-to-donate"
              className="w-full flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white py-3 rounded-xl font-bold transition-all shadow-md shadow-brand-red/20 hover:shadow-brand-red/35"
            >
              <Heart size={18} fill="currentColor" />
              <span>DONATE NOW</span>
            </Link>
            <div className="text-center text-xs text-slate-400 font-medium">
              Registered NGO under Government of Pakistan
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
