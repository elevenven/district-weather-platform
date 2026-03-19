import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { apiLogger } from './logger';
import { getJwtToken } from './jwt';

/**
 * 和风天气统一 API axios 实例
 * - 使用专属 API Host
 * - JWT Bearer Token 认证
 * - 自动记录调用日志
 */

const API_HOST = import.meta.env.VITE_QWEATHER_API_HOST as string;

const qweatherClient = axios.create({
  baseURL: `https://${API_HOST}`,
  timeout: 10000,
});

/** 注入 JWT Bearer Token + 记录请求开始时间 */
async function requestInterceptor(
  config: InternalAxiosRequestConfig
): Promise<InternalAxiosRequestConfig> {
  // 注入 JWT Bearer Token
  const token = await getJwtToken();
  config.headers.set('Authorization', `Bearer ${token}`);

  // 记录请求开始时间，用于计算耗时
  (config as unknown as Record<string, unknown>)._startTime = Date.now();
  return config;
}

// ---- 挂载拦截器 ----

qweatherClient.interceptors.request.use(requestInterceptor);
qweatherClient.interceptors.response.use(
  (response) => {
    apiLogger.logSuccess(response.config, response);
    return response;
  },
  (error) => {
    if (axios.isAxiosError(error)) {
      apiLogger.logError(error.config, error);
    }
    return Promise.reject(error);
  }
);

/**
 * 导出两个别名以保持外部引用兼容：
 * - qweatherApi: 天气数据请求
 * - qweatherGeoApi: 地理/城市搜索请求
 * 两者指向同一 axios 实例，新 API Host 统一承载所有请求。
 */
export const qweatherApi = qweatherClient;
export const qweatherGeoApi = qweatherClient;
