import React, { useState, useEffect } from 'react';
import { Mail, Search, Clock, CheckCircle2, XCircle, Eye, RefreshCw, Calendar, AlertCircle } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function EmailLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);

  const fetchLogs = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/email-logs`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setLogs(data.data);
      } else {
        setError(data.message || 'Failed to load email logs.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection failure connecting to server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const filteredLogs = logs.filter(log => 
    (log.ToEmail && log.ToEmail.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (log.Subject && log.Subject.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (log.Status && log.Status.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex flex-col gap-6 text-xs text-slate-350">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white uppercase tracking-tight font-sans">System Email Logs</h1>
          <p className="text-slate-450 text-[11px] mt-0.5">
            Audit and monitor outgoing SMTP notifications, dynamic autoresponders, and delivery statuses.
          </p>
        </div>
        
        <button
          onClick={fetchLogs}
          className="flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-900 text-white font-bold py-2 px-4 rounded-xl border border-slate-800 transition-all self-start md:self-auto"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin text-brand-orange' : 'text-slate-400'} />
          <span>Refresh Logs</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-950/40 border border-red-500/30 text-red-400 p-4 rounded-xl font-bold">
          {error}
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4 flex items-center gap-3">
        <Search size={16} className="text-slate-500" />
        <input
          type="text"
          placeholder="Search by recipient, subject, or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent border-none outline-none text-white text-xs w-full placeholder-slate-650"
        />
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center gap-2">
          <div className="w-6 h-6 border-2 border-slate-700 border-t-brand-green rounded-full animate-spin" />
          <span className="font-bold text-[10px] text-slate-450 font-mono">Loading audit logs...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Main Logs Table list */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-850 rounded-3xl overflow-hidden shadow-md">
            {filteredLogs.length === 0 ? (
              <div className="p-12 text-center text-slate-500 font-bold">
                No email logs found matching search.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-400 bg-slate-900/30 font-bold uppercase tracking-wider">
                      <th className="py-4 px-6">Recipient</th>
                      <th className="py-4 px-6">Subject</th>
                      <th className="py-4 px-6">Sent At</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 font-medium">
                    {filteredLogs.map((log) => (
                      <tr
                        key={log.EmailLogId}
                        onClick={() => setSelectedLog(log)}
                        className={`hover:bg-slate-900/30 cursor-pointer ${
                          selectedLog && selectedLog.EmailLogId === log.EmailLogId ? 'bg-slate-900/50' : ''
                        }`}
                      >
                        <td className="py-4 px-6">
                          <div className="flex flex-col min-w-0">
                            <span className="text-white font-bold truncate max-w-[160px]">{log.ToEmail}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-slate-300 font-semibold truncate max-w-[180px]">
                          {log.Subject}
                        </td>
                        <td className="py-4 px-6 font-mono text-slate-450">
                          {new Date(log.SentAt).toLocaleString()}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-1.5">
                            {log.Status === 'Sent' || log.Status === 'Success' ? (
                              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                                <CheckCircle2 size={10} />
                                <span>Success</span>
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-500/15 text-red-400 border border-red-500/20">
                                <XCircle size={10} />
                                <span>Failed</span>
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedLog(log);
                            }}
                            className="bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-850 py-1.5 px-2.5 rounded-lg flex items-center justify-center inline-block"
                          >
                            <Eye size={12} />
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
            {selectedLog ? (
              <div className="flex flex-col gap-5">
                <div className="border-b border-slate-850 pb-4">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                    Email Inspector
                  </span>
                  <h3 className="text-white font-extrabold text-sm uppercase leading-tight">
                    {selectedLog.Subject}
                  </h3>
                </div>

                <div className="flex flex-col gap-3 text-[11px]">
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-brand-orange" />
                    <span className="text-slate-400 truncate font-semibold">To: {selectedLog.ToEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-brand-orange" />
                    <span className="text-slate-400 font-mono">
                      Sent: {new Date(selectedLog.SentAt).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-brand-orange" />
                    <span className="text-slate-400 font-mono">
                      Status: <span className={selectedLog.Status === 'Sent' || selectedLog.Status === 'Success' ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>{selectedLog.Status}</span>
                    </span>
                  </div>
                </div>

                {selectedLog.ErrorMessage && (
                  <div className="bg-red-950/30 border border-red-900/40 text-red-400 rounded-2xl p-4 flex gap-2">
                    <AlertCircle size={16} className="shrink-0" />
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-[10px] uppercase">Delivery Error Message:</span>
                      <p className="text-[11px] font-mono whitespace-pre-wrap break-all leading-relaxed">
                        {selectedLog.ErrorMessage}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-2 mt-2">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                    Email Body Preview
                  </span>
                  <div className="bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden h-[300px] flex flex-col">
                    {selectedLog.Body && selectedLog.Body.includes('<') ? (
                      <iframe
                        title="Email Body Preview"
                        srcDoc={`
                          <html>
                            <head>
                              <style>
                                body {
                                  font-family: system-ui, -apple-system, sans-serif;
                                  font-size: 13px;
                                  line-height: 1.5;
                                  color: #cbd5e1;
                                  background: #0f172a;
                                  padding: 16px;
                                  margin: 0;
                                }
                                a { color: #f97316; text-decoration: none; }
                                h3 { margin-top: 0; color: #fff; }
                                hr { border: 0; border-top: 1px solid #334155; margin: 16px 0; }
                              </style>
                            </head>
                            <body>
                              ${selectedLog.Body}
                            </body>
                          </html>
                        `}
                        className="w-full h-full border-none"
                      />
                    ) : (
                      <div className="p-4 text-xs font-mono text-slate-350 whitespace-pre-wrap overflow-y-auto h-full">
                        {selectedLog.Body}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 font-bold">
                Select an email log from the table on the left to view full body contents and delivery metadata.
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
