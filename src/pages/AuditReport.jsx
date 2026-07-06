import React from 'react';
import { FileText, Download, CheckCircle, ShieldCheck, RefreshCw } from 'lucide-react';
import { useApi, uploadsUrl } from '../hooks/useApi';

function SkeletonCard() {
  return (
    <div className="glass-card bg-white p-6 flex flex-col justify-between animate-pulse">
      <div>
        <div className="flex justify-between mb-4">
          <div className="h-5 w-24 bg-slate-200 rounded-full" />
          <div className="h-5 w-16 bg-slate-100 rounded-full" />
        </div>
        <div className="h-4 w-4/5 bg-slate-200 rounded-full mb-2" />
        <div className="h-3 w-24 bg-slate-100 rounded-full mb-4" />
        <div className="h-10 bg-slate-100 rounded-lg mb-4" />
        <div className="h-3 w-full bg-slate-100 rounded-full mb-2" />
        <div className="h-3 w-3/4 bg-slate-100 rounded-full mb-2" />
      </div>
      <div className="h-10 bg-slate-200 rounded-xl mt-4" />
    </div>
  );
}

export default function AuditReport() {
  const { data: reports, loading, error } = useApi('/public/audit-reports');

  const handleDownload = (report) => {
    const fileUrl = uploadsUrl(report.FileUrl);
    if (fileUrl) {
      window.open(fileUrl, '_blank');
    } else {
      alert('Download file not available yet.');
    }
  };

  return (
    <div className="flex flex-col">

      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Reports &amp; Publications</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Access our certified financial audit statements and annual social impact publications.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Loading skeletons */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <div className="text-center py-16 flex flex-col items-center gap-4">
              <RefreshCw size={32} className="text-slate-300" />
              <p className="text-slate-500 font-bold text-sm">Could not load reports. Please try again later.</p>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && reports.length === 0 && (
            <div className="text-center py-16 flex flex-col items-center gap-3">
              <FileText size={40} className="text-slate-300" />
              <p className="text-slate-500 font-bold text-sm">No audit reports published yet — check back soon!</p>
            </div>
          )}

          {/* Reports grid */}
          {!loading && !error && reports.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {reports.map((report) => {
                const publishedDate = report.PublishedDate || report.CreatedAt
                  ? new Date(report.PublishedDate || report.CreatedAt).toLocaleDateString('en-PK', {
                      year: 'numeric', month: 'long', day: 'numeric'
                    })
                  : '—';
                const hasFile = !!report.FileUrl;

                return (
                  <div key={report.ReportId} className="glass-card bg-white p-6 flex flex-col justify-between group">
                    <div>
                      {/* Category + file size header */}
                      <div className="flex justify-between items-center mb-4">
                        <span className="bg-brand-green/10 text-brand-green font-bold text-[9px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {report.ReportType || 'Report'}
                        </span>
                        {report.FileSize && (
                          <span className="text-[10px] text-slate-400 font-semibold font-mono">
                            Size: {report.FileSize}
                          </span>
                        )}
                      </div>

                      {/* Title & Year */}
                      <h3 className="font-extrabold text-slate-800 text-sm leading-snug mb-2 group-hover:text-brand-green transition-colors">
                        {report.Title}
                      </h3>
                      <span className="text-[10px] text-slate-400 font-semibold block mb-4">
                        Published: {publishedDate}
                        {report.ReportYear && ` · FY ${report.ReportYear}`}
                      </span>

                      {/* Verified By Badge */}
                      {report.VerifiedBy && (
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold mb-4 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                          <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                          <span>Audited/Verified: <strong className="text-slate-850">{report.VerifiedBy}</strong></span>
                        </div>
                      )}

                      {report.Description && (
                        <p className="text-slate-500 text-xs leading-relaxed mb-6">
                          {report.Description}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => handleDownload(report)}
                      className={`w-full inline-flex items-center justify-center gap-2 font-bold text-xs py-2.5 rounded-xl transition-all shadow-sm ${
                        hasFile
                          ? 'bg-slate-800 hover:bg-brand-green text-white cursor-pointer'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                      disabled={!hasFile}
                      title={hasFile ? 'Download PDF' : 'File not yet uploaded'}
                    >
                      <Download size={14} />
                      <span>{hasFile ? 'Download PDF Document' : 'File Coming Soon'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Governance Transparency note */}
          <div className="mt-12 max-w-2xl mx-auto text-center border border-slate-200 bg-white rounded-2xl p-6 shadow-md">
            <h3 className="font-extrabold text-slate-800 text-sm mb-2 uppercase tracking-tight">Our Financial Transparency Model</h3>
            <p className="text-slate-550 text-xs leading-relaxed mb-4">
              PWO maintains a strict code of ethics in financial governance. Every contribution received is entered into our accounting ledgers and mapped to corresponding program projects. Our auditing partner performs external compliance checkups annually.
            </p>
            <div className="text-[10px] text-slate-400 font-bold flex items-center justify-center gap-1">
              <CheckCircle size={12} className="text-emerald-500" />
              Charity Commission Compliance Certificate.
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
