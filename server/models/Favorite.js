const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    city: {
        type: String,
        required: true
    }
}, { timestamps: true });

// Ensure a user can only favorite a city once
favoriteSchema.index({ userId: 1, city: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
