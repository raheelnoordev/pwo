import React, { useState, useEffect } from 'react';
import { Settings, Save, Globe, Phone, Mail, MapPin, Map } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Custom inline SVG icons for brands to ensure compilation safety
const FacebookIcon = ({ size = 16, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ size = 16, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ size = 16, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const LinkedinIcon = ({ size = 16, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function SiteSettings() {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const fetchSettings = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/settings`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSettings(data.data);
      } else {
        setError(data.message || 'Failed to load site settings.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection failed. Database server may be offline.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');
    setSuccess('');
    const token = localStorage.getItem('pwo_admin_token');
    
    try {
      const response = await fetch(`${API_BASE_URL}/admin/settings`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(settings)
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess(data.message || 'Site configurations updated successfully!');
        fetchSettings();
        setTimeout(() => setSuccess(''), 4000);
      } else {
        setError(data.message || 'Failed to save site configurations.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection failure updating settings.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleInputChange = (key, val) => {
    setSettings({
      ...settings,
      [key]: val
    });
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-2 text-slate-400">
        <div className="w-6 h-6 border-2 border-slate-700 border-t-brand-green rounded-full animate-spin" />
        <span className="font-bold text-[10px] font-mono">Loading configuration settings...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 text-xs text-slate-350">
      
      <div>
        <h1 className="text-xl font-extrabold text-white uppercase tracking-tight">Site Configuration Control</h1>
        <p className="text-slate-450 text-[11px] mt-0.5">
          Update global metadata, contact desk parameters, office location details, and official social media hyper-links.
        </p>
      </div>

      {success && (
        <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl font-bold">
          {success}
        </div>
      )}

      {error && (
        <div className="bg-red-950/40 border border-red-500/30 text-red-400 p-4 rounded-xl font-bold">
          {error}
        </div>
      )}

      {/* Main Settings Form */}
      <form onSubmit={handleSave} className="bg-slate-950 border border-slate-850 p-6 rounded-3xl shadow-md flex flex-col gap-6">
        
        {/* Module 1: General Info */}
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-slate-900 pb-2 flex items-center gap-2">
            <Globe size={16} className="text-brand-orange" />
            <span>General Organization Details</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase">Website Identity (site_name)</label>
              <input
                type="text"
                required
                value={settings.site_name || ''}
                onChange={(e) => handleInputChange('site_name', e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase">Support WhatsApp Line</label>
              <input
                type="text"
                value={settings.whatsapp || ''}
                onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Module 2: Contact Info */}
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-slate-900 pb-2 flex items-center gap-2">
            <Phone size={16} className="text-brand-orange" />
            <span>Contact Desk Parameters</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase">Landline Phone</label>
              <input
                type="text"
                value={settings.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase">Desk Email Address</label>
              <input
                type="email"
                value={settings.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5 mt-4">
            <label className="text-slate-400 font-bold uppercase">Physical Address location</label>
            <textarea
              rows="2"
              value={settings.address || ''}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Module 3: Social Medias */}
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-slate-900 pb-2 flex items-center gap-2">
            <FacebookIcon size={16} className="text-brand-orange" />
            <span>Official Social Media hyperlinks</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase">Facebook Page</label>
              <input
                type="url"
                value={settings.facebook || ''}
                onChange={(e) => handleInputChange('facebook', e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none font-mono"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase">Instagram Profile</label>
              <input
                type="url"
                value={settings.instagram || ''}
                onChange={(e) => handleInputChange('instagram', e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none font-mono"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase">YouTube Channel</label>
              <input
                type="url"
                value={settings.youtube || ''}
                onChange={(e) => handleInputChange('youtube', e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none font-mono"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase">LinkedIn Company</label>
              <input
                type="url"
                value={settings.linkedin || ''}
                onChange={(e) => handleInputChange('linkedin', e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none font-mono"
              />
            </div>
          </div>
        </div>

        {/* Module 4: Maps */}
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-slate-900 pb-2 flex items-center gap-2">
            <Map size={16} className="text-brand-orange" />
            <span>Map Embed Configuration</span>
          </h3>
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 font-bold uppercase">Google Maps Embed HTML Source URL</label>
            <input
              type="text"
              value={settings.google_map_url || ''}
              onChange={(e) => handleInputChange('google_map_url', e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-white focus:outline-none font-mono"
            />
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end pt-4 border-t border-slate-900">
          <button
            type="submit"
            disabled={isSaving}
            className="bg-brand-green hover:bg-brand-green-light text-white font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 shadow-md shadow-brand-green/10 uppercase tracking-widest text-[10px] disabled:opacity-50"
          >
            <Save size={14} />
            <span>{isSaving ? 'Saving Configurations...' : 'Save Site Settings'}</span>
          </button>
        </div>

      </form>

    </div>
  );
}
