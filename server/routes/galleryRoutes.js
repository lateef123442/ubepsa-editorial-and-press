import express from 'express';
import {
  getGalleryImages,
  getGalleryImage,
  uploadImage,
  updateImage,
  deleteImage
} from '../controllers/galleryController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { upload, handleUploadError } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getGalleryImages);
router.get('/:id', getGalleryImage);

// Admin routes
router.post('/', authenticate, authorize('ADMIN'), upload.single('gallery'), handleUploadError, uploadImage);
router.put('/:id', authenticate, authorize('ADMIN'), updateImage);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteImage);

export default router;
