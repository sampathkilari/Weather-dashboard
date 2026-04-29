import React from 'react';
import { Lightbulb, Umbrella, Sun, Wind, ThermometerSnowflake, Droplets } from 'lucide-react';

const WeatherRecommendations = ({ data }) => {
  if (!data) return null;

  const getRecommendations = () => {
    const recommendations = [];
    const temp = data.main.temp;
    const condition = data.weather[0].main.toLowerCase();
    const windSpeed = data.wind.speed;

    // Temperature based
    if (temp > 30) {
      recommendations.push({
        icon: <Sun className="w-6 h-6 text-yellow-500" />,
        title: "High Temperature Alert",
        text: "It's quite hot outside. Stay hydrated, avoid strenuous outdoor activities, and wear light clothing."
      });
    } else if (temp < 10) {
      recommendations.push({
        icon: <ThermometerSnowflake className="w-6 h-6 text-blue-500" />,
        title: "Cold Weather Advisory",
        text: "Temperatures are low. Wear warm layers, a coat, and consider indoor activities."
      });
    }

    // Condition based
    if (condition.includes('rain') || condition.includes('drizzle')) {
      recommendations.push({
        icon: <Umbrella className="w-6 h-6 text-blue-400" />,
        title: "Rain Expected",
        text: "Don't forget your umbrella or raincoat! Roads might be slippery."
      });
    } else if (condition.includes('clear') && temp > 15 && temp <= 30) {
      recommendations.push({
        icon: <Sun className="w-6 h-6 text-orange-400" />,
        title: "Perfect Weather",
        text: "It's a great day for outdoor activities like a walk in the park or a picnic."
      });
    } else if (condition.includes('snow')) {
      recommendations.push({
        icon: <ThermometerSnowflake className="w-6 h-6 text-white bg-blue-300 rounded-full" />,
        title: "Snowfall Expected",
        text: "Drive carefully and dress warmly. Great time for building a snowman!"
      });
    }

    // Wind based
    if (windSpeed > 10) { // 10 m/s is roughly 36 km/h or 22 mph
      recommendations.push({
        icon: <Wind className="w-6 h-6 text-gray-400" />,
        title: "Strong Winds",
        text: "Expect gusty winds. Secure loose outdoor objects and be cautious if driving a high-profile vehicle."
      });
    }

    // Humidity based
    if (data.main.humidity > 85 && temp > 25) {
      recommendations.push({
        icon: <Droplets className="w-6 h-6 text-blue-300" />,
        title: "High Humidity",
        text: "It feels very muggy. The heat index might make it feel hotter than it actually is."
      });
    }

    // Default fallback if no specific conditions are met
    if (recommendations.length === 0) {
      recommendations.push({
        icon: <Lightbulb className="w-6 h-6 text-yellow-500" />,
        title: "Moderate Conditions",
        text: "Weather is fairly typical. Have a great day!"
      });
    }

    return recommendations;
  };

  const recommendations = getRecommendations();

  return (
    <div className="glassmorphism p-6 sm:p-8 rounded-3xl mt-8">
      <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Lightbulb className="w-6 h-6 text-yellow-500" />
        Smart Recommendations
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec, idx) => (
          <div key={idx} className="bg-white/50 dark:bg-slate-800/50 rounded-2xl p-4 flex gap-4 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition">
            <div className="mt-1 flex-shrink-0">
              {rec.icon}
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-1">{rec.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {rec.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherRecommendations;
