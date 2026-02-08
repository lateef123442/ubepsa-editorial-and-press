import express from 'express';
import {
  getUsers,
  getUserById,
  createWriter,
  updateUser,
  suspendUser,
  activateUser,
  deleteUser,
  getWriterStats,
  getAdminAnalytics
} from '../controllers/userController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Writer routes
router.get('/writer/stats', authenticate, authorize('WRITER', 'ADMIN'), getWriterStats);

// Admin routes
router.get('/', authenticate, authorize('ADMIN'), getUsers);
router.get('/admin/analytics', authenticate, authorize('ADMIN'), getAdminAnalytics);
router.get('/:id', authenticate, authorize('ADMIN'), getUserById);
router.post('/create-writer', authenticate, authorize('ADMIN'), createWriter);
router.put('/:id', authenticate, updateUser);
router.put('/:id/suspend', authenticate, authorize('ADMIN'), suspendUser);
router.put('/:id/activate', authenticate, authorize('ADMIN'), activateUser);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteUser);

export default router;
