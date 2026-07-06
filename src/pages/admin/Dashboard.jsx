import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  FileUser,
  HeartHandshake,
  BookOpen,
  Image,
  Users,
  Compass
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem('pwo_admin_token');
      if (!token) {
        navigate('/admin/login');
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/admin/dashboard/stats`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await response.json();

        if (response.ok && data.success) {
          setStats(data.data);
        } else {
          setError(data.message || 'Failed to load panel statistics.');
        }
      } catch (err) {
        console.error('Stats fetch error:', err);
        setError('Database connection offline.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
        <div className="w-8 h-8 border-4 border-slate-700 border-t-brand-green rounded-full animate-spin" />
        <span className="text-xs font-bold font-mono">Assembling statistics console...</span>
      </div>
    );
  }

  const statItems = [
    {
      label: 'Contact Messages',
      count: stats?.contacts || 0,
      icon: MessageSquare,
      color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      path: '/admin/contact-messages'
    },
    {
      label: 'Applications',
      count: stats?.applications || 0,
      icon: FileUser,
      color: 'bg-brand-orange/10 text-brand-orange border-brand-orange/20',
      path: '/admin/applications'
    },
    {
      label: 'Donation Requests',
      count: stats?.donations || 0,
      icon: HeartHandshake,
      color: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      path: '/admin/donation-requests'
    },
    {
      label: 'Blog Posts',
      count: stats?.blogs || 0,
      icon: BookOpen,
      color: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      path: '/admin/blogs'
    },
    {
      label: 'Gallery Actions',
      count: stats?.gallery || 0,
      icon: Image,
      color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      path: '/admin/gallery'
    },
    {
      label: 'Verified Employees',
      count: stats?.employees || 0,
      icon: Users,
      color: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
      path: '/admin/employees'
    },
    {
      label: 'Newsletter subs',
      count: stats?.subscribers || 0,
      icon: Users,
      color: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
      path: '/admin/newsletter'
    }
  ];

  return (
    <div className="flex flex-col gap-8">
      
      {/* Welcome Banner */}
      <div>
        <h1 className="text-xl font-extrabold text-white uppercase tracking-tight">Console Overview</h1>
        <p className="text-slate-400 text-xs mt-1">
          Welcome to the People Welfare Organization web portal dashboard. Monitor recent activities and manage CMS contents below.
        </p>
      </div>

      {error && (
        <div className="bg-red-950/40 border border-red-500/30 text-red-400 text-xs font-semibold p-4 rounded-xl">
          {error}. Submissions and changes may not be persisted in the MySQL server.
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {statItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              onClick={() => navigate(item.path)}
              className="bg-slate-950 border border-slate-850 p-6 rounded-2xl flex items-center justify-between hover:border-slate-700 cursor-pointer hover:bg-slate-900/50 transition-all group shadow-md"
            >
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.label}</span>
                <span className="text-3xl font-extrabold text-white font-mono tracking-tight leading-none">
                  {item.count}
                </span>
              </div>
              <div className={`p-3.5 rounded-xl border shrink-0 ${item.color}`}>
                <Icon size={20} className="group-hover:scale-110 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Access panel */}
      <div className="bg-slate-950 border border-slate-850 rounded-3xl p-6 shadow-md mt-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Shortcuts Panel</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 text-xs font-bold">
          <button
            onClick={() => navigate('/admin/settings')}
            className="flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-850 rounded-2xl hover:border-brand-green hover:bg-slate-850 transition-all text-center gap-2"
          >
            <span className="text-slate-400">Settings</span>
          </button>
          <button
            onClick={() => navigate('/admin/email-templates')}
            className="flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-850 rounded-2xl hover:border-brand-green hover:bg-slate-850 transition-all text-center gap-2"
          >
            <span className="text-slate-400">Templates</span>
          </button>
          <button
            onClick={() => navigate('/admin/audit-reports')}
            className="flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-850 rounded-2xl hover:border-brand-green hover:bg-slate-850 transition-all text-center gap-2"
          >
            <span className="text-slate-400">Audits</span>
          </button>
          <button
            onClick={() => navigate('/admin/programs')}
            className="flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-850 rounded-2xl hover:border-brand-green hover:bg-slate-850 transition-all text-center gap-2"
          >
            <span className="text-slate-400">Programs</span>
          </button>
          <button
            onClick={() => navigate('/admin/campaigns')}
            className="flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-850 rounded-2xl hover:border-brand-green hover:bg-slate-850 transition-all text-center gap-2"
          >
            <span className="text-slate-400">Campaigns</span>
          </button>
          <button
            onClick={() => navigate('/admin/faqs')}
            className="flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-850 rounded-2xl hover:border-brand-green hover:bg-slate-850 transition-all text-center gap-2"
          >
            <span className="text-slate-400">FAQs</span>
          </button>
        </div>
      </div>

    </div>
  );
}
