import React, { useState } from 'react';
import { Send, CheckCircle, Upload, Calendar } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Common Form Wrapper for success feedback
function FormSuccess({ message, onReset }) {
  return (
    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-6 text-center animate-fade-in flex flex-col items-center">
      <CheckCircle size={32} className="text-emerald-500 mb-3 animate-bounce" />
      <h4 className="font-extrabold text-sm uppercase mb-1">Submission Successful!</h4>
      <p className="text-slate-600 text-xs leading-relaxed mb-4">{message}</p>
      <button
        onClick={onReset}
        className="text-xs font-bold text-brand-green border-b border-brand-green hover:text-brand-orange hover:border-brand-orange transition-colors"
      >
        Submit another response
      </button>
    </div>
  );
}

// 1. Contact Form
export function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsSuccess(true);
        if (data.emailSent === false) {
          setError('Your message was saved, but the confirmation email could not be sent. Our team will still contact you.');
        }
      } else {
        setError(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('Contact Form error:', err);
      setError('Server connection failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return <FormSuccess message="We have received your message. A thank-you confirmation email has been sent to your inbox from info@pwopak.org." onReset={() => { setIsSuccess(false); setFormData({ name: '', email: '', phone: '', subject: '', message: '' }); }} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs font-medium">
      {error && (
        <div className="bg-red-50 text-red-700 p-3.5 rounded-xl border border-red-200 text-xs font-semibold">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Full Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">WhatsApp Number *</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+92 300 1234567"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Email Address *</label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="name@domain.com"
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Subject *</label>
        <input
          type="text"
          required
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="How can we help you?"
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Message Details *</label>
        <textarea
          required
          rows="4"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Please describe your query..."
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all resize-none"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full sm:w-auto self-start bg-brand-green hover:bg-brand-orange text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Send size={14} />
        <span>{isLoading ? 'Sending...' : 'Send Message'}</span>
      </button>
    </form>
  );
}

// 2. Volunteer Form
export function VolunteerForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', province: 'Punjab', city: '', notes: '' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/public/application`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'Volunteer',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          city: `${formData.city}, ${formData.province}`,
          notes: formData.notes
        })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || 'Failed to submit volunteer form.');
      }
    } catch (err) {
      console.error('Volunteer form error:', err);
      setError('Connection failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return <FormSuccess message="Thank you for signing up to volunteer! Our coordinator will contact you shortly." onReset={() => { setIsSuccess(false); setFormData({ name: '', email: '', phone: '', province: 'Punjab', city: '', notes: '' }); }} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs font-medium">
      {error && (
        <div className="bg-red-50 text-red-700 p-3.5 rounded-xl border border-red-200 text-xs font-semibold">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Full Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">WhatsApp Number *</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+92 300 1234567"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Email Address *</label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="name@domain.com"
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Province *</label>
          <select
            value={formData.province}
            onChange={(e) => setFormData({ ...formData, province: e.target.value })}
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          >
            {['Punjab', 'KPK', 'Sindh', 'Balochistan', 'Gilgit Baltistan', 'AJK'].map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">City *</label>
          <input
            type="text"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            placeholder="Lahore"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Additional Notes / Skills</label>
        <textarea
          rows="3"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="e.g. Graphic design, photography, event management..."
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all resize-none"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-brand-green hover:bg-brand-orange text-white font-bold py-3 px-6 rounded-xl transition-all mt-2 uppercase tracking-wider disabled:opacity-50"
      >
        {isLoading ? 'Signing Up...' : 'Sign Up as Volunteer'}
      </button>
    </form>
  );
}

// 3. Career Form (Joined/Applied position fixed labeling bug!)
export function CareerForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', province: 'Punjab', city: '', position: 'Field Officer', notes: '' });
  const [cvFile, setCvFile] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cvFile) {
      setError('Please select a CV/Resume to upload.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const dataPayload = new FormData();
      dataPayload.append('type', 'Career');
      dataPayload.append('name', formData.name);
      dataPayload.append('email', formData.email);
      dataPayload.append('phone', formData.phone);
      dataPayload.append('city', `${formData.city}, ${formData.province}`);
      dataPayload.append('positionApplied', formData.position);
      dataPayload.append('notes', formData.notes);
      dataPayload.append('cv', cvFile);

      const response = await fetch(`${API_BASE_URL}/public/application`, {
        method: 'POST',
        body: dataPayload
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || 'Failed to submit application.');
      }
    } catch (err) {
      console.error('Career Form error:', err);
      setError('Connection failed. Please check your network.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return <FormSuccess message="Application submitted successfully. HR will contact you if shortlisted." onReset={() => { setIsSuccess(false); setFormData({ name: '', email: '', phone: '', province: 'Punjab', city: '', position: 'Field Officer', notes: '' }); setCvFile(null); }} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs font-medium">
      {error && (
        <div className="bg-red-50 text-red-700 p-3.5 rounded-xl border border-red-200 text-xs font-semibold">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Full Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">WhatsApp Number *</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+92 300 1234567"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Email Address *</label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="name@domain.com"
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Applying Position *</label>
          <select
            value={formData.position}
            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all font-bold"
            disabled={isLoading}
          >
            {['Field Coordinator', 'Social Mobilizer', 'HR Assistant', 'Project Manager', 'Finance Executive', 'Volunteer Team Lead'].map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">City / Location *</label>
          <input
            type="text"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            placeholder="Lahore"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Upload Resume / CV *</label>
        <div className="border-2 border-dashed border-slate-200 hover:border-brand-green rounded-xl p-4 text-center cursor-pointer transition-all bg-slate-50 flex flex-col items-center justify-center relative">
          <Upload size={20} className="text-slate-400 mb-2" />
          <span className="text-[10px] text-slate-500 font-bold">PDF, DOC, DOCX up to 5MB</span>
          <input
            type="file"
            required
            onChange={(e) => setCvFile(e.target.files[0])}
            className="absolute inset-0 opacity-0 cursor-pointer"
            disabled={isLoading}
          />
          {cvFile && (
            <span className="text-[10px] text-brand-green font-bold mt-2 bg-brand-green/10 px-2 py-0.5 rounded-full">
              Selected: {cvFile.name}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Cover Letter / Cover Note</label>
        <textarea
          rows="3"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Briefly state why you're a good fit..."
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all resize-none"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 px-6 rounded-xl transition-all mt-2 uppercase tracking-wider disabled:opacity-50"
      >
        {isLoading ? 'Submitting...' : 'Submit Application'}
      </button>
    </form>
  );
}

// 4. CSR Partner Form
export function CsrPartnerForm() {
  const [formData, setFormData] = useState({ companyName: '', contactPerson: '', email: '', phone: '', programOfInterest: 'Aqua Care', notes: '' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/public/application`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'CSRPartner',
          name: formData.contactPerson,
          companyName: formData.companyName,
          email: formData.email,
          phone: formData.phone,
          positionApplied: formData.programOfInterest,
          notes: formData.notes
        })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || 'Failed to submit CSR partnership request.');
      }
    } catch (err) {
      console.error('CSR Partner Form error:', err);
      setError('Connection failed. Please check your network.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return <FormSuccess message="Thank you for partnering under CSR! Our corporate relations manager will reach out." onReset={() => { setIsSuccess(false); setFormData({ companyName: '', contactPerson: '', email: '', phone: '', programOfInterest: 'Aqua Care', notes: '' }); }} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs font-medium">
      {error && (
        <div className="bg-red-50 text-red-700 p-3.5 rounded-xl border border-red-200 text-xs font-semibold">
          {error}
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Company / Corporate Name *</label>
        <input
          type="text"
          required
          value={formData.companyName}
          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
          placeholder="XYZ Corporates Pakistan"
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Contact Person *</label>
          <input
            type="text"
            required
            value={formData.contactPerson}
            onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
            placeholder="Jane Doe"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">WhatsApp Line *</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+92 300 1234567"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Corporate Email *</label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="csr@company.com"
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Program of Primary Interest *</label>
        <select
          value={formData.programOfInterest}
          onChange={(e) => setFormData({ ...formData, programOfInterest: e.target.value })}
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        >
          {['Aqua Care (Clean Water)', 'Orphan Care (School sponsorships)', 'Hunger Care (Wali Dastarkwan)', 'Empowerment (Qasb-e-Hunar)', 'Disaster Response'].map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">CSR Sponsorship Objectives / Details</label>
        <textarea
          rows="3"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Describe your corporate goals, target regions, budget details, etc."
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all resize-none"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-brand-green hover:bg-brand-orange text-white font-bold py-3 px-6 rounded-xl transition-all mt-2 uppercase tracking-wider disabled:opacity-50"
      >
        {isLoading ? 'Registering...' : 'Register CSR Partnership'}
      </button>
    </form>
  );
}

// 5. Executive Member Form
export function ExecutiveMemberForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', profession: '', address: '', notes: '' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/public/application`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'ExecutiveMember',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          profession: formData.profession,
          city: formData.address,
          notes: formData.notes
        })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || 'Failed to submit executive member application.');
      }
    } catch (err) {
      console.error('Executive Member Form error:', err);
      setError('Connection failed. Please check your network.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return <FormSuccess message="Executive membership registration received. We will schedule a board panel review." onReset={() => { setIsSuccess(false); setFormData({ name: '', email: '', phone: '', profession: '', address: '', notes: '' }); }} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs font-medium">
      {error && (
        <div className="bg-red-50 text-red-700 p-3.5 rounded-xl border border-red-200 text-xs font-semibold">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Full Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">WhatsApp Number *</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+92 300 1234567"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Email Address *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="name@domain.com"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Profession / Designation *</label>
          <input
            type="text"
            required
            value={formData.profession}
            onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
            placeholder="e.g. Advocate, Doctor, Retired Officer"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Residential Address *</label>
        <input
          type="text"
          required
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          placeholder="Street address, City, Pakistan"
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Statement of Motivation</label>
        <textarea
          rows="3"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Tell us how you would like to steer PWO's board and governance objectives..."
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all resize-none"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-brand-green hover:bg-brand-orange text-white font-bold py-3 px-6 rounded-xl transition-all mt-2 uppercase tracking-wider disabled:opacity-50"
      >
        {isLoading ? 'Registering...' : 'Register Executive Member'}
      </button>
    </form>
  );
}

// 6. Partner Form
export function PartnerForm() {
  const [formData, setFormData] = useState({ name: '', orgName: '', email: '', phone: '', partnerType: 'Sponsorship', details: '' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/public/application`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'Partner',
          name: formData.name,
          companyName: formData.orgName,
          email: formData.email,
          phone: formData.phone,
          positionApplied: formData.partnerType,
          notes: formData.details
        })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || 'Failed to submit partnership request.');
      }
    } catch (err) {
      console.error('Partner Form error:', err);
      setError('Connection failed. Please check your network.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return <FormSuccess message="Partnership request submitted successfully. We will get in touch to discuss details." onReset={() => { setIsSuccess(false); setFormData({ name: '', orgName: '', email: '', phone: '', partnerType: 'Sponsorship', details: '' }); }} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs font-medium">
      {error && (
        <div className="bg-red-50 text-red-700 p-3.5 rounded-xl border border-red-200 text-xs font-semibold">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Contact Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Organization / NGO name</label>
          <input
            type="text"
            value={formData.orgName}
            onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
            placeholder="Welfare Foundation"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Email Address *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="name@domain.com"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">WhatsApp Number *</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+92 300 1234567"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Type of Partnership *</label>
        <select
          value={formData.partnerType}
          onChange={(e) => setFormData({ ...formData, partnerType: e.target.value })}
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        >
          {['Event Partnership', 'Ground Implementation Partner', 'Material Sponsorship', 'Marketing/Media Partner'].map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Partnership Scope / Proposal details *</label>
        <textarea
          required
          rows="4"
          value={formData.details}
          onChange={(e) => setFormData({ ...formData, details: e.target.value })}
          placeholder="Please details how we can collaborate together..."
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all resize-none"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-brand-green hover:bg-brand-orange text-white font-bold py-3 px-6 rounded-xl transition-all mt-2 uppercase tracking-wider disabled:opacity-50"
      >
        {isLoading ? 'Sending...' : 'Send Partnership Request'}
      </button>
    </form>
  );
}

// 7. Donation Pickup Form
export function DonationPickupForm() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', province: 'Punjab', address: '', city: '', donationType: 'Food Items', quantity: '', date: '', notes: '' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/public/donation-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          donationType: formData.donationType,
          quantity: formData.quantity,
          pickupAddress: `${formData.address}, ${formData.city}, ${formData.province}`,
          date: formData.date,
          notes: formData.notes
        })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || 'Failed to submit pickup request.');
      }
    } catch (err) {
      console.error('Donation pickup request error:', err);
      setError('Connection failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return <FormSuccess message="Donation Doorstep Pickup requested! Our driver/officer will call to coordinate pickup." onReset={() => { setIsSuccess(false); setFormData({ name: '', phone: '', email: '', province: 'Punjab', address: '', city: '', donationType: 'Food Items', quantity: '', date: '', notes: '' }); }} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs font-medium">
      {error && (
        <div className="bg-red-50 text-red-700 p-3.5 rounded-xl border border-red-200 text-xs font-semibold">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Full Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">WhatsApp Number *</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+92 300 1234567"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Email Address</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="name@domain.com"
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Province *</label>
          <select
            value={formData.province}
            onChange={(e) => setFormData({ ...formData, province: e.target.value })}
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          >
            {['Punjab', 'KPK', 'Sindh', 'Balochistan', 'Gilgit Baltistan'].map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">City *</label>
          <input
            type="text"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            placeholder="Lahore"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Pickup Address *</label>
        <input
          type="text"
          required
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          placeholder="Street address, Area, Near landmark"
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Donation Type *</label>
          <select
            value={formData.donationType}
            onChange={(e) => setFormData({ ...formData, donationType: e.target.value })}
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          >
            {['Food Items', 'Medical Supplies', 'Clothes / Blankets', 'Home Appliances', 'Other'].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-700 font-bold">Approximate Quantity *</label>
          <input
            type="text"
            required
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            placeholder="e.g. 5 bags, 2 boxes"
            className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold flex items-center gap-1.5">
          <Calendar size={14} className="text-brand-orange" />
          <span>Preferred Pickup Date *</span>
        </label>
        <input
          type="date"
          required
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all font-bold"
          disabled={isLoading}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-slate-700 font-bold">Additional Notes / Instructions</label>
        <textarea
          rows="2"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Preferred time (e.g. afternoon), landmark instructions, etc."
          className="bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-800 focus:outline-none focus:border-brand-green transition-all resize-none"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-brand-orange hover:bg-brand-orange-light text-white font-bold py-3 px-6 rounded-xl transition-all mt-2 uppercase tracking-wider disabled:opacity-50"
      >
        {isLoading ? 'Submitting...' : 'Request Doorstep Collection'}
      </button>
    </form>
  );
}
