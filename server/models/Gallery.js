import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Image title is required'],
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 300
  },
  imageUrl: {
    type: String,
    required: [true, 'Image URL is required']
  },
  album: {
    type: String,
    default: 'General',
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for efficient queries
gallerySchema.index({ album: 1, createdAt: -1 });
gallerySchema.index({ tags: 1 });

const Gallery = mongoose.model('Gallery', gallerySchema);

export default Gallery;
