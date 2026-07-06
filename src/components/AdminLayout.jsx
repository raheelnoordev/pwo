import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  FileUser,
  HeartHandshake,
  FolderOpen,
  Award,
  BookOpen,
  Image,
  HelpCircle,
  Users,
  FileSpreadsheet,
  Settings,
  Mail,
  ListTodo,
  LogOut,
  Menu,
  X,
  Compass
} from 'lucide-react';

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const adminName = localStorage.getItem('pwo_admin_name') || 'Administrator';
  const adminRole = localStorage.getItem('pwo_admin_role') || 'SuperAdmin';

  const menuGroups = [
    {
      title: 'Core Operations',
      items: [
        { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Messages Desk', path: '/admin/contact-messages', icon: MessageSquare },
        { label: 'Applications', path: '/admin/applications', icon: FileUser },
        { label: 'Donations Request', path: '/admin/donation-requests', icon: HeartHandshake }
      ]
    },
    {
      title: 'Content CMS',
      items: [
        { label: 'Welfare Programs', path: '/admin/programs', icon: FolderOpen },
        { label: 'Campaigns', path: '/admin/campaigns', icon: Award },
        { label: 'Blogs & News', path: '/admin/blogs', icon: BookOpen },
        { label: 'Gallery Photo', path: '/admin/gallery', icon: Image },
        { label: 'FAQs List', path: '/admin/faqs', icon: HelpCircle }
      ]
    },
    {
      title: 'Governance & Verification',
      items: [
        { label: 'Employee Check', path: '/admin/employees', icon: Users },
        { label: 'Audit Reports', path: '/admin/audit-reports', icon: FileSpreadsheet },
        { label: 'Registrations', path: '/admin/registrations', icon: Compass }
      ]
    },
    {
      title: 'System Settings',
      items: [
        { label: 'Site Settings', path: '/admin/settings', icon: Settings },
        { label: 'Email Templates', path: '/admin/email-templates', icon: Mail },
        { label: 'Email Logs', path: '/admin/email-logs', icon: ListTodo },
        { label: 'Newsletter', path: '/admin/newsletter', icon: Users }
      ]
    }
  ];

  React.useEffect(() => {
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      try {
        const response = await originalFetch(...args);
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('pwo_admin_token');
          localStorage.removeItem('pwo_admin_name');
          localStorage.removeItem('pwo_admin_role');
          window.location.href = '/admin/login';
        }
        return response;
      } catch (err) {
        return Promise.reject(err);
      }
    };
    return () => {
      window.fetch = originalFetch;
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('pwo_admin_token');
    localStorage.removeItem('pwo_admin_name');
    localStorage.removeItem('pwo_admin_role');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col lg:flex-row relative">
      
      {/* Mobile Sidebar Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Top Header (Sticky) */}
      <div className="lg:hidden sticky top-0 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 flex justify-between items-center z-30 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-sm font-black text-brand-green uppercase tracking-wider">PWO</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Admin Console</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/" className="text-[10px] text-slate-300 hover:text-white border border-slate-800 px-2.5 py-1 rounded-lg bg-slate-900 transition-all font-semibold">
            View Site
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-300 hover:text-white p-1.5 rounded-lg border border-slate-800 bg-slate-900 flex items-center justify-center"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed lg:sticky top-0 left-0 bottom-0 w-64 h-screen bg-slate-950 border-r border-slate-900 flex flex-col justify-between z-50 transition-transform duration-300 ease-in-out transform lg:transform-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          
          {/* Brand/Title */}
          <div className="p-6 border-b border-slate-900/60 flex justify-between items-center">
            <div>
              <h1 className="text-sm font-black text-white uppercase tracking-tight">People Welfare</h1>
              <span className="text-[10px] font-bold text-brand-orange uppercase tracking-wider block mt-0.5">
                Control Panel Console
              </span>
            </div>
            {/* Close button inside sidebar for mobile */}
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-900"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Groups */}
          <nav className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin">
            {menuGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="mb-6 last:mb-2">
                <h3 className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest px-3 mb-2">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-1">
                  {group.items.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          onClick={() => setIsOpen(false)}
                          className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all border-l-4 ${
                            isActive
                              ? 'bg-brand-green text-white font-bold shadow-md shadow-brand-green/10 border-brand-orange pl-2'
                              : 'text-slate-400 hover:text-white hover:bg-slate-900 border-transparent hover:border-slate-800'
                          }`}
                        >
                          <Icon size={15} className={isActive ? 'text-white' : 'text-slate-400'} />
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          {/* User Info Profile Footer */}
          <div className="p-4 border-t border-slate-900 bg-slate-950 flex flex-col gap-3">
            <div className="flex items-center gap-3 bg-slate-900/50 p-2.5 rounded-xl border border-slate-900">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-brand-orange text-xs shadow-inner">
                {adminName[0]?.toUpperCase() || 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-white truncate">{adminName}</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">{adminRole}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-red-950 hover:text-red-400 text-slate-400 border border-slate-850 hover:border-red-900/30 text-xs font-bold py-2.5 rounded-xl transition-all"
            >
              <LogOut size={13} />
              <span>Log out</span>
            </button>
          </div>

        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-h-screen overflow-x-hidden">
        
        {/* Top Header Bar (Desktop Only) */}
        <header className="bg-slate-950 border-b border-slate-900 px-6 py-4 hidden lg:flex justify-between items-center sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              People Welfare Organization (PWO)
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link to="/" className="text-slate-400 hover:text-white font-bold border border-slate-800 px-3.5 py-1.5 rounded-lg hover:bg-slate-900 transition-all">
              View Website
            </Link>
            <span className="text-slate-700">|</span>
            <span className="text-emerald-500 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>System Online</span>
            </span>
          </div>
        </header>

        {/* Dynamic Inner View Pages */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 bg-slate-900">
          {children}
        </main>
      </div>

    </div>
  );
}
