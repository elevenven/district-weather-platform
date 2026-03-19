import React, { createContext, useReducer, useCallback } from 'react';
import type { CurrentWeather, DailyForecast } from '../types';
import { fetchCurrentWeather, fetchWeatherForecast } from '../api';

/** 当前位置信息 */
export interface CurrentLocation {
  locationId: string;
  name: string;
  province: string;
  city: string;
  /** 级联选择器值 [provinceCode, cityCode, districtCode] */
  cascaderValue?: string[];
}

/** Weather 状态 */
interface WeatherState {
  currentLocation: CurrentLocation | null;
  currentWeather: CurrentWeather | null;
  forecast: DailyForecast[];
  loading: boolean;
  error: string | null;
}

/** Weather Action */
type WeatherAction =
  | { type: 'SET_LOCATION'; payload: CurrentLocation }
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: { weather: CurrentWeather; forecast: DailyForecast[] } }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'RESET' };

const initialState: WeatherState = {
  currentLocation: null,
  currentWeather: null,
  forecast: [],
  loading: false,
  error: null,
};

function weatherReducer(state: WeatherState, action: WeatherAction): WeatherState {
  switch (action.type) {
    case 'SET_LOCATION':
      return { ...state, currentLocation: action.payload };
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        loading: false,
        currentWeather: action.payload.weather,
        forecast: action.payload.forecast,
        error: null,
      };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'RESET':
      return { ...initialState };
    default:
      return state;
  }
}

/** Context 类型 */
interface WeatherContextType {
  state: WeatherState;
  /** 选择位置并获取天气 */
  selectLocation: (location: CurrentLocation) => Promise<void>;
  /** 重试获取天气 */
  retry: () => Promise<void>;
  /** 清除错误 */
  clearError: () => void;
  /** 返回主页（清空天气数据） */
  goHome: () => void;
}

export const WeatherContext = createContext<WeatherContextType | null>(null);

export const WeatherProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  const fetchWeatherData = useCallback(async (locationId: string) => {
    dispatch({ type: 'FETCH_START' });
    try {
      const [weather, forecast] = await Promise.all([
        fetchCurrentWeather(locationId),
        fetchWeatherForecast(locationId),
      ]);
      dispatch({ type: 'FETCH_SUCCESS', payload: { weather, forecast } });
    } catch (err) {
      const message = err instanceof Error ? err.message : '获取天气数据失败';
      dispatch({ type: 'FETCH_ERROR', payload: message });
    }
  }, []);

  const selectLocation = useCallback(
    async (location: CurrentLocation) => {
      dispatch({ type: 'SET_LOCATION', payload: location });
      await fetchWeatherData(location.locationId);
    },
    [fetchWeatherData]
  );

  const retry = useCallback(async () => {
    if (state.currentLocation) {
      await fetchWeatherData(state.currentLocation.locationId);
    }
  }, [state.currentLocation, fetchWeatherData]);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  const goHome = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  return (
    <WeatherContext.Provider value={{ state, selectLocation, retry, clearError, goHome }}>
      {children}
    </WeatherContext.Provider>
  );
};
