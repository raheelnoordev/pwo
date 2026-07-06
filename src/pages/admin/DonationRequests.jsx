import React, { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, MapPin, Trash2, CheckCircle2, ChevronRight, X, AlertTriangle, Landmark, Heart } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function DonationRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [selectedReq, setSelectedReq] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const fetchRequests = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/donation-requests`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setRequests(data.data);
      } else {
        setError(data.message || 'Failed to load donation records.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection failed connecting to server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleUpdateStatus = async (id, nextStatus, nextPaymentStatus, nextPaymentMethod) => {
    const token = localStorage.getItem('pwo_admin_token');
    
    try {
      const response = await fetch(`${API_BASE_URL}/admin/donation-requests/${id}/status`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: nextStatus,
          paymentStatus: nextPaymentStatus,
          paymentMethod: nextPaymentMethod
        })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess('Donation request updated.');
        fetchRequests();
        if (selectedReq && selectedReq.DonationId === id) {
          setSelectedReq({
            ...selectedReq,
            Status: nextStatus,
            PaymentStatus: nextPaymentStatus,
            PaymentMethod: nextPaymentMethod
          });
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
      const response = await fetch(`${API_BASE_URL}/admin/donation-requests/${deleteId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess('Donation record deleted.');
        setDeleteId(null);
        setSelectedReq(null);
        fetchRequests();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to delete donation request.');
      }
    } catch (err) {
      console.error(err);
      setError('Network request error.');
    }
  };

  return (
    <div className="flex flex-col gap-6 text-xs text-slate-350">
      
      <div>
        <h1 className="text-xl font-extrabold text-white uppercase tracking-tight">Support & Donation Requests</h1>
        <p className="text-slate-450 text-[11px] mt-0.5">
          Manage cash contributions, bank transfer notifications, doorstep pickup scheduling, and logistic operations.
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
          <span className="font-bold text-[10px] text-slate-450 font-mono">Loading donations logs...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Donation Requests table */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-850 rounded-3xl overflow-hidden shadow-md">
            {requests.length === 0 ? (
              <div className="p-12 text-center text-slate-500 font-bold">
                No donation logs found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-400 bg-slate-900/30 font-bold uppercase tracking-wider">
                      <th className="py-4 px-6">Donor</th>
                      <th className="py-4 px-6">Donation Type</th>
                      <th className="py-4 px-6">Sum (PKR)</th>
                      <th className="py-4 px-6">Payment</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 font-medium">
                    {requests.map((req) => (
                      <tr
                        key={req.DonationId}
                        onClick={() => setSelectedReq(req)}
                        className={`hover:bg-slate-900/30 cursor-pointer ${
                          selectedReq && selectedReq.DonationId === req.DonationId ? 'bg-slate-900/50' : ''
                        }`}
                      >
                        <td className="py-4 px-6">
                          <div className="flex flex-col min-w-0">
                            <span className="text-white font-bold truncate max-w-[150px]">{req.DonorName}</span>
                            <span className="text-slate-500 text-[10px] truncate max-w-[150px]">{req.Phone}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-slate-300 font-semibold">
                          {req.DonationType || 'Cash Donation'}
                        </td>
                        <td className="py-4 px-6 font-mono text-white font-bold">
                          {req.Amount ? `PKR ${parseFloat(req.Amount).toLocaleString()}` : 'In-Kind / Material'}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            req.PaymentStatus === 'Completed'
                              ? 'bg-emerald-950 text-emerald-400'
                              : req.PaymentStatus === 'Failed'
                              ? 'bg-red-950 text-red-400'
                              : 'bg-slate-900 text-slate-450'
                          }`}>
                            {req.PaymentStatus || 'Pending'}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            req.Status === 'Pending' 
                              ? 'bg-slate-900 text-slate-400' 
                              : req.Status === 'Scheduled'
                              ? 'bg-blue-950 text-blue-400'
                              : req.Status === 'Collected'
                              ? 'bg-emerald-950 text-emerald-400'
                              : 'bg-red-950 text-red-400'
                          }`}>
                            {req.Status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteId(req.DonationId);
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
            {selectedReq ? (
              <div className="flex flex-col gap-5">
                <div className="border-b border-slate-850 pb-4">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                    Donation details
                  </span>
                  <h3 className="text-white font-extrabold text-sm uppercase leading-tight">
                    {selectedReq.DonorName}
                  </h3>
                  <span className="text-[9.5px] font-bold text-brand-orange mt-1 block">
                    Type: {selectedReq.DonationType || 'Cash'}
                  </span>
                </div>

                <div className="flex flex-col gap-3 text-[11px]">
                  {selectedReq.Email && (
                    <div className="flex items-center gap-2">
                      <Mail size={14} className="text-slate-500" />
                      <span className="text-slate-400 truncate font-semibold">{selectedReq.Email}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-slate-500" />
                    <span className="text-slate-400 font-mono">{selectedReq.Phone}</span>
                  </div>
                  {selectedReq.Amount && (
                    <div className="flex justify-between border-b border-slate-900 pb-1.5">
                      <span className="text-slate-500 font-bold">Contribution Sum</span>
                      <span className="text-white font-extrabold font-mono text-sm">
                        PKR {parseFloat(selectedReq.Amount).toLocaleString()}
                      </span>
                    </div>
                  )}
                  {selectedReq.TransactionReference && (
                    <div className="flex justify-between border-b border-slate-900 pb-1.5">
                      <span className="text-slate-500 font-bold">Transaction Ref</span>
                      <span className="text-white font-mono">{selectedReq.TransactionReference}</span>
                    </div>
                  )}
                  {selectedReq.PaymentMethod && (
                    <div className="flex justify-between border-b border-slate-900 pb-1.5">
                      <span className="text-slate-500 font-bold">Payment Method</span>
                      <span className="text-white font-semibold">{selectedReq.PaymentMethod}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-slate-500" />
                    <span className="text-slate-450 font-mono font-bold">
                      Date Logged: {new Date(selectedReq.CreatedAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                {selectedReq.PickupAddress && (
                  <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 text-xs leading-relaxed text-slate-350 mt-2">
                    <strong className="text-white font-bold block mb-1 flex items-center gap-1">
                      <MapPin size={12} className="text-brand-orange" />
                      <span>Doorstep Pickup Address:</span>
                    </strong>
                    {selectedReq.PickupAddress}
                  </div>
                )}

                {selectedReq.Message && (
                  <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 text-xs leading-relaxed text-slate-350 whitespace-pre-wrap mt-2">
                    <strong className="text-white font-bold block mb-1">In-kind Info / Message Notes:</strong>
                    {selectedReq.Message}
                  </div>
                )}

                <div className="flex flex-col gap-3 mt-3 pt-4 border-t border-slate-850">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-slate-450 uppercase">Update Logistics Status</span>
                    <select
                      value={selectedReq.Status}
                      onChange={(e) => handleUpdateStatus(selectedReq.DonationId, e.target.value, selectedReq.PaymentStatus, selectedReq.PaymentMethod)}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                    >
                      <option value="Pending">Pending Coordination</option>
                      <option value="Scheduled">Scheduled Vehicle</option>
                      <option value="Collected">Collected Items</option>
                      <option value="Cancelled">Cancelled Request</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5 mt-1">
                    <span className="text-[10px] font-bold text-slate-450 uppercase">Update Payment Verification</span>
                    <div className="grid grid-cols-3 gap-2">
                      {['Pending', 'Completed', 'Failed'].map((payStatus) => (
                        <button
                          key={payStatus}
                          onClick={() => handleUpdateStatus(selectedReq.DonationId, selectedReq.Status, payStatus, selectedReq.PaymentMethod)}
                          className={`py-1.5 rounded-lg font-bold border transition-all text-[10px] ${
                            selectedReq.PaymentStatus === payStatus
                              ? 'bg-brand-orange text-white border-brand-orange'
                              : 'bg-slate-900 hover:bg-slate-800 text-slate-450 border-slate-855'
                          }`}
                        >
                          {payStatus}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setDeleteId(selectedReq.DonationId)}
                    className="w-full bg-red-950 text-red-400 hover:bg-red-900 font-bold py-2 rounded-xl border border-red-900/30 transition-colors mt-2"
                  >
                    Delete record log
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 font-bold">
                Select a contribution or pickup log to show detailed operations.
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
            <h3 className="text-white font-bold text-sm uppercase">Delete Request Confirmation</h3>
            <p className="text-slate-450 leading-relaxed text-[11px]">
              Are you sure you want to delete this donation request log? This action is permanent.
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
