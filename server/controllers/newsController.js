const News = require('../models/News');

// @desc Get all news articles
// @route GET /api/news
// @access Public
exports.getNews = async (req, res) => {
    try {
        const news = await News.find().sort({ createdAt: -1 });
        res.status(200).json(news);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching news articles', error: error.message });
    }
};

// @desc Get a single news article
// @route GET /api/news/:id
// @access Public
exports.getNewsById = async (req, res) => {
    try {
        const article = await News.findById(req.params.id);
        if (!article) return res.status(404).json({ message: 'News article not found' });
        res.status(200).json(article);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching article', error: error.message });
    }
};

// @desc Create a new news article
// @route POST /api/news
// @access Admin Only
exports.createNews = async (req, res) => {
    try {
        const { title, category, excerpt, content, image } = req.body;
        
        const newArticle = new News({
            title,
            category,
            excerpt,
            content,
            image,
            createdBy: req.user._id
        });

        await newArticle.save();
        res.status(201).json(newArticle);
    } catch (error) {
        res.status(400).json({ message: 'Error creating news article', error: error.message });
    }
};

// @desc Update a news article
// @route PUT /api/news/:id
// @access Admin Only
exports.updateNews = async (req, res) => {
    try {
        const { title, category, excerpt, content, image } = req.body;
        
        const article = await News.findById(req.params.id);
        if (!article) return res.status(404).json({ message: 'News article not found' });

        if (title) article.title = title;
        if (category) article.category = category;
        if (excerpt) article.excerpt = excerpt;
        if (content) article.content = content;
        if (image) article.image = image;

        await article.save();
        res.status(200).json(article);
    } catch (error) {
        res.status(400).json({ message: 'Error updating news article', error: error.message });
    }
};

// @desc Delete a news article
// @route DELETE /api/news/:id
// @access Admin Only
exports.deleteNews = async (req, res) => {
    try {
        const article = await News.findById(req.params.id);
        if (!article) return res.status(404).json({ message: 'News article not found' });

        await article.deleteOne();
        res.status(200).json({ message: 'News article deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting article', error: error.message });
    }
};
