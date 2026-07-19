const mongoose = require('mongoose');

const NewsSchema = new mongoose.Schema({
    title: {
        en: { type: String, required: true },
        si: { type: String, required: true }
    },
    category: {
        en: { type: String, required: true },
        si: { type: String, required: true }
    },
    excerpt: {
        en: { type: String, required: true },
        si: { type: String, required: true }
    },
    content: {
        en: { type: String },
        si: { type: String }
    },
    image: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, { timestamps: true });

module.exports = mongoose.model('News', NewsSchema);
