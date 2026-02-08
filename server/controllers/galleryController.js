import Gallery from '../models/Gallery.js';

// @route   GET /api/gallery
// @desc    Get all gallery images
// @access  Public
export const getGalleryImages = async (req, res) => {
  try {
    const { album, page = 1, limit = 12 } = req.query;
    const query = {};

    if (album) {
      query.album = album;
    }

    const images = await Gallery.find(query)
      .populate('uploadedBy', 'name')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await Gallery.countDocuments(query);

    // Get unique albums
    const albums = await Gallery.distinct('album');

    res.status(200).json({
      success: true,
      images,
      albums,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   GET /api/gallery/:id
// @desc    Get single gallery image
// @access  Public
export const getGalleryImage = async (req, res) => {
  try {
    const image = await Gallery.findById(req.params.id)
      .populate('uploadedBy', 'name avatar');

    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Image not found'
      });
    }

    // Increment views
    image.views += 1;
    await image.save();

    res.status(200).json({
      success: true,
      image
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   POST /api/gallery
// @desc    Upload image to gallery
// @access  Private (Admin)
export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image'
      });
    }

    const { title, description, album, tags } = req.body;

    const image = await Gallery.create({
      title,
      description,
      album: album || 'General',
      tags: tags ? JSON.parse(tags) : [],
      imageUrl: `/uploads/gallery/${req.file.filename}`,
      uploadedBy: req.user._id
    });

    await image.populate('uploadedBy', 'name');

    res.status(201).json({
      success: true,
      message: 'Image uploaded successfully',
      image
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/gallery/:id
// @desc    Update gallery image
// @access  Private (Admin)
export const updateImage = async (req, res) => {
  try {
    const { title, description, album, tags } = req.body;

    const image = await Gallery.findByIdAndUpdate(
      req.params.id,
      { title, description, album, tags },
      { new: true, runValidators: true }
    ).populate('uploadedBy', 'name');

    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Image not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Image updated successfully',
      image
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   DELETE /api/gallery/:id
// @desc    Delete gallery image
// @access  Private (Admin)
export const deleteImage = async (req, res) => {
  try {
    const image = await Gallery.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Image not found'
      });
    }

    await image.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Image deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
