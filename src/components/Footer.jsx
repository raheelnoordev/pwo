import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageSquare, ArrowRight, Heart, ShieldCheck } from 'lucide-react';
import { FacebookIcon, XIcon, InstagramIcon, YoutubeIcon, LinkedinIcon, WhatsappIcon } from './SocialIcons';

const brandColors = {
  facebook: '#1877F2',
  twitter: '#ffffff',
  x: '#ffffff',
  instagram: '#E4405F',
  youtube: '#FF0000',
  linkedin: '#0A66C2',
  whatsapp: '#25D366'
};

const renderSocialIcon = (platform, size = 16) => {
  switch (platform) {
    case 'facebook':
      return <FacebookIcon size={size} />;
    case 'twitter':
    case 'x':
      return <XIcon size={size} />;
    case 'instagram':
      return <InstagramIcon size={size} />;
    case 'youtube':
      return <YoutubeIcon size={size} />;
    case 'linkedin':
      return <LinkedinIcon size={size} />;
    case 'whatsapp':
      return <WhatsappIcon size={size} />;
    default:
      return null;
  }
};
import { contactInfo } from '../data/contactInfo';
import habibLogo from '../assets/images/banks_combined/payfast-logo.jpeg';
import easypaisaLogo from '../assets/images/banks_combined/easypisa-logo.jpeg';
import ublLogo from '../assets/images/banks_combined/ubl-bank-logo.jpeg';
import certPcp from '../assets/images/pcb-seal.png';
import certShariah from '../assets/images/shariah-seal.png';

