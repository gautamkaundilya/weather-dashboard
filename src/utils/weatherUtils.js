import { Cloud, Sun, CloudRain, Wind } from 'lucide-react';

const WeatherUtils = {
  cities: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Jaipur'],

  conditions: ['Sunny', 'Cloudy', 'Rainy', 'Windy'],

  createWeatherGenerator: () => {
    return (city) => ({
      id: Math.random(),
      city,
      temperature: Math.floor(Math.random() * 20) + 20,
      humidity: Math.floor(Math.random() * 40) + 40,
      windSpeed: Math.floor(Math.random() * 30) + 5,
      condition: WeatherUtils.conditions[Math.floor(Math.random() * 4)],
      visibility: Math.floor(Math.random() * 5) + 5,
      pressure: Math.floor(Math.random() * 20) + 1000
    });
  },

  createConditionFilter: (condition) => {
    return (weather) => condition === 'all' || weather.condition === condition;
  },

  createSorter: (key, order = 'asc') => {
    return (a, b) => {
      const comparison = a[key] - b[key];
      return order === 'asc' ? comparison : -comparison;
    };
  },

  getIcon: (condition) => {
    const icons = {
      Sunny: Sun,
      Cloudy: Cloud,
      Rainy: CloudRain,
      Windy: Wind
    };
    return icons[condition] || Cloud;
  },

  getColorByTemp: (temp) => {
    if (temp > 35) return '#ef4444';
    if (temp > 30) return '#f97316';
    if (temp > 25) return '#eab308';
    return '#3b82f6';
  }
};

export default WeatherUtils;
