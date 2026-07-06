import React, { useState } from 'react';
import { Search, ShieldAlert, CheckCircle, ShieldX, UserCheck } from 'lucide-react';

const mockEmployees = {
  'PWO-EMP-2025-01': {
    name: 'Mr. Fawad Ur Rehman',
    designation: 'Founder & Chairman',
    department: 'Board of Directors',
    status: 'Active / Verified Staff',
    joinDate: 'January 01, 2024',
    location: 'Lahore Head Office'
  },
  'PWO-EMP-2025-02': {
    name: 'Ms. Memuna Wali',
    designation: 'Director Finance',
    department: 'Finance Department',
    status: 'Active / Verified Staff',
    joinDate: 'February 15, 2024',
    location: 'Lahore Head Office'
  },
  'PWO-EMP-2025-03': {
    name: 'Ms. Dr Tahsina Latif',
    designation: 'Director Health/Care',
    department: 'Medical & Healthcare Support',
    status: 'Active / Verified Staff',
    joinDate: 'March 01, 2024',
    location: 'Lahore Head Office'
  }
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function EmployeeVerification() {
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    setLoading(true);
    setResult(null);
    setHasSearched(false);

    try {
      const response = await fetch(`${API_BASE_URL}/public/employees/verify/${searchId.trim().toUpperCase()}`);
      const data = await response.json();
      if (response.ok && data.success) {
        setResult({
          name: data.data.FullName,
          designation: data.data.Designation,
          department: data.data.Department,
          status: data.data.Status === 'Active' ? 'Active / Verified Staff' : 'Inactive Staff',
          joinDate: data.data.CreatedAt ? new Date(data.data.CreatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A',
          location: 'Lahore Head Office',
          image: data.data.Image ? `${API_BASE_URL.replace('/api', '')}${data.data.Image}` : null
        });
      } else {
        const match = mockEmployees[searchId.trim().toUpperCase()];
        setResult(match || null);
      }
    } catch (err) {
      console.log('API verification connection failed. Checking mock fallback...');
      const match = mockEmployees[searchId.trim().toUpperCase()];
      setResult(match || null);
    } finally {
      setLoading(false);
      setHasSearched(true);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Online Verification System</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Verify the credentials of People Welfare Organization in real-time.
          </p>
        </div>
      </section>

      {/* Main Search Panel */}
      <section className="py-16 bg-slate-50 min-h-[400px] flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-xl">
            <h2 className="text-slate-800 font-extrabold text-base mb-2 uppercase tracking-tight text-center">
              Verification Desk
            </h2>
            <p className="text-slate-500 text-center text-xs mb-6">
              Enter the official PWO Unique ID to run verification check.
            </p>

            <form onSubmit={handleSearch} className="flex gap-2 mb-6">
              <input
                type="text"
                placeholder="Please Enter PWO ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs font-bold text-slate-800 flex-1 placeholder-slate-400 focus:outline-none focus:border-brand-green transition-all uppercase"
                required
              />
              <button
                type="submit"
                className="bg-brand-green hover:bg-brand-green-light text-white font-bold px-4 py-3 rounded-xl transition-all shadow-md flex items-center justify-center"
              >
                <Search size={16} />
              </button>
            </form>

            {/* Results display */}
            {loading && (
              <div className="py-8 flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-slate-200 border-t-brand-green rounded-full animate-spin" />
                <span className="text-xs text-slate-500 font-bold">Accessing staff records...</span>
              </div>
            )}

            {hasSearched && result && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 animate-fade-in flex flex-col gap-4">
                <div className="flex items-center gap-3 border-b border-emerald-250 pb-3">
                  {result.image ? (
                    <img
                      src={result.image}
                      alt={result.name}
                      className="h-12 w-12 rounded-full object-cover border border-brand-green"
                    />
                  ) : (
                    <div className="bg-emerald-100 text-emerald-600 p-2.5 rounded-full">
                      <UserCheck size={20} />
                    </div>
                  )}
                  <div>
                    <h3 className="font-extrabold text-slate-800 text-xs sm:text-sm uppercase leading-tight">
                      {result.name}
                    </h3>
                    <span className="text-[10px] bg-brand-green/20 text-brand-green font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mt-1 inline-block">
                      {result.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-[11px] text-slate-600">
                  <div className="flex justify-between items-center border-b border-emerald-150 pb-1.5">
                    <span className="font-bold text-slate-500">Designation</span>
                    <span className="font-extrabold text-slate-800 text-right">{result.designation}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-emerald-150 pb-1.5">
                    <span className="font-bold text-slate-500">Department</span>
                    <span className="font-extrabold text-slate-800 text-right">{result.department}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-emerald-150 pb-1.5">
                    <span className="font-bold text-slate-500">Joining Date</span>
                    <span className="font-extrabold text-slate-800 text-right font-mono">{result.joinDate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-500">Duty Location</span>
                    <span className="font-extrabold text-slate-800 text-right">{result.location}</span>
                  </div>
                </div>
              </div>
            )}

            {hasSearched && !result && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-5 animate-fade-in flex items-center gap-3">
                <div className="bg-red-100 text-red-500 p-2.5 rounded-full shrink-0">
                  <ShieldX size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-xs uppercase leading-tight">
                    Record Not Found
                  </h3>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">
                    The entered Staff Card ID does not match any active employee profile. Verify card details.
                  </p>
                </div>
              </div>
            )}



          </div>
        </div>
      </section>

    </div>
  );
}
