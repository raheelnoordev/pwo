import express from 'express';
import {
  createDonation,
  getDonationStatus,
  getPaymentConfig,
  payfastCallback,
  payfastReturn,
  completeDemoPayment,
} from '../controllers/donationController.js';

const router = express.Router();

router.get('/config', getPaymentConfig);
router.post('/create', createDonation);
router.get('/status/:orderReference', getDonationStatus);

export default router;

export const paymentRouter = express.Router();
paymentRouter.post('/payfast/callback', payfastCallback);
paymentRouter.get('/payfast/return', payfastReturn);
paymentRouter.post('/demo/complete', completeDemoPayment);
