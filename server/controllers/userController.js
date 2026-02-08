import User from '../models/User.js';
import Article from '../models/Article.js';

// @route   GET /api/users
// @desc    Get all users (Admin)
// @access  Private (Admin)
export const getUsers = async (req, res) => {
  try {
    const { role, status, page = 1, limit = 10 } = req.query;
    const query = {};

    if (role) query.role = role;
    if (status) query.status = status;

    const users = await User.find(query)
      .select('-password -refreshToken')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      users,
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

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private (Admin)
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password -refreshToken');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   POST /api/users/create-writer
// @desc    Create new writer (Admin)
// @access  Private (Admin)
export const createWriter = async (req, res) => {
  try {
    const { name, email, password, bio } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      bio,
      role: 'WRITER'
    });

    res.status(201).json({
      success: true,
      message: 'Writer created successfully',
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private (Admin or own profile)
export const updateUser = async (req, res) => {
  try {
    const { name, bio, email } = req.body;

    // Check authorization
    if (req.user._id.toString() !== req.params.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    const updateData = { name, bio };
    
    // Only admin can change email
    if (req.user.role === 'ADMIN' && email) {
      updateData.email = email;
    }

    if (req.file) {
      updateData.avatar = `/uploads/avatars/${req.file.filename}`;
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password -refreshToken');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/users/:id/suspend
// @desc    Suspend user (Admin)
// @access  Private (Admin)
export const suspendUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.role === 'ADMIN') {
      return res.status(400).json({
        success: false,
        message: 'Cannot suspend admin users'
      });
    }

    user.status = 'suspended';
    await user.save();

    res.status(200).json({
      success: true,
      message: 'User suspended successfully',
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/users/:id/activate
// @desc    Activate user (Admin)
// @access  Private (Admin)
export const activateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.status = 'active';
    await user.save();

    res.status(200).json({
      success: true,
      message: 'User activated successfully',
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   DELETE /api/users/:id
// @desc    Delete user (Admin)
// @access  Private (Admin)
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.role === 'ADMIN') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete admin users'
      });
    }

    // Delete all articles by this user
    await Article.deleteMany({ author: user._id });

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: 'User deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   GET /api/users/writer/stats
// @desc    Get writer statistics
// @access  Private (Writer)
export const getWriterStats = async (req, res) => {
  try {
    const stats = await Article.aggregate([
      { $match: { author: req.user._id } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalViews = await Article.aggregate([
      { $match: { author: req.user._id } },
      {
        $group: {
          _id: null,
          total: { $sum: '$views' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        byStatus: stats,
        totalViews: totalViews[0]?.total || 0,
        totalArticles: req.user.articlesCount
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   GET /api/users/admin/analytics
// @desc    Get admin analytics
// @access  Private (Admin)
export const getAdminAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalWriters = await User.countDocuments({ role: 'WRITER' });
    const totalArticles = await Article.countDocuments();
    const publishedArticles = await Article.countDocuments({ published: true });
    const pendingArticles = await Article.countDocuments({ status: 'pending' });

    const totalViews = await Article.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: '$views' }
        }
      }
    ]);

    const topWriters = await Article.aggregate([
      { $match: { published: true } },
      {
        $group: {
          _id: '$author',
          articles: { $sum: 1 },
          views: { $sum: '$views' }
        }
      },
      { $sort: { articles: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'writer'
        }
      },
      { $unwind: '$writer' },
      {
        $project: {
          name: '$writer.name',
          email: '$writer.email',
          articles: 1,
          views: 1
        }
      }
    ]);

    res.status(200).json({
      success: true,
      analytics: {
        totalUsers,
        totalWriters,
        totalArticles,
        publishedArticles,
        pendingArticles,
        totalViews: totalViews[0]?.total || 0,
        topWriters
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
