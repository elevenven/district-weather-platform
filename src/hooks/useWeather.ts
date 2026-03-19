import { useContext } from 'react';
import { WeatherContext } from '../context/WeatherContext';

/**
 * 获取天气状态和操作方法
 */
export function useWeather() {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
}
