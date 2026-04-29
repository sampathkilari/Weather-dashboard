import React from 'react';
import { format } from 'date-fns';

const ForecastGrid = ({ data }) => {
  // Aggregate data by day. The API returns 3-hour forecasts (40 items total).
  const dailyForecast = {};

  data.list.forEach(item => {
    const dateStr = item.dt_txt.split(' ')[0]; // yyyy-mm-dd
    if (!dailyForecast[dateStr]) {
      dailyForecast[dateStr] = [];
    }
    dailyForecast[dateStr].push(item);
  });

  // Get the midday forecast for simplicity, or the first one if midday isn't available
  const displayDays = Object.keys(dailyForecast).slice(1, 6).map(dateStr => {
    const dayData = dailyForecast[dateStr];
    // Find item closest to 12:00:00
    const midDay = dayData.find(d => d.dt_txt.includes('12:00:00')) || dayData[Math.floor(dayData.length/2)];
    
    // Find min/max for the day
    const minTemp = Math.min(...dayData.map(d => d.main.temp_min));
    const maxTemp = Math.max(...dayData.map(d => d.main.temp_max));
    
    return {
      date: dateStr,
      icon: midDay.weather[0].icon,
      condition: midDay.weather[0].main,
      minTemp,
      maxTemp
    };
  });

  return (
    <div className="glassmorphism p-6 sm:p-8 rounded-3xl">
      <h3 className="text-2xl font-bold mb-6">5-Day Forecast</h3>
      
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {displayDays.map((day, idx) => (
          <div key={idx} className="bg-white/50 dark:bg-slate-800/50 rounded-2xl p-4 flex flex-col items-center justify-center border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition">
            <span className="font-semibold text-lg">
              {format(new Date(day.date), 'EEE')}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {format(new Date(day.date), 'MMM d')}
            </span>
            
            <img 
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`} 
              alt={day.condition}
              className="w-16 h-16 my-2 drop-shadow-sm" 
            />
            
            <div className="flex items-center gap-3 font-medium">
              <span className="text-red-500 dark:text-red-400">{Math.round(day.maxTemp)}°</span>
              <span className="text-blue-500 dark:text-blue-400">{Math.round(day.minTemp)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastGrid;
