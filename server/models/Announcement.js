const mongoose = require('mongoose');

const AnnouncementSchema = new mongoose.Schema({
    message: {
        type: String,
        required: true
    },
    targetRole: {
        type: String,
        enum: ['All', 'Farmer', 'Buyer'],
        default: 'All'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    urgency: {
        type: String,
        enum: ['Normal', 'Emergency', 'Alert'],
        default: 'Normal'
    },
    category: {
        type: String,
        enum: ['General', 'Weather'],
        default: 'General'
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, { timestamps: true });

module.exports = mongoose.model('Announcement', AnnouncementSchema);
