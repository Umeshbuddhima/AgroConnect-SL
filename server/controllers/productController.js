const Product = require('../models/Product');

// @desc    Create a new product
// @route   POST /api/products
// @access  Private/Farmer
exports.createProduct = async (req, res) => {
    try {
        const { name, category, price, quantity, unit, expiryDate, isBiddable, description, image } = req.body;

        const product = await Product.create({
            name,
            category,
            price,
            quantity,
            unit,
            expiryDate,
            isBiddable,
            description,
            image,
            farmer: req.user._id
        });

        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all products (Marketplace)
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find({ status: { $in: ['Available', 'Sold Out'] } })
            .populate('farmer', 'name location phone')
            .populate('highestBidder', 'name')
            .sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate('farmer', 'name location phone')
            .populate('highestBidder', 'name');
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Farmer's products
// @route   GET /api/products/myproducts
// @access  Private/Farmer
exports.getMyProducts = async (req, res) => {
    try {
        const products = await Product.find({ farmer: req.user._id })
            .populate('highestBidder', 'name');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Buyer's active bids
// @route   GET /api/products/mybids
// @access  Private
exports.getBuyerBids = async (req, res) => {
    try {
        const products = await Product.find({ 
            isBiddable: true,
            status: 'Available',
            highestBidder: req.user._id 
        }).populate('farmer', 'name location phone');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Farmer
exports.updateProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            if (product.farmer.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'User not authorized' });
            }

            product.name = req.body.name || product.name;
            product.category = req.body.category || product.category;
            product.price = req.body.price || product.price;
            product.quantity = req.body.quantity || product.quantity;
            product.status = req.body.status || product.status;
            product.isBiddable = req.body.isBiddable ?? product.isBiddable;
            product.description = req.body.description || product.description;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Farmer
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            if (product.farmer.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'User not authorized' });
            }

            await Product.deleteOne({ _id: req.params.id });
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
