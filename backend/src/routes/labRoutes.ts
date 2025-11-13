import { Router } from 'express';
import { getAllLabs, getLabById, createLab, updateLab } from '../controllers/labController';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types';

const router = Router();

router.get('/', authenticate, getAllLabs);
router.get('/:id', authenticate, getLabById);
router.post('/', authenticate, authorize(UserRole.PRINCIPAL, UserRole.HOD), createLab);
router.put('/:id', authenticate, authorize(UserRole.PRINCIPAL, UserRole.HOD), updateLab);

export default router;
