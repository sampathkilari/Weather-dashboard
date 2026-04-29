const mongoose = require('mongoose');

const searchHistorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    city: {
        type: String,
        required: true
    },
    temperature: Number,
    condition: String,
}, { timestamps: true });

module.exports = mongoose.model('SearchHistory', searchHistorySchema);
