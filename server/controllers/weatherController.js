const axios = require('axios');
const SearchHistory = require('../models/SearchHistory');
const Favorite = require('../models/Favorite');

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

exports.getWeather = async (req, res) => {
    try {
        const { city } = req.params;
        const apiKey = process.env.OPENWEATHER_API_KEY;
        
        const response = await axios.get(`${BASE_URL}/weather?q=${city}&units=metric&appid=${apiKey}`);
        
        // Save to search history if user is logged in
        if (req.user) {
            await SearchHistory.create({
                userId: req.user.id,
                city: response.data.name,
                temperature: response.data.main.temp,
                condition: response.data.weather[0].main
            });
        }
        
        res.json(response.data);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ message: 'City not found' });
        }
        console.error(error.message);
        res.status(500).send('Server Error fetching weather');
    }
};

exports.getForecast = async (req, res) => {
    try {
        const { city } = req.params;
        const apiKey = process.env.OPENWEATHER_API_KEY;
        
        const response = await axios.get(`${BASE_URL}/forecast?q=${city}&units=metric&appid=${apiKey}`);
        res.json(response.data);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error fetching forecast');
    }
};

// Based on coordinates
exports.getWeatherByCoords = async (req, res) => {
    try {
        const { lat, lon } = req.query;
        const apiKey = process.env.OPENWEATHER_API_KEY;
        
        const response = await axios.get(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`);
        
        res.json(response.data);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error fetching weather');
    }
};

exports.getSearchHistory = async (req, res) => {
    try {
        const history = await SearchHistory.find({ userId: req.user.id })
            .sort({ createdAt: -1 })
            .limit(10);
        res.json(history);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server error');
    }
};

exports.getFavorites = async (req, res) => {
    try {
        const favorites = await Favorite.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(favorites);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server error');
    }
};

exports.addFavorite = async (req, res) => {
    try {
        const { city } = req.body;
        const favorite = new Favorite({
            userId: req.user.id,
            city
        });
        await favorite.save();
        res.status(201).json(favorite);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'City already in favorites' });
        }
        console.error(error.message);
        res.status(500).send('Server error');
    }
};

exports.removeFavorite = async (req, res) => {
    try {
        const { city } = req.params;
        await Favorite.findOneAndDelete({ userId: req.user.id, city });
        res.json({ message: 'Favorite removed' });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server error');
    }
};
