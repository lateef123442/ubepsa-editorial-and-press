import Article from '../models/Article.js';
import Category from '../models/Category.js';
import User from '../models/User.js';

// @route   GET /api/articles
// @desc    Get all published articles (public)
// @access  Public
export const getArticles = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      category, 
      search, 
      featured,
      sort = '-publishedAt' 
    } = req.query;

    const query = { published: true, status: 'published' };

    if (category) {
      const cat = await Category.findOne({ slug: category });
      if (cat) query.category = cat._id;
    }

    if (featured === 'true') {
      query.featured = true;
    }

    if (search) {
      query.$text = { $search: search };
    }

    const articles = await Article.find(query)
      .populate('author', 'name avatar')
      .populate('category', 'name slug color')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await Article.countDocuments(query);

    res.status(200).json({
      success: true,
      articles,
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

// @route   GET /api/articles/:slug
// @desc    Get single article by slug
// @access  Public
export const getArticleBySlug = async (req, res) => {
  try {
    const article = await Article.findOne({ 
      slug: req.params.slug,
      published: true 
    })
      .populate('author', 'name avatar bio')
      .populate('category', 'name slug color');

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Increment views
    article.views += 1;
    await article.save();

    res.status(200).json({
      success: true,
      article
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   POST /api/articles
// @desc    Create new article (Writer)
// @access  Private (Writer/Admin)
export const createArticle = async (req, res) => {
  try {
    const { title, content, category, tags, excerpt, seo } = req.body;

    const article = await Article.create({
      title,
      content,
      category,
      tags: tags || [],
      excerpt,
      seo,
      author: req.user._id,
      coverImage: req.file ? `/uploads/articles/${req.file.filename}` : null,
      status: 'draft'
    });

    await article.populate('author', 'name avatar');
    await article.populate('category', 'name slug color');

    res.status(201).json({
      success: true,
      message: 'Article created successfully',
      article
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/articles/:id
// @desc    Update article
// @access  Private (Writer owns it or Admin)
export const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Check ownership or admin
    if (article.author.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this article'
      });
    }

    const { title, content, category, tags, excerpt, seo } = req.body;

    article.title = title || article.title;
    article.content = content || article.content;
    article.category = category || article.category;
    article.tags = tags || article.tags;
    article.excerpt = excerpt || article.excerpt;
    article.seo = seo || article.seo;

    if (req.file) {
      article.coverImage = `/uploads/articles/${req.file.filename}`;
    }

    // If article was rejected and writer is updating, reset to draft
    if (article.status === 'rejected' && req.user.role === 'WRITER') {
      article.status = 'draft';
      article.rejectionReason = null;
    }

    await article.save();
    await article.populate('author', 'name avatar');
    await article.populate('category', 'name slug color');

    res.status(200).json({
      success: true,
      message: 'Article updated successfully',
      article
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/articles/:id/submit
// @desc    Submit article for approval
// @access  Private (Writer)
export const submitArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    if (article.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    if (article.status !== 'draft' && article.status !== 'rejected') {
      return res.status(400).json({
        success: false,
        message: 'Article cannot be submitted in current status'
      });
    }

    article.status = 'pending';
    article.rejectionReason = null;
    await article.save();

    res.status(200).json({
      success: true,
      message: 'Article submitted for approval',
      article
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/articles/:id/approve
// @desc    Approve article (Admin)
// @access  Private (Admin)
export const approveArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    article.status = 'approved';
    article.approvedBy = req.user._id;
    article.approvedAt = Date.now();
    await article.save();

    res.status(200).json({
      success: true,
      message: 'Article approved',
      article
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/articles/:id/reject
// @desc    Reject article (Admin)
// @access  Private (Admin)
export const rejectArticle = async (req, res) => {
  try {
    const { reason } = req.body;
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    article.status = 'rejected';
    article.rejectionReason = reason || 'No reason provided';
    await article.save();

    res.status(200).json({
      success: true,
      message: 'Article rejected',
      article
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/articles/:id/publish
// @desc    Publish article (Admin)
// @access  Private (Admin)
export const publishArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    article.published = true;
    article.status = 'published';
    article.publishedAt = Date.now();
    
    // Update category count
    await Category.findByIdAndUpdate(article.category, {
      $inc: { articlesCount: 1 }
    });

    // Update author count
    await User.findByIdAndUpdate(article.author, {
      $inc: { articlesCount: 1 }
    });

    await article.save();

    res.status(200).json({
      success: true,
      message: 'Article published',
      article
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/articles/:id/unpublish
// @desc    Unpublish article (Admin)
// @access  Private (Admin)
export const unpublishArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    if (article.published) {
      // Update category count
      await Category.findByIdAndUpdate(article.category, {
        $inc: { articlesCount: -1 }
      });

      // Update author count
      await User.findByIdAndUpdate(article.author, {
        $inc: { articlesCount: -1 }
      });
    }

    article.published = false;
    article.status = 'approved';
    await article.save();

    res.status(200).json({
      success: true,
      message: 'Article unpublished',
      article
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   PUT /api/articles/:id/feature
// @desc    Feature/unfeature article (Admin)
// @access  Private (Admin)
export const toggleFeature = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    article.featured = !article.featured;
    await article.save();

    res.status(200).json({
      success: true,
      message: article.featured ? 'Article featured' : 'Article unfeatured',
      article
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   DELETE /api/articles/:id
// @desc    Delete article
// @access  Private (Admin)
export const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    if (article.published) {
      // Update counts
      await Category.findByIdAndUpdate(article.category, {
        $inc: { articlesCount: -1 }
      });

      await User.findByIdAndUpdate(article.author, {
        $inc: { articlesCount: -1 }
      });
    }

    await article.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Article deleted'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @route   GET /api/articles/writer/my-articles
// @desc    Get articles by current writer
// @access  Private (Writer)
export const getMyArticles = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = { author: req.user._id };

    if (status) {
      query.status = status;
    }

    const articles = await Article.find(query)
      .populate('category', 'name slug color')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await Article.countDocuments(query);

    res.status(200).json({
      success: true,
      articles,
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

// @route   GET /api/articles/admin/all
// @desc    Get all articles for admin (any status)
// @access  Private (Admin)
export const getAllArticlesAdmin = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    const articles = await Article.find(query)
      .populate('author', 'name email')
      .populate('category', 'name slug')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await Article.countDocuments(query);

    res.status(200).json({
      success: true,
      articles,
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
