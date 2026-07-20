const express = require('express');
const router = express.Router();
const { createProduct, getProducts, getProductById, getMyProducts, getBuyerBids, updateProduct, deleteProduct } = require('../controllers/productController');
const { protect, farmer } = require('../middleware/authMiddleware');

router.get('/', getProducts);
router.get('/myproducts', protect, farmer, getMyProducts);
router.get('/mybids', protect, getBuyerBids);
router.get('/:id', getProductById);
router.post('/', protect, farmer, createProduct);
router.put('/:id', protect, farmer, updateProduct);
router.delete('/:id', protect, farmer, deleteProduct);

module.exports = router;
