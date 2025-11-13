import { Router } from 'express';
import {
  getAllVerifications,
  createVerification,
  getMonthlyStatus,
} from '../controllers/verificationController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, getAllVerifications);
router.post('/', authenticate, createVerification);
router.get('/monthly-status', authenticate, getMonthlyStatus);

export default router;
