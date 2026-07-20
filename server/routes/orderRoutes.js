const express = require('express');
const router = express.Router();
const { createOrder, getBuyerOrders, getFarmerOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect, farmer } = require('../middleware/authMiddleware');

router.post('/', protect, createOrder); // Only logged in users can buy
router.get('/buyer', protect, getBuyerOrders); // Only logged in buyers can see their history
router.get('/farmer', protect, farmer, getFarmerOrders); // Only logged in farmers can see their sales
router.put('/status', protect, updateOrderStatus); // Both farmers and buyers can now access

module.exports = router;
