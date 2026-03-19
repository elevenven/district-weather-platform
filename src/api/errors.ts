import axios from 'axios';

/** 天气 API 错误类型 */
export const WeatherErrorType = {
  NETWORK: 'NETWORK',
  TIMEOUT: 'TIMEOUT',
  API_ERROR: 'API_ERROR',
  NO_API_KEY: 'NO_API_KEY',         // 保持兼容
  NO_CREDENTIALS: 'NO_CREDENTIALS', // 新名称
  UNKNOWN: 'UNKNOWN',
} as const;

export type WeatherErrorType = (typeof WeatherErrorType)[keyof typeof WeatherErrorType];

/** 结构化天气错误 */
export class WeatherApiError extends Error {
  type: WeatherErrorType;
  statusCode?: string;

  constructor(type: WeatherErrorType, message: string, statusCode?: string) {
    super(message);
    this.name = 'WeatherApiError';
    this.type = type;
    this.statusCode = statusCode;
  }
}

/**
 * 将 axios 错误转换为结构化错误
 */
export function handleApiError(error: unknown): WeatherApiError {
  if (error instanceof WeatherApiError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return new WeatherApiError(
        WeatherErrorType.TIMEOUT,
        '请求超时，请检查网络后重试'
      );
    }

    if (!error.response) {
      return new WeatherApiError(
        WeatherErrorType.NETWORK,
        '网络连接失败，请检查网络设置'
      );
    }

    return new WeatherApiError(
      WeatherErrorType.API_ERROR,
      `API 请求失败 (${error.response.status})`,
      String(error.response.status)
    );
  }

  return new WeatherApiError(
    WeatherErrorType.UNKNOWN,
    '未知错误，请稍后重试'
  );
}
