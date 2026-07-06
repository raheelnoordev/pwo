import express from 'express';
import authMiddleware from '../middleware/auth.js';
import {
  getDashboardStats,
  getContactMessages,
  getContactMessageById,
  updateContactMessageStatus,
  deleteContactMessage,
  getApplications,
  getApplicationById,
  updateApplicationStatus,
  deleteApplication,
  getDonationRequests,
  getDonationRequestById,
  updateDonationRequestStatus,
  deleteDonationRequest,
  getAdminPrograms,
  createProgram,
  updateProgram,
  deleteProgram,
  getAdminCampaigns,
  createCampaign,
  updateCampaign,
  deleteCampaign,
  getAdminBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  getAdminGallery,
  createGallery,
  updateGallery,
  deleteGallery,
  getAdminFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
  getAdminEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getAdminAuditReports,
  createAuditReport,
  updateAuditReport,
  deleteAuditReport,
  getAdminRegistrations,
  createRegistration,
  updateRegistration,
  deleteRegistration,
  getAdminSettings,
  updateAdminSettings,
  getAdminEmailTemplates,
  createEmailTemplate,
  updateEmailTemplate,
  deleteEmailTemplate,
  getAdminEmailLogs,
  getNewsletterSubscribers,
  deleteNewsletterSubscriber
} from '../controllers/adminController.js';

import {
  uploadBlogs,
  uploadGallery,
  uploadPrograms,
  uploadCampaigns,
  uploadEmployees,
  uploadReports,
  uploadRegistrations
} from '../middleware/upload.js';

const router = express.Router();

// Apply authentication middleware globally to all admin routes
router.use(authMiddleware);

// Stats
router.get('/dashboard/stats', getDashboardStats);

// Contact Messages
router.get('/contact-messages', getContactMessages);
router.get('/contact-messages/:id', getContactMessageById);
router.put('/contact-messages/:id/status', updateContactMessageStatus);
router.delete('/contact-messages/:id', deleteContactMessage);

// Applications
router.get('/applications', getApplications);
router.get('/applications/:id', getApplicationById);
router.put('/applications/:id/status', updateApplicationStatus);
router.delete('/applications/:id', deleteApplication);

// Donation Requests
router.get('/donation-requests', getDonationRequests);
router.get('/donation-requests/:id', getDonationRequestById);
router.put('/donation-requests/:id/status', updateDonationRequestStatus);
router.delete('/donation-requests/:id', deleteDonationRequest);

// Programs
router.get('/programs', getAdminPrograms);
router.post('/programs', uploadPrograms.single('image'), createProgram);
router.put('/programs/:id', uploadPrograms.single('image'), updateProgram);
router.delete('/programs/:id', deleteProgram);

// Campaigns
router.get('/campaigns', getAdminCampaigns);
router.post('/campaigns', uploadCampaigns.single('image'), createCampaign);
router.put('/campaigns/:id', uploadCampaigns.single('image'), updateCampaign);
router.delete('/campaigns/:id', deleteCampaign);

// Blogs
router.get('/blogs', getAdminBlogs);
router.post('/blogs', uploadBlogs.single('featuredImage'), createBlog);
router.put('/blogs/:id', uploadBlogs.single('featuredImage'), updateBlog);
router.delete('/blogs/:id', deleteBlog);

// Gallery
router.get('/gallery', getAdminGallery);
router.post('/gallery', uploadGallery.single('image'), createGallery);
router.put('/gallery/:id', uploadGallery.single('image'), updateGallery);
router.delete('/gallery/:id', deleteGallery);

// FAQs
router.get('/faqs', getAdminFaqs);
router.post('/faqs', createFaq);
router.put('/faqs/:id', updateFaq);
router.delete('/faqs/:id', deleteFaq);

// Employees
router.get('/employees', getAdminEmployees);
router.post('/employees', uploadEmployees.single('image'), createEmployee);
router.put('/employees/:id', uploadEmployees.single('image'), updateEmployee);
router.delete('/employees/:id', deleteEmployee);

// Audit Reports
router.get('/audit-reports', getAdminAuditReports);
router.post('/audit-reports', uploadReports.single('fileUrl'), createAuditReport);
router.put('/audit-reports/:id', uploadReports.single('fileUrl'), updateAuditReport);
router.delete('/audit-reports/:id', deleteAuditReport);

// Registrations
router.get('/registrations', getAdminRegistrations);
router.post(
  '/registrations',
  uploadRegistrations.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'certificateFile', maxCount: 1 }
  ]),
  createRegistration
);
router.put(
  '/registrations/:id',
  uploadRegistrations.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'certificateFile', maxCount: 1 }
  ]),
  updateRegistration
);
router.delete('/registrations/:id', deleteRegistration);

// Site Settings
router.get('/settings', getAdminSettings);
router.put('/settings', updateAdminSettings);

// Email Templates
router.get('/email-templates', getAdminEmailTemplates);
router.post('/email-templates', createEmailTemplate);
router.put('/email-templates/:id', updateEmailTemplate);
router.delete('/email-templates/:id', deleteEmailTemplate);

// Email Logs
router.get('/email-logs', getAdminEmailLogs);

// Newsletter Subscribers
router.get('/newsletter-subscribers', getNewsletterSubscribers);
router.delete('/newsletter-subscribers/:id', deleteNewsletterSubscriber);

export default router;
