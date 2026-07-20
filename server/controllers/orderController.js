const Order = require('../models/Order');
const Product = require('../models/Product');

// Place new order
exports.createOrder = async (req, res) => {
    try {
        const { productId, quantity, totalPrice, farmerId, paymentMethod, shippingAddress, shippingPhone, paymentStatus } = req.body;
        
        // Find product to ensure stock availability (optional but good)
        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        
        if (product.status === 'Sold Out') {
            return res.status(400).json({ message: 'Product is already sold out' });
        }
        
        const newOrder = new Order({
            product: productId,
            buyer: req.user.id,
            farmer: farmerId,
            quantity,
            totalPrice,
            paymentMethod,
            shippingAddress,
            shippingPhone,
            paymentStatus: paymentStatus || 'Pending'
        });

        const savedOrder = await newOrder.save();

        // Update Product Inventory & Status
        product.quantity -= quantity;
        // As per user request, mark as Sold Out automatically for every successful purchase
        product.status = 'Sold Out';
        await product.save();

        res.status(201).json(savedOrder);
    } catch (error) {
        res.status(500).json({ message: 'Error processing order', error: error.message });
    }
};

// Get orders for a specific buyer
exports.getBuyerOrders = async (req, res) => {
    try {
        const orders = await Order.find({ buyer: req.user.id })
            .populate('product', 'name price image unit')
            .populate('farmer', 'name phone location')
            .sort({ orderedAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching history' });
    }
};

// Get orders for a specific farmer (to see who bought their stuff)
exports.getFarmerOrders = async (req, res) => {
    try {
        const orders = await Order.find({ farmer: req.user.id })
            .populate('product', 'name price unit')
            .populate('buyer', 'name phone location')
            .sort({ orderedAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching farm orders' });
    }
};

// Update order status (Farmer: Confirm/Cancel/Complete, Buyer: Confirm Receipt to Completed)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        console.log(`Updating order ${orderId} to status ${status}`); // Debug log

        const order = await Order.findById(orderId);
        
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        
        const currentUserId = req.user._id.toString();
        const orderFarmerId = order.farmer.toString();
        const orderBuyerId = order.buyer.toString();

        const isFarmer = orderFarmerId === currentUserId;
        const isBuyer = orderBuyerId === currentUserId;

        if (!isFarmer && !isBuyer) {
            console.log(`Unauthorized attempt by ${currentUserId}`);
            return res.status(403).json({ message: 'Unauthorized: You are not part of this order' });
        }

        // Specific rules for Buyer: can only set to 'Completed' and ONLY if currently 'Confirmed'
        if (isBuyer && !isFarmer) {
            if (status !== 'Completed') {
                return res.status(400).json({ message: 'Buyers can only confirm receipt (Complete)' });
            }
            if (order.status !== 'Shipped') {
                return res.status(400).json({ message: 'Order must be shipped by farmer first' });
            }
        }
        
        // No specific status restrictions for farmers yet, but could add some if needed
        
        order.status = status;
        await order.save();
        res.json(order);
    } catch (error) {
        console.error('Update status error:', error);
        res.status(500).json({ message: 'Error updating status', error: error.message });
    }
};
