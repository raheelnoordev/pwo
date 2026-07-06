import React, { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, Trash2, CheckCircle2, ChevronRight, X, AlertTriangle } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function ContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const fetchMessages = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/contact-messages`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setMessages(data.data);
      } else {
        setError(data.message || 'Failed to load contact messages.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection failure connecting to server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleUpdateStatus = async (id, currentStatus) => {
    const token = localStorage.getItem('pwo_admin_token');
    const nextStatus = currentStatus === 'New' ? 'Read' : currentStatus === 'Read' ? 'Replied' : 'New';
    
    try {
      const response = await fetch(`${API_BASE_URL}/admin/contact-messages/${id}/status`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: nextStatus })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess('Status updated successfully.');
        fetchMessages();
        if (selectedMsg && selectedMsg.ContactId === id) {
          setSelectedMsg({ ...selectedMsg, Status: nextStatus });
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
      const response = await fetch(`${API_BASE_URL}/admin/contact-messages/${deleteId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess('Message deleted successfully.');
        setDeleteId(null);
        setSelectedMsg(null);
        fetchMessages();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to delete message.');
      }
    } catch (err) {
      console.error(err);
      setError('Network request failure.');
    }
  };

  return (
    <div className="flex flex-col gap-6 text-xs text-slate-350">
      
      <div>
        <h1 className="text-xl font-extrabold text-white uppercase tracking-tight font-sans">Contact Desk Messages</h1>
        <p className="text-slate-450 text-[11px] mt-0.5">
          View inquiries, update follow-up statuses, and manage user contact records.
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

      {loading ? (
        <div className="py-20 flex flex-col items-center gap-2">
          <div className="w-6 h-6 border-2 border-slate-700 border-t-brand-green rounded-full animate-spin" />
          <span className="font-bold text-[10px] text-slate-450 font-mono">Loading messages...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Messages table list */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-850 rounded-3xl overflow-hidden shadow-md">
            {messages.length === 0 ? (
              <div className="p-12 text-center text-slate-500 font-bold">
                No contact messages found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-400 bg-slate-900/30 font-bold uppercase tracking-wider">
                      <th className="py-4 px-6">Sender</th>
                      <th className="py-4 px-6">Subject</th>
                      <th className="py-4 px-6">Date</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 font-medium">
                    {messages.map((msg) => (
                      <tr
                        key={msg.ContactId}
                        onClick={() => setSelectedMsg(msg)}
                        className={`hover:bg-slate-900/30 cursor-pointer ${
                          selectedMsg && selectedMsg.ContactId === msg.ContactId ? 'bg-slate-900/50' : ''
                        }`}
                      >
                        <td className="py-4 px-6">
                          <div className="flex flex-col min-w-0">
                            <span className="text-white font-bold truncate max-w-[150px]">{msg.Name}</span>
                            <span className="text-slate-500 text-[10px] truncate max-w-[150px]">{msg.Email}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-slate-300 font-semibold truncate max-w-[150px]">
                          {msg.Subject}
                        </td>
                        <td className="py-4 px-6 font-mono text-slate-450">
                          {new Date(msg.CreatedAt).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-6">
                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateStatus(msg.ContactId, msg.Status);
                            }}
                            className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold cursor-pointer transition-all ${
                              msg.Status === 'New'
                                ? 'bg-brand-orange/15 text-brand-orange border border-brand-orange/20'
                                : msg.Status === 'Read'
                                ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                                : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                            }`}
                            title="Click to toggle status"
                          >
                            {msg.Status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteId(msg.ContactId);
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
            {selectedMsg ? (
              <div className="flex flex-col gap-5">
                <div className="border-b border-slate-850 pb-4">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                    Message Detail View
                  </span>
                  <h3 className="text-white font-extrabold text-sm uppercase leading-tight">
                    {selectedMsg.Subject}
                  </h3>
                </div>

                <div className="flex flex-col gap-3 text-[11px]">
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-brand-orange" />
                    <span className="text-slate-400 truncate font-semibold">{selectedMsg.Email}</span>
                  </div>
                  {selectedMsg.Phone && (
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-brand-orange" />
                      <span className="text-slate-400 font-mono">{selectedMsg.Phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-brand-orange" />
                    <span className="text-slate-400 font-mono">
                      {new Date(selectedMsg.CreatedAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 text-xs leading-relaxed text-slate-300 whitespace-pre-wrap mt-2">
                  {selectedMsg.Message}
                </div>

                <div className="flex gap-2.5 mt-3 pt-4 border-t border-slate-850">
                  <button
                    onClick={() => handleUpdateStatus(selectedMsg.ContactId, selectedMsg.Status)}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 rounded-xl border border-slate-800 flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 size={13} />
                    <span>Mark {selectedMsg.Status === 'New' ? 'Read' : selectedMsg.Status === 'Read' ? 'Replied' : 'New'}</span>
                  </button>
                  <button
                    onClick={() => setDeleteId(selectedMsg.ContactId)}
                    className="bg-red-950 text-red-400 hover:bg-red-900 font-semibold py-2 px-4 rounded-xl border border-red-900/30"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 font-bold">
                Select a message on the left list to view detailed content.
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
            <h3 className="text-white font-bold text-sm uppercase">Delete Message Confirmation</h3>
            <p className="text-slate-450 leading-relaxed text-[11px]">
              Are you sure you want to delete this message record? This action is permanent.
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
