export const getTemperatureDescription = (temp) => {
  if (temp < 0) return "Freezing cold. High risk of frostbite. Dress in heavy layers.";
  if (temp < 10) return "Very cold weather. A heavy coat and warm clothing are highly recommended.";
  if (temp < 15) return "Cool weather. A light jacket or sweater is advisable.";
  if (temp < 25) return "Pleasant and comfortable temperature. Great for outdoor activities.";
  if (temp < 32) return "Warm to hot. Wear light, breathable clothing and stay hydrated.";
  return "Extreme heat. Avoid strenuous outdoor activities and drink plenty of water.";
};

export const getHumidityDescription = (humidity, temp) => {
  if (humidity < 30) return "Very dry air. May cause skin irritation or dry throat. Consider using a humidifier indoors.";
  if (humidity <= 60) return "Comfortable humidity levels. Optimal for most outdoor and indoor activities.";
  if (humidity <= 80) return "High humidity. It will feel muggy and sticky, making the temperature feel hotter than it is.";
  return "Oppressively humid. Sweating will be less effective at cooling your body down. Take frequent breaks if outside.";
};

export const getWindDescription = (speed) => {
  // Speed is in m/s
  if (speed < 1) return "Calm air. Smoke rises vertically. Very little air movement.";
  if (speed < 5) return "Light to gentle breeze. Leaves rustle and wind can be felt on the face.";
  if (speed < 10) return "Moderate to fresh breeze. Small trees sway. Good conditions for sailing.";
  if (speed < 15) return "Strong breeze. Umbrellas are difficult to use. Large branches in motion.";
  if (speed < 20) return "Gale force winds. Twigs break off trees, generally impedes walking.";
  return "Severe gale or storm. Potential for structural damage. Stay indoors if possible.";
};
