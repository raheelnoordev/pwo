import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ShieldCheck, AlertCircle } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If already logged in, redirect straight to dashboard
    const token = localStorage.getItem('pwo_admin_token');
    if (token) {
      navigate('/admin/dashboard');
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('pwo_admin_token', data.token);
        localStorage.setItem('pwo_admin_name', data.admin.name);
        localStorage.setItem('pwo_admin_role', data.admin.role);
        navigate('/admin/dashboard');
      } else {
        setError(data.message || 'Authentication failed. Please verify credentials.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Connection to backend API failed. Ensure the server is online.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-green/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        
        {/* Logo/Icon Area */}
        <div className="flex flex-col items-center gap-2 text-center mb-8">
          <div className="bg-brand-green/15 text-brand-green border border-brand-green/20 p-3 rounded-2xl shadow-xl flex items-center justify-center">
            <ShieldCheck size={32} />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight uppercase mt-2">PWO Admin Control</h1>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest">
            Enter administrative credentials to sign in
          </p>
        </div>

        {/* Login Form Card */}
        <div className="bg-slate-900 border border-slate-850 p-8 rounded-3xl shadow-2xl relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-green to-brand-orange rounded-t-3xl" />

          {error && (
            <div className="bg-red-950/40 border border-red-500/30 text-red-400 text-xs font-medium p-3.5 rounded-xl flex items-start gap-2.5 mb-6">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-5 text-xs font-medium">
            
            {/* Email Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase tracking-wide">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="admin@pwopak.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-brand-green rounded-xl py-3 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none transition-colors"
                  disabled={loading}
                />
                <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-650" />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 font-bold uppercase tracking-wide">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-brand-green rounded-xl py-3 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none transition-colors"
                  disabled={loading}
                />
                <Lock size={16} className="absolute left-3.5 top-3.5 text-slate-650" />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-green hover:bg-brand-green-light text-white font-bold py-3.5 rounded-xl transition-all mt-3 flex items-center justify-center gap-2 shadow-lg shadow-brand-green/10 disabled:opacity-50 uppercase tracking-widest text-[10px]"
            >
              <span>{loading ? 'Verifying...' : 'Sign In To Panel'}</span>
            </button>

          </form>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <a href="/" className="text-slate-500 hover:text-slate-350 text-xs font-semibold uppercase tracking-wider border-b border-transparent hover:border-slate-350 pb-0.5 transition-all">
            ← Return to public website
          </a>
        </div>

      </div>
    </div>
  );
}
