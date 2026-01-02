import WeatherUtils from './weatherUtils';

const DOMManipulator = {
  animateBars: (chartRef, weatherData) => {
    if (!chartRef.current || weatherData.length === 0) return;

    const ctx = chartRef.current;
    const bars = ctx.querySelectorAll('.temp-bar');

    bars.forEach((bar, index) => {
      if (weatherData[index]) {
        const temp = weatherData[index].temperature;
        const height = (temp / 40) * 100;

        setTimeout(() => {
          bar.style.height = `${height}%`;
          bar.style.backgroundColor = WeatherUtils.getColorByTemp(temp);
          bar.style.transition = 'all 0.5s ease-out';
        }, index * 100);
      }
    });
  },

  updateStatsStyle: (tasks) => {
    const stats = document.getElementById('task-stats');
    if (stats) {
      const activeCount = tasks.filter((t) => !t.completed).length;
      stats.style.color = activeCount > 5 ? '#ef4444' : '#6b7280';
      stats.style.fontWeight = activeCount > 5 ? 'bold' : 'normal';
    }
  }
};

export default DOMManipulator;
