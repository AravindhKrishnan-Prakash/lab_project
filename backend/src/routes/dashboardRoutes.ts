import { Router } from 'express';
import { getOverview, getRecentActivity } from '../controllers/dashboardController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/overview', authenticate, getOverview);
router.get('/recent-activity', authenticate, getRecentActivity);

export default router;
