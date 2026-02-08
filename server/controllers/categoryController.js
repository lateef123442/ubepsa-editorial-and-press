import Category from '../models/Category.js';

// @route   GET /api/categories
// @desc    Get all categories
// @access  Public
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort('name');

    res.status(200).json({
      success: true,
      categories
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   GET /api/categories/:slug
// @desc    Get single category
// @access  Public
export const getCategoryBySlug = async (req, res) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    res.status(200).json({
      success: true,
      category
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   POST /api/categories
// @desc    Create category
// @access  Private (Admin)
export const createCategory = async (req, res) => {
  try {
    const { name, description, color, icon } = req.body;

    const category = await Category.create({
      name,
      description,
      color,
      icon
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      category
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/categories/:id
// @desc    Update category
// @access  Private (Admin)
export const updateCategory = async (req, res) => {
  try {
    const { name, description, color, icon } = req.body;

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, description, color, icon },
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      category
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   DELETE /api/categories/:id
// @desc    Delete category
// @access  Private (Admin)
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Check if category has articles
    if (category.articlesCount > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete category with existing articles'
      });
    }

    await category.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
