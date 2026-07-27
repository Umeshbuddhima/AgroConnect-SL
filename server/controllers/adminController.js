const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Announcement = require('../models/Announcement');

// @desc    Get all users
// ... (rest of the code)

// @desc    Post an announcement
// @route   POST /api/admin/announcements
// @access  Private/Admin
exports.createAnnouncement = async (req, res) => {
    try {
        const { message, targetRole, urgency, category } = req.body;
        const announcement = await Announcement.create({
            message,
            targetRole: targetRole || 'All',
            urgency: urgency || 'Normal',
            category: category || 'General',
            createdBy: req.user._id
        });
        res.status(201).json(announcement);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all announcements (for admin management)
// @route   GET /api/admin/announcements
// @access  Private/Admin
exports.getAnnouncements = async (req, res) => {
    try {
        const announcements = await Announcement.find({}).sort({ createdAt: -1 });
        res.json(announcements);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete an announcement
// @route   DELETE /api/admin/announcements/:id
// @access  Private/Admin
exports.deleteAnnouncement = async (req, res) => {
    try {
        await Announcement.findByIdAndDelete(req.params.id);
        res.json({ message: 'Announcement removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update an announcement
// @route   PUT /api/admin/announcements/:id
// @access  Private/Admin
exports.updateAnnouncement = async (req, res) => {
    try {
        const { message, targetRole, urgency, isActive, category } = req.body;
        const announcement = await Announcement.findById(req.params.id);

        if (announcement) {
            announcement.message = message || announcement.message;
            announcement.targetRole = targetRole || announcement.targetRole;
            announcement.urgency = urgency || announcement.urgency;
            announcement.category = category || announcement.category;
            if (typeof isActive !== 'undefined') {
                announcement.isActive = isActive;
            }

            const updatedAnnouncement = await announcement.save();
            res.json(updatedAnnouncement);
        } else {
            res.status(404).json({ message: 'Announcement not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get the latest active announcement for a user's role

// @route   GET /api/announcements/latest
// @access  Public/Private
exports.getLatestAnnouncement = async (req, res) => {
    try {
        const { role, category } = req.query; // role can be 'Farmer', 'Buyer' or empty for 'All', category can be 'General' or 'Weather'
        const query = { isActive: true };
        
        if (role) {
            query.targetRole = { $in: ['All', role] };
        } else {
            query.targetRole = 'All';
        }

        if (category) {
            query.category = category;
        } else {
            query.category = 'General';
        }
        
        const announcement = await Announcement.findOne(query).sort({ createdAt: -1 });
        res.json(announcement);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get system-wide analytics (existing)
// ...


// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Verify/Approve a user (Farmer)
// @route   PUT /api/admin/verify/:id
// @access  Private/Admin
exports.verifyUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            user.isVerified = typeof req.body.isVerified !== 'undefined' ? req.body.isVerified : true;
            const updatedUser = await user.save();
            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                isVerified: updatedUser.isVerified
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/user/:id
// @access  Private/Admin
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            await User.deleteOne({ _id: req.params.id });
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// @desc    Toggle User Active/Inactive
// @route   PUT /api/admin/toggle-active/:id
// @access  Private/Admin
exports.toggleUserStatus = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.isActive = !user.isActive;
            await user.save();
            res.json({ message: `User is now ${user.isActive ? 'Active' : 'Deactivated'}`, isActive: user.isActive });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get system-wide analytics
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getSystemStats = async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const farmerCount = await User.countDocuments({ role: 'Farmer' });
        const buyerCount = await User.countDocuments({ role: 'Buyer' });
        const orderCount = await Order.countDocuments();
        const productCount = await Product.countDocuments();
        const totalRevenue = await Order.aggregate([
            { $group: { _id: null, total: { $sum: "$totalPrice" } } }
        ]);

        // Weekly Growth (Users created in last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const newUsers = await User.countDocuments({ createdAt: { $gte: sevenDaysAgo } });

        // Monthly Trends (Last 6 Months)
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const userTrends = await User.aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo } } },
            {
                $group: {
                    _id: { month: { $month: "$createdAt" }, year: { $year: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        const orderTrends = await Order.aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo } } },
            {
                $group: {
                    _id: { month: { $month: "$createdAt" }, year: { $year: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        const products = await Product.find({}).populate('farmer', 'location');
        const regionalData = {};
        products.forEach(p => {
            const loc = p.farmer?.location || 'Unknown';
            const district = loc.split(',').pop().trim();
            if(!regionalData[district]) regionalData[district] = { count: 0, products: [] };
            regionalData[district].count++;
            if(!regionalData[district].products.includes(p.category)) regionalData[district].products.push(p.category);
        });

        res.json({
            users: { 
                total: userCount, 
                farmers: farmerCount, 
                buyers: buyerCount, 
                recent: newUsers,
                trends: userTrends.map(t => ({ month: t._id.month, year: t._id.year, count: t.count }))
            },
            orders: { 
                total: orderCount, 
                revenue: totalRevenue[0]?.total || 0,
                trends: orderTrends.map(t => ({ month: t._id.month, year: t._id.year, count: t.count }))
            },
            products: { total: productCount },
            regional: regionalData
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
