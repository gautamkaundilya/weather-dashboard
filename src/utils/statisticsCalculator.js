const StatisticsCalculator = {
  calculateStats: (weatherData) => {
    if (weatherData.length === 0) {
      return { avgTemp: 0, maxTemp: 0, minTemp: 0 };
    }

    return weatherData.reduce(
      (acc, weather) => ({
        avgTemp: acc.avgTemp + weather.temperature / weatherData.length,
        maxTemp: Math.max(acc.maxTemp, weather.temperature),
        minTemp: Math.min(acc.minTemp, weather.temperature)
      }),
      { avgTemp: 0, maxTemp: -Infinity, minTemp: Infinity }
    );
  },

  calculateAverage: (data, key) => {
    const values = data.map((item) => item[key]);
    return values.reduce((sum, val) => sum + val, 0) / values.length;
  }
};

export default StatisticsCalculator;
