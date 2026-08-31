import express from 'express';
import {
  createDonation,
  getDonationStatus,
  payfastCallback,
  payfastReturn,
} from '../controllers/donationController.js';

const router = express.Router();

router.post('/create', createDonation);
router.get('/status/:orderReference', getDonationStatus);

export default router;

export const paymentRouter = express.Router();
paymentRouter.post('/payfast/callback', payfastCallback);
paymentRouter.get('/payfast/return', payfastReturn);
