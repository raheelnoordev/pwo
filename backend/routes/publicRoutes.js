import express from 'express';
import {
  getPrograms,
  getCampaigns,
  getBlogs,
  getGallery,
  getFaqs,
  getSettings,
  getAuditReports,
  getRegistrations,
  verifyEmployee,
  submitContact,
  submitApplication,
  submitDonationRequest,
  submitNewsletter,
  getPublicEmployees,
  getEmailStatus,
} from '../controllers/publicController.js';
import { uploadCv } from '../middleware/upload.js';

const router = express.Router();

// GET routes
router.get('/programs', getPrograms);
router.get('/campaigns', getCampaigns);
router.get('/blogs', getBlogs);
router.get('/gallery', getGallery);
router.get('/faqs', getFaqs);
router.get('/settings', getSettings);
router.get('/audit-reports', getAuditReports);
router.get('/registrations', getRegistrations);
router.get('/employees', getPublicEmployees);
router.get('/employees/verify/:employeeCode', verifyEmployee);
router.get('/email-status', getEmailStatus);

// POST routes
router.post('/contact', submitContact);
router.post('/application', uploadCv.single('cv'), submitApplication);
router.post('/donation-request', submitDonationRequest);
router.post('/newsletter', submitNewsletter);

export default router;
