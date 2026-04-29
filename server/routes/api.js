const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');
const authMiddleware = require('../middleware/auth');
const optionalAuthMiddleware = require('../middleware/optionalAuth');

// Public endpoints with optional auth for tracking history
router.get('/weather/coords', optionalAuthMiddleware, weatherController.getWeatherByCoords);
router.get('/weather/:city', optionalAuthMiddleware, weatherController.getWeather);
router.get('/forecast/:city', weatherController.getForecast);

// Protected endpoints
router.get('/history', authMiddleware, weatherController.getSearchHistory);
router.get('/favorites', authMiddleware, weatherController.getFavorites);
router.post('/favorites', authMiddleware, weatherController.addFavorite);
router.delete('/favorites/:city', authMiddleware, weatherController.removeFavorite);

module.exports = router;
