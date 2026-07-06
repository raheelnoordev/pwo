import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FolderOpen,
  Award,
  BookOpen,
  Image as ImageIcon,
  HelpCircle,
  Users,
  FileSpreadsheet,
  Compass,
  Mail,
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  Upload
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function CMSManager() {
  const navigate = useNavigate();
  const location = useLocation();

  // Map route path to active tab
  const getTabFromPath = (path) => {
    if (path.includes('programs')) return 'programs';
    if (path.includes('campaigns')) return 'campaigns';
    if (path.includes('blogs')) return 'blogs';
    if (path.includes('gallery')) return 'gallery';
    if (path.includes('faqs')) return 'faqs';
    if (path.includes('employees')) return 'employees';
    if (path.includes('audit-reports')) return 'audit-reports';
    if (path.includes('registrations')) return 'registrations';
    if (path.includes('email-templates')) return 'email-templates';
    return 'programs';
  };

  const activeTab = getTabFromPath(location.pathname);

  // States
  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedFile2, setSelectedFile2] = useState(null); // Used for Registrations certificateFile

  // Delete confirm modal
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Tab definitions
  const tabs = [
    { id: 'programs', label: 'Programs', icon: FolderOpen, apiKey: 'programs', pk: 'ProgramId' },
    { id: 'campaigns', label: 'Campaigns', icon: Award, apiKey: 'campaigns', pk: 'CampaignId' },
    { id: 'blogs', label: 'Blogs & News', icon: BookOpen, apiKey: 'blogs', pk: 'BlogId' },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon, apiKey: 'gallery', pk: 'GalleryId' },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle, apiKey: 'faqs', pk: 'FAQId' },
    { id: 'employees', label: 'Employees', icon: Users, apiKey: 'employees', pk: 'EmployeeId' },
    { id: 'audit-reports', label: 'Audit Reports', icon: FileSpreadsheet, apiKey: 'audit-reports', pk: 'ReportId' },
    { id: 'registrations', label: 'Registrations', icon: Compass, apiKey: 'registrations', pk: 'RegistrationId' },
    { id: 'email-templates', label: 'Email Templates', icon: Mail, apiKey: 'email-templates', pk: 'TemplateId' }
  ];

  const currentTab = tabs.find(t => t.id === activeTab);

  // Fetch Data
  const fetchData = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/${currentTab.apiKey}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setDataList(data.data);
      } else {
        setError(data.message || `Failed to fetch ${currentTab.label}.`);
      }
    } catch (err) {
      console.error(err);
      setError('Connection failure connecting to database API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    setIsFormOpen(false);
    setEditingId(null);
    setFormData({});
    setSelectedFile(null);
    setSelectedFile2(null);
  }, [activeTab]);

  const handleTabChange = (tabId) => {
    navigate(`/admin/${tabId}`);
  };

  // Open Create Form
  const handleOpenCreate = () => {
    setEditingId(null);
    setSelectedFile(null);
    setSelectedFile2(null);
    setError('');
    
    // Set default initial data per tab type
    if (activeTab === 'programs') {
      setFormData({ title: '', slug: '', shortDescription: '', fullDescription: '', icon: '', displayOrder: 0, isActive: 1 });
    } else if (activeTab === 'campaigns') {
      setFormData({ title: '', slug: '', shortDescription: '', fullDescription: '', targetAmount: '', collectedAmount: 0, isFeatured: 0, isActive: 1 });
    } else if (activeTab === 'blogs') {
      setFormData({ title: '', slug: '', shortDescription: '', content: '', authorName: 'PWO Media Team', isPublished: 0 });
    } else if (activeTab === 'gallery') {
      setFormData({ title: '', category: 'Aqua Care', displayOrder: 0, isActive: 1 });
    } else if (activeTab === 'faqs') {
      setFormData({ category: 'General', question: '', answer: '', displayOrder: 0, isActive: 1 });
    } else if (activeTab === 'employees') {
      setFormData({ employeeCode: '', fullName: '', designation: '', department: '', phone: '', email: '', status: 'Active', bio: '', isChairman: 0, displayOrder: 0 });
    } else if (activeTab === 'audit-reports') {
      setFormData({ title: '', reportType: 'Audit Report', reportYear: new Date().getFullYear().toString(), isActive: 1 });
    } else if (activeTab === 'registrations') {
      setFormData({ title: '', registrationNumber: '', description: '', isActive: 1 });
    } else if (activeTab === 'email-templates') {
      setFormData({ templateName: '', subject: '', body: '', isActive: 1 });
    }

    setIsFormOpen(true);
  };

  // Open Edit Form
  const handleOpenEdit = (item) => {
    setEditingId(item[currentTab.pk]);
    setSelectedFile(null);
    setSelectedFile2(null);
    setError('');

    // Prepopulate based on activeTab
    if (activeTab === 'programs') {
      setFormData({
        title: item.Title,
        slug: item.Slug,
        shortDescription: item.ShortDescription,
        fullDescription: item.FullDescription,
        icon: item.Icon,
        displayOrder: item.DisplayOrder,
        isActive: item.IsActive
      });
    } else if (activeTab === 'campaigns') {
      setFormData({
        title: item.Title,
        slug: item.Slug,
        shortDescription: item.ShortDescription,
        fullDescription: item.FullDescription,
        targetAmount: item.TargetAmount,
        collectedAmount: item.CollectedAmount,
        isFeatured: item.IsFeatured,
        isActive: item.IsActive
      });
    } else if (activeTab === 'blogs') {
      setFormData({
        title: item.Title,
        slug: item.Slug,
        shortDescription: item.ShortDescription,
        content: item.Content,
        authorName: item.AuthorName,
        isPublished: item.IsPublished
      });
    } else if (activeTab === 'gallery') {
      setFormData({
        title: item.Title,
        category: item.Category,
        displayOrder: item.DisplayOrder,
        isActive: item.IsActive
      });
    } else if (activeTab === 'faqs') {
      setFormData({
        category: item.Category,
        question: item.Question,
        answer: item.Answer,
        displayOrder: item.DisplayOrder,
        isActive: item.IsActive
      });
    } else if (activeTab === 'employees') {
      setFormData({
        employeeCode: item.EmployeeCode,
        fullName: item.FullName,
        designation: item.Designation,
        department: item.Department,
        phone: item.Phone,
        email: item.Email,
        status: item.Status,
        bio: item.Bio || '',
        isChairman: item.IsChairman || 0,
        displayOrder: item.DisplayOrder || 0
      });
    } else if (activeTab === 'audit-reports') {
      setFormData({
        title: item.Title,
        reportType: item.ReportType,
        reportYear: item.ReportYear,
        isActive: item.IsActive
      });
    } else if (activeTab === 'registrations') {
      setFormData({
        title: item.Title,
        registrationNumber: item.RegistrationNumber,
        description: item.Description,
        isActive: item.IsActive
      });
    } else if (activeTab === 'email-templates') {
      setFormData({
        templateName: item.TemplateName,
        subject: item.Subject,
        body: item.Body,
        isActive: item.IsActive
      });
    }

    setIsFormOpen(true);
  };

  // Submit Form (Create / Edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const token = localStorage.getItem('pwo_admin_token');
    const method = editingId ? 'PUT' : 'POST';
    const endpoint = editingId
      ? `${API_BASE_URL}/admin/${currentTab.apiKey}/${editingId}`
      : `${API_BASE_URL}/admin/${currentTab.apiKey}`;

    // Decide if uploading files or JSON
    const requiresMultipart = ['programs', 'campaigns', 'blogs', 'gallery', 'employees', 'audit-reports', 'registrations'].includes(activeTab);

    try {
      let response;

      if (requiresMultipart) {
        const multipartPayload = new FormData();
        
        // Append all text inputs
        Object.keys(formData).forEach(key => {
          multipartPayload.append(key, formData[key]);
        });

        // Append file parameters
        if (selectedFile) {
          if (activeTab === 'blogs') {
            multipartPayload.append('featuredImage', selectedFile);
          } else if (activeTab === 'audit-reports') {
            multipartPayload.append('fileUrl', selectedFile);
          } else if (activeTab === 'registrations') {
            multipartPayload.append('logo', selectedFile);
          } else {
            multipartPayload.append('image', selectedFile);
          }
        }

        if (selectedFile2 && activeTab === 'registrations') {
          multipartPayload.append('certificateFile', selectedFile2);
        }

        response = await fetch(endpoint, {
          method,
          headers: { Authorization: `Bearer ${token}` },
          body: multipartPayload
        });
      } else {
        // Plain JSON
        response = await fetch(endpoint, {
          method,
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });
      }

      const resData = await response.json();
      if (response.ok && resData.success) {
        setSuccessMsg(resData.message || 'Operation completed successfully.');
        setIsFormOpen(false);
        fetchData();
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        setError(resData.message || 'An error occurred processing request.');
      }

    } catch (err) {
      console.error(err);
      setError('Connection failure executing CMS query.');
    }
  };

  // Delete Action
  const handleDelete = async () => {
    if (!deleteConfirmId) return;
    setError('');
    setSuccessMsg('');

    const token = localStorage.getItem('pwo_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/${currentTab.apiKey}/${deleteConfirmId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const resData = await response.json();

      if (response.ok && resData.success) {
        setSuccessMsg(resData.message || 'Item deleted.');
        setDeleteConfirmId(null);
        fetchData();
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        setError(resData.message || 'Failed to delete target item.');
      }
    } catch (err) {
      console.error(err);
      setError('Network connection failed during deletion.');
    }
  };

  return (
    <div className="flex flex-col gap-6 text-xs text-slate-350">
      
      {/* Header title */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-extrabold text-white uppercase tracking-tight">CMS Management</h1>
          <p className="text-slate-450 text-[11px] mt-0.5">
            Configure, edit, and audit live content displayed across PWO public website sections.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="bg-brand-green hover:bg-brand-green-light text-white font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 shadow-md shadow-brand-green/10 uppercase tracking-wider"
        >
          <Plus size={14} />
          <span>New Entry</span>
        </button>
      </div>

      {/* Tabs list */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-2">
        {tabs.map((tab) => {
          const TabIcon = tab.icon;
          const isCurrent = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all font-semibold ${
                isCurrent
                  ? 'bg-slate-800 text-white border-b-2 border-brand-green'
                  : 'text-slate-450 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <TabIcon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Message alerts */}
      {successMsg && (
        <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl font-bold animate-pulse">
          {successMsg}
        </div>
      )}

      {error && (
        <div className="bg-red-950/40 border border-red-500/30 text-red-400 p-4 rounded-xl font-bold">
          {error}
        </div>
      )}

      {/* Dynamic Form Popup */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-850 max-w-xl w-full max-h-[85vh] overflow-y-auto rounded-3xl p-6 relative shadow-2xl">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              {editingId ? `Edit ${currentTab.label}` : `Add New ${currentTab.label}`}
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs font-semibold text-slate-400">
              
              {/* Programs and Campaigns form inputs */}
              {(activeTab === 'programs' || activeTab === 'campaigns') && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Title *</label>
                      <input
                        type="text"
                        required
                        value={formData.title || ''}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none focus:border-brand-green"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Slug (URL) *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. clean-water"
                        value={formData.slug || ''}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none focus:border-brand-green font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Short Description *</label>
                    <textarea
                      required
                      rows="2"
                      value={formData.shortDescription || ''}
                      onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none focus:border-brand-green resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Full Content Details</label>
                    <textarea
                      rows="5"
                      value={formData.fullDescription || ''}
                      onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none focus:border-brand-green resize-none"
                    />
                  </div>

                  {activeTab === 'programs' && (
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex flex-col gap-1">
                        <label>Icon class / name</label>
                        <input
                          type="text"
                          value={formData.icon || ''}
                          onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                          className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label>Display Order</label>
                        <input
                          type="number"
                          value={formData.displayOrder || 0}
                          onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                          className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label>Active status</label>
                        <select
                          value={formData.isActive || 1}
                          onChange={(e) => setFormData({ ...formData, isActive: parseInt(e.target.value) })}
                          className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                        >
                          <option value={1}>Active</option>
                          <option value={0}>Inactive</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {activeTab === 'campaigns' && (
                    <div className="grid grid-cols-4 gap-4">
                      <div className="flex flex-col gap-1">
                        <label>Target Amount *</label>
                        <input
                          type="number"
                          required
                          value={formData.targetAmount || ''}
                          onChange={(e) => setFormData({ ...formData, targetAmount: parseFloat(e.target.value) })}
                          className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label>Raised Amount</label>
                        <input
                          type="number"
                          value={formData.collectedAmount || 0}
                          onChange={(e) => setFormData({ ...formData, collectedAmount: parseFloat(e.target.value) })}
                          className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label>Featured Cause</label>
                        <select
                          value={formData.isFeatured || 0}
                          onChange={(e) => setFormData({ ...formData, isFeatured: parseInt(e.target.value) })}
                          className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                        >
                          <option value={0}>No</option>
                          <option value={1}>Yes</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1">
                        <label>Status</label>
                        <select
                          value={formData.isActive || 1}
                          onChange={(e) => setFormData({ ...formData, isActive: parseInt(e.target.value) })}
                          className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                        >
                          <option value={1}>Active</option>
                          <option value={0}>Inactive</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* File Upload image */}
                  <div className="flex flex-col gap-1.5">
                    <label>Cover Image file</label>
                    <div className="border border-slate-800 bg-slate-950 rounded-xl p-3.5 text-center relative cursor-pointer hover:border-slate-700 flex flex-col items-center">
                      <Upload size={18} className="text-slate-600 mb-1" />
                      <span>{selectedFile ? selectedFile.name : 'Select or drop cover image'}</span>
                      <input
                        type="file"
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        accept="image/*"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Blogs form inputs */}
              {activeTab === 'blogs' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Blog Title *</label>
                      <input
                        type="text"
                        required
                        value={formData.title || ''}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Slug *</label>
                      <input
                        type="text"
                        required
                        value={formData.slug || ''}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Author *</label>
                      <input
                        type="text"
                        required
                        value={formData.authorName || 'PWO Team'}
                        onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Status</label>
                      <select
                        value={formData.isPublished || 0}
                        onChange={(e) => setFormData({ ...formData, isPublished: parseInt(e.target.value) })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none"
                      >
                        <option value={0}>Draft</option>
                        <option value={1}>Published</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Excerpt / Summary</label>
                    <textarea
                      rows="2"
                      value={formData.shortDescription || ''}
                      onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Blog Content (HTML allowed)</label>
                    <textarea
                      rows="6"
                      value={formData.content || ''}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label>Featured Image</label>
                    <div className="border border-slate-800 bg-slate-950 rounded-xl p-3 text-center relative flex flex-col items-center">
                      <Upload size={18} className="text-slate-600 mb-1" />
                      <span>{selectedFile ? selectedFile.name : 'Select blog banner image'}</span>
                      <input
                        type="file"
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        accept="image/*"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Gallery form inputs */}
              {activeTab === 'gallery' && (
                <>
                  <div className="flex flex-col gap-1">
                    <label>Title / Caption *</label>
                    <input
                      type="text"
                      required
                      value={formData.title || ''}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Category *</label>
                      <select
                        value={formData.category || 'Aqua Care'}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      >
                        {['Aqua Care', 'Orphan Care', 'Hunger Care', 'Disaster Relief', 'Community Care', 'Empowerment'].map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Display Order</label>
                      <input
                        type="number"
                        value={formData.displayOrder || 0}
                        onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Active</label>
                      <select
                        value={formData.isActive || 1}
                        onChange={(e) => setFormData({ ...formData, isActive: parseInt(e.target.value) })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      >
                        <option value={1}>Yes</option>
                        <option value={0}>No</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label>Upload Image *</label>
                    <div className="border border-slate-800 bg-slate-950 rounded-xl p-4 text-center relative flex flex-col items-center">
                      <Upload size={18} className="text-slate-600 mb-1" />
                      <span>{selectedFile ? selectedFile.name : 'Select image file'}</span>
                      <input
                        type="file"
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        accept="image/*"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* FAQs form inputs */}
              {activeTab === 'faqs' && (
                <>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1 col-span-2">
                      <label>FAQ Category *</label>
                      <select
                        value={formData.category || 'General'}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      >
                        {['General', 'Zakat & Donations', 'Programs', 'Welfare Projects'].map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Display Order</label>
                      <input
                        type="number"
                        value={formData.displayOrder || 0}
                        onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Question *</label>
                    <textarea
                      required
                      rows="2"
                      value={formData.question || ''}
                      onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Answer *</label>
                    <textarea
                      required
                      rows="4"
                      value={formData.answer || ''}
                      onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white resize-none"
                    />
                  </div>
                </>
              )}

              {/* Employees form inputs */}
              {activeTab === 'employees' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Employee Card ID Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="PWO-EMP-2025-01"
                        value={formData.employeeCode || ''}
                        onChange={(e) => setFormData({ ...formData, employeeCode: e.target.value.toUpperCase() })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white font-mono"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.fullName || ''}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Designation</label>
                      <input
                        type="text"
                        value={formData.designation || ''}
                        onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Department</label>
                      <input
                        type="text"
                        value={formData.department || ''}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Phone / WhatsApp</label>
                      <input
                        type="text"
                        value={formData.phone || ''}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Email Address</label>
                      <input
                        type="email"
                        value={formData.email || ''}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Status</label>
                      <select
                        value={formData.status || 'Active'}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Is Chairman / Founder?</label>
                      <select
                        value={formData.isChairman || 0}
                        onChange={(e) => setFormData({ ...formData, isChairman: parseInt(e.target.value) })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none"
                      >
                        <option value={0}>No</option>
                        <option value={1}>Yes</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Display Order</label>
                      <input
                        type="number"
                        value={formData.displayOrder || 0}
                        onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Personal Message / Bio (For About Us display)</label>
                    <textarea
                      rows="3"
                      value={formData.bio || ''}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white resize-none focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label>Employee Avatar Photo</label>
                    <div className="border border-slate-800 bg-slate-950 rounded-xl p-3 text-center relative flex flex-col items-center">
                      <Upload size={18} className="text-slate-600 mb-1" />
                      <span>{selectedFile ? selectedFile.name : 'Select card picture'}</span>
                      <input
                        type="file"
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        accept="image/*"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Audit Reports form inputs */}
              {activeTab === 'audit-reports' && (
                <>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1 col-span-2">
                      <label>Report Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Annual Audit Statement FY 2024-25"
                        value={formData.title || ''}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Report Year *</label>
                      <input
                        type="text"
                        required
                        placeholder="2025"
                        value={formData.reportYear || ''}
                        onChange={(e) => setFormData({ ...formData, reportYear: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Report Type *</label>
                    <select
                      value={formData.reportType || 'Audit Report'}
                      onChange={(e) => setFormData({ ...formData, reportType: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                    >
                      <option value="Audit Report">Audit Report</option>
                      <option value="Budget Report">Budget Report</option>
                      <option value="Impact Report">Impact Report</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label>Audit Report PDF *</label>
                    <div className="border border-slate-800 bg-slate-950 rounded-xl p-4 text-center relative flex flex-col items-center">
                      <Upload size={18} className="text-slate-600 mb-1" />
                      <span>{selectedFile ? selectedFile.name : 'Select PDF file'}</span>
                      <input
                        type="file"
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        accept="application/pdf"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Registrations form inputs */}
              {activeTab === 'registrations' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Authority Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Federal Board of Revenue"
                        value={formData.title || ''}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Registration Number / NTN</label>
                      <input
                        type="text"
                        value={formData.registrationNumber || ''}
                        onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                        className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Description Details</label>
                    <textarea
                      rows="3"
                      value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label>Authority Logo</label>
                      <div className="border border-slate-800 bg-slate-950 rounded-xl p-3.5 text-center relative flex flex-col items-center">
                        <Upload size={14} className="mb-0.5 text-slate-650" />
                        <span className="truncate max-w-[150px]">{selectedFile ? selectedFile.name : 'Select Logo'}</span>
                        <input
                          type="file"
                          onChange={(e) => setSelectedFile(e.target.files[0])}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          accept="image/*"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label>Certificate Copy Document</label>
                      <div className="border border-slate-800 bg-slate-950 rounded-xl p-3.5 text-center relative flex flex-col items-center">
                        <Upload size={14} className="mb-0.5 text-slate-650" />
                        <span className="truncate max-w-[150px]">{selectedFile2 ? selectedFile2.name : 'Select Certificate'}</span>
                        <input
                          type="file"
                          onChange={(e) => setSelectedFile2(e.target.files[0])}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          accept="image/*,application/pdf"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Email templates inputs */}
              {activeTab === 'email-templates' && (
                <>
                  <div className="flex flex-col gap-1">
                    <label>Template Unique Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. contact_received_user"
                      value={formData.templateName || ''}
                      onChange={(e) => setFormData({ ...formData, templateName: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white font-mono"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Subject Line *</label>
                    <input
                      type="text"
                      required
                      value={formData.subject || ''}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label>Body HTML Content *</label>
                    <textarea
                      required
                      rows="10"
                      value={formData.body || ''}
                      onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                      className="bg-slate-950 border border-slate-850 rounded-xl p-3 text-white resize-none font-mono"
                    />
                  </div>
                </>
              )}

              {/* Action row */}
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-5 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-brand-green hover:bg-brand-green-light text-white font-semibold py-2 px-5 rounded-xl shadow-md"
                >
                  {editingId ? 'Save Changes' : 'Create Entry'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-850 max-w-sm w-full rounded-2xl p-6 shadow-2xl flex flex-col items-center text-center gap-4">
            <div className="bg-red-950 text-red-500 p-3 rounded-full border border-red-900/30">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-white font-bold text-sm uppercase">Delete Entry confirmation</h3>
            <p className="text-slate-450 leading-relaxed text-[11px]">
              Are you sure you want to delete this resource? This action will permanently remove this entry from the database.
            </p>
            <div className="flex justify-center gap-3 w-full mt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded-xl flex-1"
              >
                No, Keep
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-650 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-xl flex-1 shadow-md shadow-red-500/10"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading state */}
      {loading ? (
        <div className="py-20 flex flex-col items-center gap-2">
          <div className="w-6 h-6 border-2 border-slate-700 border-t-brand-green rounded-full animate-spin" />
          <span className="font-bold text-[10px] text-slate-450 font-mono">Fetching database entries...</span>
        </div>
      ) : (
        /* Dynamic table views */
        <div className="bg-slate-950 border border-slate-850 rounded-3xl overflow-hidden shadow-md">
          {dataList.length === 0 ? (
            <div className="p-12 text-center text-slate-500 font-bold">
              No entries found. Click "New Entry" above to add records.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="border-b border-slate-850 text-slate-400 bg-slate-900/30 font-bold uppercase tracking-wider">
                    <th className="py-4 px-6">ID</th>
                    {activeTab === 'programs' && (
                      <>
                        <th className="py-4 px-6">Title</th>
                        <th className="py-4 px-6">Slug</th>
                        <th className="py-4 px-6">Display Order</th>
                        <th className="py-4 px-6">Status</th>
                      </>
                    )}
                    {activeTab === 'campaigns' && (
                      <>
                        <th className="py-4 px-6">Title</th>
                        <th className="py-4 px-6">Target</th>
                        <th className="py-4 px-6">Raised</th>
                        <th className="py-4 px-6">Featured</th>
                        <th className="py-4 px-6">Status</th>
                      </>
                    )}
                    {activeTab === 'blogs' && (
                      <>
                        <th className="py-4 px-6">Title</th>
                        <th className="py-4 px-6">Author</th>
                        <th className="py-4 px-6">Status</th>
                        <th className="py-4 px-6">Created At</th>
                      </>
                    )}
                    {activeTab === 'gallery' && (
                      <>
                        <th className="py-4 px-6">Title</th>
                        <th className="py-4 px-6">Category</th>
                        <th className="py-4 px-6">Display Order</th>
                      </>
                    )}
                    {activeTab === 'faqs' && (
                      <>
                        <th className="py-4 px-6">Category</th>
                        <th className="py-4 px-6">Question</th>
                        <th className="py-4 px-6">Display Order</th>
                      </>
                    )}
                    {activeTab === 'employees' && (
                      <>
                        <th className="py-4 px-6">Code</th>
                        <th className="py-4 px-6">Full Name</th>
                        <th className="py-4 px-6">Designation</th>
                        <th className="py-4 px-6">Chairman</th>
                        <th className="py-4 px-6">Order</th>
                        <th className="py-4 px-6">Status</th>
                      </>
                    )}
                    {activeTab === 'audit-reports' && (
                      <>
                        <th className="py-4 px-6">Title</th>
                        <th className="py-4 px-6">Year</th>
                        <th className="py-4 px-6">Type</th>
                      </>
                    )}
                    {activeTab === 'registrations' && (
                      <>
                        <th className="py-4 px-6">Title</th>
                        <th className="py-4 px-6">Reg No / NTN</th>
                        <th className="py-4 px-6">Description</th>
                      </>
                    )}
                    {activeTab === 'email-templates' && (
                      <>
                        <th className="py-4 px-6">Template Name</th>
                        <th className="py-4 px-6">Subject</th>
                        <th className="py-4 px-6">Status</th>
                      </>
                    )}
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850 font-medium">
                  {dataList.map((item) => (
                    <tr key={item[currentTab.pk]} className="hover:bg-slate-900/30">
                      <td className="py-4 px-6 font-mono font-bold text-slate-450">{item[currentTab.pk]}</td>
                      
                      {activeTab === 'programs' && (
                        <>
                          <td className="py-4 px-6 text-white font-bold">{item.Title}</td>
                          <td className="py-4 px-6 font-mono text-slate-400">{item.Slug}</td>
                          <td className="py-4 px-6">{item.DisplayOrder}</td>
                          <td className="py-4 px-6">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${item.IsActive ? 'bg-emerald-950 text-emerald-400' : 'bg-slate-900 text-slate-400'}`}>
                              {item.IsActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                        </>
                      )}

                      {activeTab === 'campaigns' && (
                        <>
                          <td className="py-4 px-6 text-white font-bold">{item.Title}</td>
                          <td className="py-4 px-6 font-mono text-slate-400">PKR {parseFloat(item.TargetAmount).toLocaleString()}</td>
                          <td className="py-4 px-6 font-mono text-brand-orange">PKR {parseFloat(item.CollectedAmount).toLocaleString()}</td>
                          <td className="py-4 px-6">{item.IsFeatured ? '🌟 Yes' : 'No'}</td>
                          <td className="py-4 px-6">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${item.IsActive ? 'bg-emerald-950 text-emerald-400' : 'bg-slate-900 text-slate-400'}`}>
                              {item.IsActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                        </>
                      )}

                      {activeTab === 'blogs' && (
                        <>
                          <td className="py-4 px-6 text-white font-bold">{item.Title}</td>
                          <td className="py-4 px-6">{item.AuthorName}</td>
                          <td className="py-4 px-6">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${item.IsPublished ? 'bg-emerald-950 text-emerald-400' : 'bg-slate-900 text-slate-400'}`}>
                              {item.IsPublished ? 'Published' : 'Draft'}
                            </span>
                          </td>
                          <td className="py-4 px-6 font-mono">{new Date(item.CreatedAt).toLocaleDateString()}</td>
                        </>
                      )}

                      {activeTab === 'gallery' && (
                        <>
                          <td className="py-4 px-6 text-white font-bold">{item.Title || 'Untitled'}</td>
                          <td className="py-4 px-6 text-slate-400">{item.Category}</td>
                          <td className="py-4 px-6">{item.DisplayOrder}</td>
                        </>
                      )}

                      {activeTab === 'faqs' && (
                        <>
                          <td className="py-4 px-6 text-brand-orange">{item.Category}</td>
                          <td className="py-4 px-6 text-white">{item.Question}</td>
                          <td className="py-4 px-6">{item.DisplayOrder}</td>
                        </>
                      )}

                      {activeTab === 'employees' && (
                        <>
                          <td className="py-4 px-6 font-mono font-bold text-brand-orange">{item.EmployeeCode}</td>
                          <td className="py-4 px-6 text-white font-bold">{item.FullName}</td>
                          <td className="py-4 px-6">{item.Designation}</td>
                          <td className="py-4 px-6">{item.IsChairman ? '👑 Yes' : 'No'}</td>
                          <td className="py-4 px-6 font-mono">{item.DisplayOrder}</td>
                          <td className="py-4 px-6">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${item.Status === 'Active' ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'}`}>
                              {item.Status}
                            </span>
                          </td>
                        </>
                      )}

                      {activeTab === 'audit-reports' && (
                        <>
                          <td className="py-4 px-6 text-white font-bold">{item.Title}</td>
                          <td className="py-4 px-6 font-mono text-brand-orange">{item.ReportYear}</td>
                          <td className="py-4 px-6 text-slate-400">{item.ReportType}</td>
                        </>
                      )}

                      {activeTab === 'registrations' && (
                        <>
                          <td className="py-4 px-6 text-white font-bold">{item.Title}</td>
                          <td className="py-4 px-6 font-mono text-brand-orange">{item.RegistrationNumber || 'None'}</td>
                          <td className="py-4 px-6 text-slate-400 max-w-xs truncate">{item.Description || 'None'}</td>
                        </>
                      )}

                      {activeTab === 'email-templates' && (
                        <>
                          <td className="py-4 px-6 text-white font-bold font-mono">{item.TemplateName}</td>
                          <td className="py-4 px-6">{item.Subject}</td>
                          <td className="py-4 px-6">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${item.IsActive ? 'bg-emerald-950 text-emerald-400' : 'bg-slate-900 text-slate-400'}`}>
                              {item.IsActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                        </>
                      )}

                      <td className="py-4 px-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleOpenEdit(item)}
                            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-1.5 px-2.5 rounded-lg border border-slate-850 hover:border-slate-700 flex items-center justify-center"
                            title="Edit Item"
                          >
                            <Edit2 size={12} />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(item[currentTab.pk])}
                            className="bg-slate-900 hover:bg-red-950 hover:text-red-400 text-slate-400 border border-slate-850 hover:border-red-900/30 py-1.5 px-2.5 rounded-lg flex items-center justify-center"
                            title="Delete Item"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
