import WeatherUtils from './weatherUtils';

const DataProcessor = {
  processWeatherData: (data, filterCondition, sortBy) => {
    const filterFn = WeatherUtils.createConditionFilter(filterCondition);
    const sortFn = WeatherUtils.createSorter(sortBy, 'desc');

    return data.filter(filterFn).sort(sortFn);
  },

  groupByCondition: (data) => {
    return data.reduce((acc, weather) => {
      const condition = weather.condition;
      if (!acc[condition]) {
        acc[condition] = [];
      }
      acc[condition].push(weather);
      return acc;
    }, {});
  }
};

export default DataProcessor;
