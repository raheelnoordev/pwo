import React, { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, Download, Trash2, CheckCircle2, ChevronRight, X, AlertTriangle, Briefcase, FileText } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedApp, setSelectedApp] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const fetchApplications = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/applications`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setApplications(data.data);
      } else {
        setError(data.message || 'Failed to load applications.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection failed connecting to server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleUpdateStatus = async (id, nextStatus) => {
    const token = localStorage.getItem('pwo_admin_token');
    
    try {
      const response = await fetch(`${API_BASE_URL}/admin/applications/${id}/status`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: nextStatus })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess('Status updated.');
        fetchApplications();
        if (selectedApp && selectedApp.ApplicationId === id) {
          setSelectedApp({ ...selectedApp, Status: nextStatus });
        }
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/applications/${deleteId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess('Application deleted.');
        setDeleteId(null);
        setSelectedApp(null);
        fetchApplications();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to delete application.');
      }
    } catch (err) {
      console.error(err);
      setError('Network request error.');
    }
  };

  const filteredApps = activeFilter === 'All' 
    ? applications 
    : applications.filter(a => a.ApplicationType === activeFilter);

  const filters = ['All', 'Volunteer', 'Career', 'CSRPartner', 'ExecutiveMember', 'Partner'];

  const getCVUrl = (filePath) => {
    if (!filePath) return '#';
    // If it's a relative path starting with /uploads, prepend the backend host
    if (filePath.startsWith('/uploads') || filePath.startsWith('uploads')) {
      const baseHost = API_BASE_URL.replace('/api', '');
      return `${baseHost}${filePath.startsWith('/') ? '' : '/'}${filePath}`;
    }
    return filePath;
  };

  return (
    <div className="flex flex-col gap-6 text-xs text-slate-350">
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-extrabold text-white uppercase tracking-tight">Public Applications</h1>
          <p className="text-slate-450 text-[11px] mt-0.5">
            Review volunteer signups, career applications, CV uploads, CSR partnerships, and board registration forms.
          </p>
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

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => {
              setActiveFilter(filter);
              setSelectedApp(null);
            }}
            className={`px-3 py-2 rounded-xl transition-all font-semibold ${
              activeFilter === filter
                ? 'bg-slate-800 text-white border-b-2 border-brand-green'
                : 'text-slate-450 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            {filter === 'All' ? 'All Applications' : filter}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center gap-2">
          <div className="w-6 h-6 border-2 border-slate-700 border-t-brand-green rounded-full animate-spin" />
          <span className="font-bold text-[10px] text-slate-450 font-mono">Loading records...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Applications list table */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-850 rounded-3xl overflow-hidden shadow-md">
            {filteredApps.length === 0 ? (
              <div className="p-12 text-center text-slate-500 font-bold">
                No applications found for this category.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-400 bg-slate-900/30 font-bold uppercase tracking-wider">
                      <th className="py-4 px-6">Applicant / Company</th>
                      <th className="py-4 px-6">Type</th>
                      <th className="py-4 px-6">Attachment</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 font-medium">
                    {filteredApps.map((app) => (
                      <tr
                        key={app.ApplicationId}
                        onClick={() => setSelectedApp(app)}
                        className={`hover:bg-slate-900/30 cursor-pointer ${
                          selectedApp && selectedApp.ApplicationId === app.ApplicationId ? 'bg-slate-900/50' : ''
                        }`}
                      >
                        <td className="py-4 px-6">
                          <div className="flex flex-col min-w-0">
                            <span className="text-white font-bold truncate max-w-[150px]">
                              {app.FullName || app.CompanyName || 'No Name'}
                            </span>
                            <span className="text-slate-500 text-[10px] truncate max-w-[150px]">{app.Email}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="bg-slate-900 text-slate-300 border border-slate-800 px-2 py-0.5 rounded-md font-semibold">
                            {app.ApplicationType}
                          </span>
                        </td>
                        <td className="py-4 px-6 font-mono text-slate-450">
                          {app.CVFile ? (
                            <a
                              href={getCVUrl(app.CVFile)}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-brand-orange hover:underline flex items-center gap-1 font-bold"
                            >
                              <Download size={12} />
                              <span>Download CV</span>
                            </a>
                          ) : (
                            <span className="text-slate-650">None</span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            app.Status === 'Pending' 
                              ? 'bg-slate-900 text-slate-400' 
                              : app.Status === 'Reviewed'
                              ? 'bg-blue-950 text-blue-400'
                              : app.Status === 'Accepted'
                              ? 'bg-emerald-950 text-emerald-400'
                              : 'bg-red-950 text-red-400'
                          }`}>
                            {app.Status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteId(app.ApplicationId);
                            }}
                            className="bg-slate-900 hover:bg-red-950 hover:text-red-400 text-slate-400 border border-slate-850 hover:border-red-900/30 py-1.5 px-2.5 rounded-lg flex items-center justify-center inline-block"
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

          {/* Details sidecard */}
          <div className="bg-slate-950 border border-slate-850 rounded-3xl p-6 shadow-md">
            {selectedApp ? (
              <div className="flex flex-col gap-5">
                <div className="border-b border-slate-850 pb-4">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                    Application Review
                  </span>
                  <h3 className="text-white font-extrabold text-sm uppercase leading-tight">
                    {selectedApp.FullName || selectedApp.CompanyName}
                  </h3>
                  <span className="text-[9.5px] font-bold text-brand-orange mt-1 block">
                    Type: {selectedApp.ApplicationType}
                  </span>
                </div>

                <div className="flex flex-col gap-3 text-[11px]">
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-slate-500" />
                    <span className="text-slate-400 truncate font-semibold">{selectedApp.Email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-slate-500" />
                    <span className="text-slate-400 font-mono">{selectedApp.Phone}</span>
                  </div>
                  {selectedApp.City && (
                    <div className="flex justify-between border-b border-slate-900 pb-1.5">
                      <span className="text-slate-500 font-bold">City / Location</span>
                      <span className="text-white font-semibold">{selectedApp.City}</span>
                    </div>
                  )}
                  {selectedApp.Profession && (
                    <div className="flex justify-between border-b border-slate-900 pb-1.5">
                      <span className="text-slate-500 font-bold">Profession</span>
                      <span className="text-white font-semibold">{selectedApp.Profession}</span>
                    </div>
                  )}
                  {selectedApp.PositionApplied && (
                    <div className="flex justify-between border-b border-slate-900 pb-1.5">
                      <span className="text-slate-500 font-bold">Position / Program</span>
                      <span className="text-white font-semibold">{selectedApp.PositionApplied}</span>
                    </div>
                  )}
                  {selectedApp.CompanyName && (
                    <div className="flex justify-between border-b border-slate-900 pb-1.5">
                      <span className="text-slate-500 font-bold">Corporate Entity</span>
                      <span className="text-white font-semibold">{selectedApp.CompanyName}</span>
                    </div>
                  )}
                  {selectedApp.Website && (
                    <div className="flex justify-between border-b border-slate-900 pb-1.5">
                      <span className="text-slate-500 font-bold">Website URL</span>
                      <a href={selectedApp.Website} target="_blank" rel="noreferrer" className="text-brand-orange font-mono hover:underline">{selectedApp.Website}</a>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-slate-500" />
                    <span className="text-slate-450 font-mono">
                      Received: {new Date(selectedApp.CreatedAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                {selectedApp.Message && (
                  <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 text-xs leading-relaxed text-slate-350 whitespace-pre-wrap mt-2">
                    <strong className="text-white font-bold block mb-1">Notes / Objectives:</strong>
                    {selectedApp.Message}
                  </div>
                )}

                {selectedApp.CVFile && (
                  <a
                    href={getCVUrl(selectedApp.CVFile)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-850 text-white font-bold py-2.5 rounded-xl border border-slate-800 transition-colors shadow-sm"
                  >
                    <Briefcase size={14} className="text-brand-orange" />
                    <span>Download CV / Resume File</span>
                  </a>
                )}

                <div className="flex flex-col gap-2 mt-3 pt-4 border-t border-slate-850">
                  <span className="text-[10px] font-bold text-slate-450 uppercase">Update Application Status</span>
                  <div className="grid grid-cols-2 gap-2">
                    {['Pending', 'Reviewed', 'Accepted', 'Rejected'].map((status) => (
                      <button
                        key={status}
                        onClick={() => handleUpdateStatus(selectedApp.ApplicationId, status)}
                        className={`py-1.5 rounded-lg font-bold border transition-all ${
                          selectedApp.Status === status
                            ? 'bg-brand-green text-white border-brand-green'
                            : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border-slate-850'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setDeleteId(selectedApp.ApplicationId)}
                    className="w-full bg-red-950 text-red-400 hover:bg-red-900 font-bold py-2 rounded-xl border border-red-900/30 transition-colors mt-2"
                  >
                    Delete application
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 font-bold">
                Select an application to show full profile details.
              </div>
            )}
          </div>

        </div>
      )}

      {/* Delete confirm Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-850 max-w-sm w-full rounded-2xl p-6 shadow-2xl flex flex-col items-center text-center gap-4">
            <div className="bg-red-950 text-red-500 p-3 rounded-full border border-red-900/30">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-white font-bold text-sm uppercase">Delete Application Confirmation</h3>
            <p className="text-slate-450 leading-relaxed text-[11px]">
              Are you sure you want to delete this applicant file? This action is permanent.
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
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