import { quickLinks } from '../data/navigation'; // Wait, it's defined in navigationData or custom quickLinks in navigation.js!
import { quickLinks as navigationQuickLinks } from '../data/navigation';
import { donationBanks } from '../data/donationBanks';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setMessage('');
    try {
      const response = await fetch(`${API_BASE_URL}/public/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsSubscribed(true);
        setMessage('Thank you for subscribing! We will send you regular updates.');
        setEmail('');
        setTimeout(() => setIsSubscribed(false), 5000);
      } else {
        setMessage(data.message || 'Subscription failed. Please try again.');
      }
    } catch (err) {
      console.error('Newsletter error:', err);
      setMessage('Connection to server failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-350 border-t border-slate-800">

      {/* Top Newsletter Subscribe Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h3 className="text-xl font-bold text-white uppercase tracking-tight">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
              Stay updated with PWO's latest news, audits, emergency responses, and volunteer calls directly in your inbox.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="lg:col-span-6 flex gap-2">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white rounded-xl py-3 px-4 text-xs flex-1 placeholder-slate-500 focus:outline-none focus:border-brand-red transition-all"
              required
            />
            <button
              type="submit"
              className="bg-brand-red hover:bg-brand-red-dark text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md shadow-brand-red/20 hover:shadow-brand-red/35 shrink-0 cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>

        {(isSubscribed || (message && !isSubscribed)) && (
          <div className={`mt-4 p-3 border rounded-xl text-xs text-center font-medium ${isSubscribed
            ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400 animate-pulse'
            : 'bg-red-950/40 border-red-500/30 text-red-400'
            }`}>
            {message}
          </div>
        )}
      </div>

      {/* Main Footer Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">

        {/* Column 1: PWO Description */}
        <div className="lg:col-span-4">
          <Link to="/" className="flex items-center gap-2 mb-4 group focus-visible:outline-none">
            <div className="flex flex-col items-start">
              <span className="text-sm sm:text-base font-bold text-white tracking-normal font-sans group-hover:text-brand-green transition-colors">
                ادارہ برائے انسانی فلاح و بہبود
              </span>
              <span className="text-[9px] sm:text-[10px] font-black text-slate-400 tracking-wider uppercase group-hover:text-slate-200 transition-colors">
                People Welfare Organization
              </span>
            </div>
          </Link>
          <p className="text-slate-400 text-xs leading-relaxed mb-6">
            People Welfare Organization is a non-profit entity registered under Section 42 of the Companies Act 2017, Bearing License Number 3211.
          </p>
          <div className="flex flex-col gap-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              Get In Touch
            </h4>
            <div className="flex items-center gap-3">
              {Object.entries(contactInfo.socials).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:scale-105"
                  style={{
                    color: brandColors[platform] || '#94a3b8',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = brandColors[platform] || '#1f2937';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#1e293b'; // Slate-800/850 fallback
                    e.currentTarget.style.color = brandColors[platform] || '#94a3b8';
                  }}
                  title={platform}
                >
                  {renderSocialIcon(platform, 16)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="lg:col-span-2">
          <h4 className="text-white font-bold text-sm uppercase mb-4 tracking-wider">
            Quick Navigation
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            {navigationQuickLinks.map((link, idx) => (
              <li key={idx}>
                <Link
                  to={link.path}
                  className="text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ArrowRight size={12} className="text-brand-green-light" />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="lg:col-span-3">
          <h4 className="text-white font-bold text-sm uppercase mb-4 tracking-wider">
            Head Office
          </h4>
          <ul className="flex flex-col gap-3.5 text-slate-400 text-xs">
            <li className="flex gap-2">
              <MapPin size={16} className="text-brand-green shrink-0 mt-0.5" />
              <span className="leading-relaxed">{contactInfo.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-brand-green shrink-0" />
              <a href={`tel:${contactInfo.phone}`} className="hover:text-white text-xs whitespace-nowrap">
                {contactInfo.phoneFormatted}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-brand-green shrink-0" />
              <a href={`tel:${contactInfo.phone1}`} className="hover:text-white text-xs whitespace-nowrap">
                {contactInfo.phoneFormatted1}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-brand-green shrink-0" />
              <a href={`tel:${contactInfo.phone2}`} className="hover:text-white text-xs whitespace-nowrap">
                {contactInfo.phoneFormatted2}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-brand-green" />
              <a href={`mailto:${contactInfo.email}`} className="hover:text-white">
                {contactInfo.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Main Bank Info */}
        <div className="lg:col-span-3">
          <h4 className="text-white font-bold text-sm uppercase mb-4 tracking-wider">
            Secure Payment
          </h4>
          <p className="text-slate-400 text-[11px] leading-relaxed mb-4">
            Donate securely via our Secure Banking Partners:
          </p>
          <div className="flex gap-4 items-center mt-2 flex-wrap">
            <div className="bg-white p-2 rounded-lg h-12 w-24 flex items-center justify-center">
              <img src={habibLogo} alt="Bank Al Habib" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="bg-white p-2 rounded-lg h-12 w-24 flex items-center justify-center">
              <img src={easypaisaLogo} alt="Easypaisa" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="bg-white p-2 rounded-lg h-12 w-24 flex items-center justify-center">
              <img src={ublLogo} alt="UBL" className="max-h-full max-w-full object-contain" />
            </div>
          </div>
          <div className="mt-8">
            <h4 className="text-white font-bold text-sm uppercase mb-3 tracking-wider flex items-center gap-2">
              <ShieldCheck size={16} className="text-brand-green" />
              Certified By
            </h4>
            <div className="flex items-center gap-4 flex-wrap">
              <Link
                to="/credential"
                className="inline-block transition-transform duration-200 hover:scale-105 focus:outline-none"
                title="Pakistan Centre for Philanthropy - Seal of NPO Good Practice"
              >
                <img
                  src={certPcp}
                  alt="Pakistan Centre for Philanthropy - Seal of NPO Good Practice"
                  className="w-28 h-28 sm:w-32 sm:h-32 object-contain drop-shadow-md"
                />
              </Link>
              <Link
                to="/credential"
                className="inline-block transition-transform duration-200 hover:scale-105 focus:outline-none"
                title="Al-Kitab Shariah Advisory - Certificate of Shariah Compliance"
              >
                <img
                  src={certShariah}
                  alt="Al-Kitab Shariah Advisory - Certificate of Shariah Compliance"
                  className="w-28 h-28 sm:w-32 sm:h-32 object-contain drop-shadow-md"
                />
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Copyright row */}
      <div className="bg-slate-950 py-6 text-center text-xs text-slate-500 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>
            © {new Date().getFullYear()} People Welfare Organization. All Rights Reserved.
          </span>
          <span className="flex items-center gap-1.5 justify-center">
            Made with <Heart size={12} className="text-red-500" fill="currentColor" /> for Pakistan Welfare.
          </span>
        </div>
      </div>

    </footer>
  );
}
