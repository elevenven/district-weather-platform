import { qweatherApi, qweatherGeoApi } from './client';
import { requestCache } from './cache';
import { handleApiError, WeatherApiError, WeatherErrorType } from './errors';
import { isCredentialsConfigured } from './jwt';
import type { CurrentWeather, DailyForecast, Location } from '../types';
import type {
  QWeatherNowResponse,
  QWeatherForecastResponse,
  QWeatherCityLookupResponse,
} from '../types';

/**
 * 获取实时天气
 * @param locationId 位置 ID
 */
export async function fetchCurrentWeather(
  locationId: string
): Promise<CurrentWeather> {
  const cacheKey = `weather_now_${locationId}`;
  const cached = requestCache.get<CurrentWeather>(cacheKey);
  if (cached) return cached;

  try {
    const { data } = await qweatherApi.get<QWeatherNowResponse>(
      '/v7/weather/now',
      {
        params: { location: locationId },
      }
    );

    if (data.code !== '200') {
      throw new WeatherApiError(
        WeatherErrorType.API_ERROR,
        `天气数据获取失败 (code: ${data.code})`,
        data.code
      );
    }

    const result: CurrentWeather = {
      temp: data.now.temp,
      feelsLike: data.now.feelsLike,
      text: data.now.text,
      icon: data.now.icon,
      humidity: data.now.humidity,
      windDir: data.now.windDir,
      windScale: data.now.windScale,
      windSpeed: data.now.windSpeed,
      obsTime: data.now.obsTime,
    };

    requestCache.set(cacheKey, result);
    return result;
  } catch (error) {
    throw handleApiError(error);
  }
}

/**
 * 获取 3 日天气预报
 * @param locationId 位置 ID
 */
export async function fetchWeatherForecast(
  locationId: string
): Promise<DailyForecast[]> {
  const cacheKey = `weather_forecast_${locationId}`;
  const cached = requestCache.get<DailyForecast[]>(cacheKey);
  if (cached) return cached;

  try {
    const { data } = await qweatherApi.get<QWeatherForecastResponse>(
      '/v7/weather/3d',
      {
        params: { location: locationId },
      }
    );

    if (data.code !== '200') {
      throw new WeatherApiError(
        WeatherErrorType.API_ERROR,
        `天气预报获取失败 (code: ${data.code})`,
        data.code
      );
    }

    const result: DailyForecast[] = data.daily.map((day) => ({
      fxDate: day.fxDate,
      tempMax: day.tempMax,
      tempMin: day.tempMin,
      textDay: day.textDay,
      textNight: day.textNight,
      iconDay: day.iconDay,
      iconNight: day.iconNight,
    }));

    requestCache.set(cacheKey, result);
    return result;
  } catch (error) {
    throw handleApiError(error);
  }
}

/**
 * 搜索城市/地区
 * @param keyword 搜索关键字
 */
export async function searchLocation(
  keyword: string
): Promise<Location[]> {
  const cacheKey = `geo_search_${keyword}`;
  const cached = requestCache.get<Location[]>(cacheKey);
  if (cached) return cached;

  try {
    const { data } = await qweatherGeoApi.get<QWeatherCityLookupResponse>(
      '/geo/v2/city/lookup',
      {
        params: { location: keyword, range: 'cn' },
      }
    );

    if (data.code !== '200') {
      // code 404 表示没有结果
      if (data.code === '404') {
        return [];
      }
      throw new WeatherApiError(
        WeatherErrorType.API_ERROR,
        `城市搜索失败 (code: ${data.code})`,
        data.code
      );
    }

    const result: Location[] = (data.location || []).map((loc) => ({
      locationId: loc.id,
      name: loc.name,
      adm1: loc.adm1,
      adm2: loc.adm2,
      country: loc.country,
    }));

    requestCache.set(cacheKey, result);
    return result;
  } catch (error) {
    throw handleApiError(error);
  }
}

/**
 * 检查 JWT 凭据是否已配置
 */
export function isApiKeyConfigured(): boolean {
  return isCredentialsConfigured();
}
