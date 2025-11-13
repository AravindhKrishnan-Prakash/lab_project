import { Router } from 'express';
import {
  getAllEquipment,
  getEquipmentById,
  getEquipmentByQRCode,
  createEquipment,
  updateEquipment,
  deleteEquipment,
} from '../controllers/equipmentController';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types';

const router = Router();

router.get('/', authenticate, getAllEquipment);
router.get('/:id', authenticate, getEquipmentById);
router.get('/qr/:qrCode', authenticate, getEquipmentByQRCode);
router.post('/', authenticate, authorize(UserRole.PRINCIPAL, UserRole.HOD, UserRole.FACULTY), createEquipment);
router.put('/:id', authenticate, authorize(UserRole.PRINCIPAL, UserRole.HOD, UserRole.FACULTY), updateEquipment);
router.delete('/:id', authenticate, authorize(UserRole.PRINCIPAL, UserRole.HOD), deleteEquipment);

export default router;
