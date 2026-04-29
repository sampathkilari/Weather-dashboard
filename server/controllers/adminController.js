const User = require('../models/User');
const SearchHistory = require('../models/SearchHistory');
const Favorite = require('../models/Favorite');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};

exports.updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (role !== 'user' && role !== 'admin') {
            return res.status(400).json({ message: 'Invalid role' });
        }

        user.role = role;
        await user.save();

        res.json({ message: 'User role updated', user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        await User.findByIdAndDelete(req.params.id);
        // Also delete their history and favorites
        await SearchHistory.deleteMany({ userId: req.params.id });
        await Favorite.deleteMany({ userId: req.params.id });

        res.json({ message: 'User removed completely' });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};

exports.getAnalytics = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalSearches = await SearchHistory.countDocuments();
        const totalFavorites = await Favorite.countDocuments();

        const topSearchedCities = await SearchHistory.aggregate([
            { $group: { _id: '$city', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        res.json({
            totalUsers,
            totalSearches,
            totalFavorites,
            topSearchedCities
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};
