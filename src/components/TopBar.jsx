import React from 'react';
import { Mail, Phone, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contactInfo } from '../data/contactInfo';
import NewsTicker from './NewsTicker';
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

const renderSocialIcon = (platform, size = 14) => {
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

export default function TopBar() {
  return (
    <div className="w-full flex flex-col">
      {/* Top Bar Contacts and Socials */}
      <div className="bg-brand-dark text-slate-350 text-xs py-2 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-2 border-b border-slate-700/50">
        {/* Contact info links */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`tel:${contactInfo.phone}`}
            className="flex items-center gap-1.5 text-white transition-colors"
          >
            <Phone size={14} className="text-brand-green-light" />
            <span>{contactInfo.phoneFormatted}</span>
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="flex items-center gap-1.5 text-white transition-colors"
          >
            <Mail size={14} className="text-brand-green-light" />
            <span>{contactInfo.email}</span>
          </a>
        </div>

        {/* Social media links & Donate button */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-3">
            {Object.entries(contactInfo.socials).map(([platform, url]) => {
              let label = platform.charAt(0).toUpperCase() + platform.slice(1);
              return (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all hover:scale-110 capitalize"
                  style={{ color: brandColors[platform] || '#94a3b8' }}
                  title={label}
                >
                  {renderSocialIcon(platform, 14)}
                </a>
              );
            })}
          </div>

          <Link
            to="/ways-to-donate"
            className="flex items-center gap-1.5 bg-white hover:bg-emerald-50 text-brand-green font-extrabold px-3 py-1 rounded-full text-[10px] sm:text-xs transition-all duration-300 shadow-sm border border-emerald-100 shrink-0"
          >
            <Globe size={12} className="text-brand-green-light" />
            <span>DONATE WORLDWIDE</span>
          </Link>
        </div>
      </div>

      {/* Scrolling News Ticker */}
      <NewsTicker />
    </div>
  );
}
