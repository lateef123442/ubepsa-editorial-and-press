import express from 'express';
import {
  getArticles,
  getArticleBySlug,
  createArticle,
  updateArticle,
  submitArticle,
  approveArticle,
  rejectArticle,
  publishArticle,
  unpublishArticle,
  toggleFeature,
  deleteArticle,
  getMyArticles,
  getAllArticlesAdmin
} from '../controllers/articleController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { upload, handleUploadError } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getArticles);
router.get('/:slug', getArticleBySlug);

// Writer routes
router.get('/writer/my-articles', authenticate, authorize('WRITER', 'ADMIN'), getMyArticles);
router.post('/', authenticate, authorize('WRITER', 'ADMIN'), upload.single('coverImage'), handleUploadError, createArticle);
router.put('/:id', authenticate, authorize('WRITER', 'ADMIN'), upload.single('coverImage'), handleUploadError, updateArticle);
router.put('/:id/submit', authenticate, authorize('WRITER', 'ADMIN'), submitArticle);

// Admin routes
router.get('/admin/all', authenticate, authorize('ADMIN'), getAllArticlesAdmin);
router.put('/:id/approve', authenticate, authorize('ADMIN'), approveArticle);
router.put('/:id/reject', authenticate, authorize('ADMIN'), rejectArticle);
router.put('/:id/publish', authenticate, authorize('ADMIN'), publishArticle);
router.put('/:id/unpublish', authenticate, authorize('ADMIN'), unpublishArticle);
router.put('/:id/feature', authenticate, authorize('ADMIN'), toggleFeature);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteArticle);

export default router;
