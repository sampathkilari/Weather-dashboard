import React from 'react';
import { Cloud, Droplets, Wind, Thermometer, ArrowUp, ArrowDown } from 'lucide-react';
import { format } from 'date-fns';
import { getTemperatureDescription, getHumidityDescription, getWindDescription } from '../utils/weatherDescriptions';

const WeatherCard = ({ data }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
  
  return (
    <div className="glassmorphism rounded-3xl relative shadow-2xl">
      {/* Dynamic Background based on temp could be added here */}
      <div className="bg-gradient-to-br from-blue-500/80 to-purple-600/80 rounded-3xl p-8 sm:p-10 text-white relative z-0">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-1">{data.name}</h1>
            <p className="text-lg opacity-80">{format(new Date(), 'EEEE, MMMM do, h:mm a')}</p>
            
            <div className="flex items-center mt-6">
              <span className="text-7xl sm:text-8xl w-full font-black tracking-tighter">
                {Math.round(data.main.temp)}°
              </span>
              <img src={iconUrl} alt="weather icon" className="w-32 sm:w-40 -ml-4 drop-shadow-lg" />
            </div>
            <p className="text-2xl font-medium capitalize mt-[-10px] ml-2">
              {data.weather[0].description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full md:w-auto mt-6 md:mt-0">
            <div className="group cursor-help bg-white/20 rounded-2xl p-4 flex flex-col items-center justify-center backdrop-blur-sm border border-white/20 relative">
              <Thermometer className="w-8 h-8 mb-2 opacity-80" />
              <span className="text-sm opacity-80 uppercase tracking-wider font-semibold">Feels Like</span>
              <span className="text-2xl font-bold">{Math.round(data.main.feels_like)}°</span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block w-56 bg-slate-900/95 text-white text-xs rounded-xl p-3 shadow-xl z-50 text-center pointer-events-none backdrop-blur-md border border-slate-700/50">
                {getTemperatureDescription(data.main.feels_like)}
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900/95 rotate-45 border-r border-b border-slate-700/50"></div>
              </div>
            </div>
            <div className="group cursor-help bg-white/20 rounded-2xl p-4 flex flex-col items-center justify-center backdrop-blur-sm border border-white/20 relative">
              <Droplets className="w-8 h-8 mb-2 text-blue-200" />
              <span className="text-sm opacity-80 uppercase tracking-wider font-semibold">Humidity</span>
              <span className="text-2xl font-bold">{data.main.humidity}%</span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block w-56 bg-slate-900/95 text-white text-xs rounded-xl p-3 shadow-xl z-50 text-center pointer-events-none backdrop-blur-md border border-slate-700/50">
                {getHumidityDescription(data.main.humidity, data.main.temp)}
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900/95 rotate-45 border-r border-b border-slate-700/50"></div>
              </div>
            </div>
            <div className="group cursor-help bg-white/20 rounded-2xl p-4 flex flex-col items-center justify-center backdrop-blur-sm border border-white/20 relative">
              <Wind className="w-8 h-8 mb-2 opacity-80" />
              <span className="text-sm opacity-80 uppercase tracking-wider font-semibold">Wind</span>
              <span className="text-2xl font-bold">{data.wind.speed} m/s</span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block w-56 bg-slate-900/95 text-white text-xs rounded-xl p-3 shadow-xl z-50 text-center pointer-events-none backdrop-blur-md border border-slate-700/50">
                {getWindDescription(data.wind.speed)}
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900/95 rotate-45 border-r border-b border-slate-700/50"></div>
              </div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4 flex flex-col items-center justify-center backdrop-blur-sm border border-white/20">
              <div className="flex gap-2">
                <div className="flex flex-col items-center">
                  <ArrowUp className="w-5 h-5 text-red-300" />
                  <span className="font-bold">{Math.round(data.main.temp_max)}°</span>
                </div>
                <div className="flex flex-col items-center">
                  <ArrowDown className="w-5 h-5 text-blue-300" />
                  <span className="font-bold">{Math.round(data.main.temp_min)}°</span>
                </div>
              </div>
              <span className="text-sm opacity-80 uppercase tracking-wider font-semibold mt-2">Hi / Lo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
