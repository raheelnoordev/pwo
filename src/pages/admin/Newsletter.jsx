import React, { useState, useEffect } from 'react';
import { Mail, Search, Trash2, Calendar, AlertTriangle, RefreshCw } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function Newsletter() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const fetchSubscribers = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/newsletter-subscribers`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSubscribers(data.data);
      } else {
        setError(data.message || 'Failed to load newsletter subscribers.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection failure connecting to server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/newsletter-subscribers/${deleteId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess('Subscriber unsubscribed and removed successfully.');
        setDeleteId(null);
        fetchSubscribers();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to unsubscribe subscriber.');
      }
    } catch (err) {
      console.error(err);
      setError('Network request failure.');
    }
  };

  const filteredSubscribers = subscribers.filter(sub => 
    sub.Email && sub.Email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 text-xs text-slate-350">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white uppercase tracking-tight font-sans">Newsletter Subscribers</h1>
          <p className="text-slate-450 text-[11px] mt-0.5">
            Manage users subscribed to updates. You can search lists or unsubscribe emails.
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-850 flex flex-col items-center">
            <span className="text-[10px] text-slate-500 uppercase font-bold">Total Subscribers</span>
            <span className="text-sm font-extrabold text-white mt-0.5">{subscribers.length}</span>
          </div>
          <button
            onClick={fetchSubscribers}
            className="flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-900 text-white font-bold py-2.5 px-4 rounded-xl border border-slate-800 transition-all"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin text-brand-orange' : 'text-slate-400'} />
            <span>Refresh</span>
          </button>
        </div>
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

      {/* Search Bar */}
      <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4 flex items-center gap-3">
        <Search size={16} className="text-slate-500" />
        <input
          type="text"
          placeholder="Filter by subscriber email address..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent border-none outline-none text-white text-xs w-full placeholder-slate-650"
        />
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center gap-2">
          <div className="w-6 h-6 border-2 border-slate-700 border-t-brand-green rounded-full animate-spin" />
          <span className="font-bold text-[10px] text-slate-450 font-mono">Loading subscribers...</span>
        </div>
      ) : (
        <div className="bg-slate-950 border border-slate-850 rounded-3xl overflow-hidden shadow-md">
          {filteredSubscribers.length === 0 ? (
            <div className="p-12 text-center text-slate-500 font-bold">
              No newsletter subscribers found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="border-b border-slate-850 text-slate-400 bg-slate-900/30 font-bold uppercase tracking-wider">
                    <th className="py-4 px-6">Subscriber ID</th>
                    <th className="py-4 px-6">Email Address</th>
                    <th className="py-4 px-6">Subscribed Date</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850 font-medium">
                  {filteredSubscribers.map((sub) => (
                    <tr key={sub.SubscriberId} className="hover:bg-slate-900/10">
                      <td className="py-4 px-6 font-mono text-slate-500">
                        #{sub.SubscriberId}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Mail size={12} className="text-brand-orange" />
                          <span className="text-white font-bold">{sub.Email}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-mono text-slate-450">
                        {new Date(sub.CreatedAt).toLocaleString()}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          sub.IsActive == 1
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                            : 'bg-slate-500/15 text-slate-400 border border-slate-500/20'
                        }`}>
                          {sub.IsActive == 1 ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => setDeleteId(sub.SubscriberId)}
                          className="bg-slate-900 hover:bg-red-950 hover:text-red-400 text-slate-400 border border-slate-850 hover:border-red-900/30 py-1.5 px-2.5 rounded-lg flex items-center justify-center inline-block"
                          title="Remove subscriber"
                        >
                          <Trash2 size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Delete confirm Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-850 max-w-sm w-full rounded-2xl p-6 shadow-2xl flex flex-col items-center text-center gap-4">
            <div className="bg-red-950 text-red-500 p-3 rounded-full border border-red-900/30">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-white font-bold text-sm uppercase">Unsubscribe User</h3>
            <p className="text-slate-450 leading-relaxed text-[11px]">
              Are you sure you want to remove this email address from the newsletter subscribers list?
            </p>
            <div className="flex justify-center gap-3 w-full mt-2">
              <button
                onClick={() => setDeleteId(null)}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded-xl flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-650 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-xl flex-1"
              >
                Unsubscribe
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
