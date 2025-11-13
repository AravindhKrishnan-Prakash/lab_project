import { Router } from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/userController';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types';

const router = Router();

router.get('/', authenticate, getAllUsers);
router.get('/:id', authenticate, getUserById);
router.post('/', authenticate, authorize(UserRole.PRINCIPAL, UserRole.HOD), createUser);
router.put('/:id', authenticate, authorize(UserRole.PRINCIPAL, UserRole.HOD), updateUser);
router.delete('/:id', authenticate, authorize(UserRole.PRINCIPAL), deleteUser);

export default router;
