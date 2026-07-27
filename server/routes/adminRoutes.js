const express = require('express');
const router = express.Router();
const { 
    getAllUsers, 
    verifyUser, 
    deleteUser, 
    toggleUserStatus, 
    getSystemStats,
    createAnnouncement,
    getAnnouncements,
    deleteAnnouncement,
    updateAnnouncement,
    getLatestAnnouncement
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/users', protect, admin, getAllUsers);
router.get('/stats', protect, admin, getSystemStats);
router.put('/verify/:id', protect, admin, verifyUser);
router.put('/toggle-active/:id', protect, admin, toggleUserStatus);
router.delete('/user/:id', protect, admin, deleteUser);

// Announcements (Admin view)
router.post('/announcements', protect, admin, createAnnouncement);
router.get('/announcements', protect, admin, getAnnouncements);
router.put('/announcements/:id', protect, admin, updateAnnouncement);
router.delete('/announcements/:id', protect, admin, deleteAnnouncement);

// Public Announcement Get
router.get('/announcements/latest', protect, getLatestAnnouncement); // Using protect here for user identification

module.exports = router;
