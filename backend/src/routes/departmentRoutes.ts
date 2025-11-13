import { Router } from 'express';
import { getAllDepartments } from '../controllers/departmentController';

const router = Router();

// Public route - no authentication required for registration page
router.get('/', getAllDepartments);

export default router;
