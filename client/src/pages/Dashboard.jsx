import React, { useState, useEffect } from 'react';
import api from '../services/api';
import useDebounce from '../hooks/useDebounce';
import WeatherCard from '../components/WeatherCard';
import ForecastGrid from '../components/ForecastGrid';
import WeatherRecommendations from '../components/WeatherRecommendations';
import { Search, MapPin, Heart } from 'lucide-react';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('London');
  const debouncedSearch = useDebounce(searchQuery, 800);
  
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (city) => {
    if (!city) return;
    setLoading(true);
    setError(null);
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        api.get(`/weather/${city}`),
        api.get(`/forecast/${city}`)
      ]);
      setWeatherData(weatherRes.data);
      setForecastData(forecastRes.data);
      fetchHistory(); // refresh history list
    } catch (err) {
      if (err.response?.status === 404) {
        setError('City not found');
      } else {
        setError('Failed to fetch weather data');
      }
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const weatherRes = await api.get(`/weather/coords?lat=${lat}&lon=${lon}`);
      setSearchQuery(weatherRes.data.name); // This will trigger the debounced fetch
    } catch (err) {
      setError('Failed to fetch location weather');
      setLoading(false);
    }
  };

  const getGPSLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          setError('Location access denied or unavailable');
        }
      );
    } else {
      setError('Geolocation is not supported by this browser');
    }
  };

  const fetchFavorites = async () => {
    try {
      const res = await api.get('/favorites');
      setFavorites(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await api.get('/history');
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleFavorite = async (city) => {
    try {
      const isFav = favorites.find(f => f.city === city);
      if (isFav) {
        await api.delete(`/favorites/${city}`);
      } else {
        await api.post('/favorites', { city });
      }
      fetchFavorites();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFavorites();
    fetchHistory();
  }, []);

  useEffect(() => {
    if (debouncedSearch) {
      fetchWeather(debouncedSearch);
    }
  }, [debouncedSearch]);

  const isCurrentFavorite = weatherData ? favorites.some(f => f.city === weatherData.name) : false;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Search Area */}
      <div className="glassmorphism p-6 rounded-2xl flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-grow w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a city..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg shadow-sm backdrop-blur-sm"
          />
        </div>
        <button 
          onClick={getGPSLocation}
          className="flex items-center gap-2 px-6 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl hover:bg-slate-700 dark:hover:bg-slate-600 transition shadow-sm whitespace-nowrap"
        >
          <MapPin className="w-5 h-5" />
          <span className="hidden sm:inline">Current Location</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-700 dark:text-red-300 p-4 rounded-xl text-center">
          {error}
        </div>
      )}

      {loading && !weatherData && (
        <div className="text-center py-12 text-xl animate-pulse">Loading weather data...</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {weatherData && (
            <div className="relative">
              <button 
                onClick={() => toggleFavorite(weatherData.name)}
                className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white/20 hover:bg-white/40 transition backdrop-blur-md"
              >
                <Heart className={`w-6 h-6 ${isCurrentFavorite ? 'fill-red-500 text-red-500' : 'text-slate-700 dark:text-white'}`} />
              </button>
              <WeatherCard data={weatherData} />
              <WeatherRecommendations data={weatherData} />
            </div>
          )}
          
          {forecastData && (
            <ForecastGrid data={forecastData} />
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="glassmorphism p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500" /> Favorites
            </h3>
            {favorites.length === 0 ? (
              <p className="text-slate-500 text-sm">No favorites added yet.</p>
            ) : (
              <ul className="space-y-2">
                {favorites.map((fav) => (
                  <li key={fav._id}>
                    <button 
                      onClick={() => setSearchQuery(fav.city)}
                      className="w-full text-left px-4 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                    >
                      {fav.city}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="glassmorphism p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4">Recent Searches</h3>
            {history.length === 0 ? (
              <p className="text-slate-500 text-sm">No recent searches.</p>
            ) : (
              <ul className="space-y-2">
                {/* Use a set or filter to show unique history item strings simply */}
                {[...new Set(history.map(h => h.city))].slice(0, 5).map((city, idx) => (
                  <li key={idx}>
                    <button 
                      onClick={() => setSearchQuery(city)}
                      className="w-full text-left px-4 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                    >
                      {city}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
