import type { InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

/** 单条日志记录 */
export interface ApiLogEntry {
  id: number;
  timestamp: string;
  method: string;
  url: string;
  params: Record<string, unknown>;
  status: number | null;
  statusText: string;
  responseCode: string | null;
  duration: number;
  success: boolean;
  errorMessage: string | null;
}

/** 日志变更监听器 */
type LogListener = (logs: ApiLogEntry[]) => void;

class ApiLogger {
  private logs: ApiLogEntry[] = [];
  private maxLogs = 200;
  private idCounter = 0;
  private listeners: Set<LogListener> = new Set();

  /** 获取所有日志（最新的在前） */
  getLogs(): ApiLogEntry[] {
    return [...this.logs];
  }

  /** 清除日志 */
  clear(): void {
    this.logs = [];
    this.notify();
  }

  /** 订阅日志变更 */
  subscribe(listener: LogListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    const snapshot = this.getLogs();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  /** 记录一条成功的请求 */
  logSuccess(config: InternalAxiosRequestConfig, response: AxiosResponse): void {
    const entry = this.buildEntry(config, response);
    this.push(entry);
  }

  /** 记录一条失败的请求 */
  logError(config: InternalAxiosRequestConfig | undefined, error: AxiosError): void {
    const entry: ApiLogEntry = {
      id: ++this.idCounter,
      timestamp: new Date().toISOString(),
      method: (config?.method || 'GET').toUpperCase(),
      url: this.buildUrl(config),
      params: this.safeParams(config),
      status: error.response?.status ?? null,
      statusText: error.response?.statusText ?? error.message,
      responseCode: (error.response?.data as Record<string, unknown>)?.code as string ?? null,
      duration: this.getDuration(config),
      success: false,
      errorMessage: error.message,
    };
    this.push(entry);
  }

  private buildEntry(config: InternalAxiosRequestConfig, response: AxiosResponse): ApiLogEntry {
    const data = response.data as Record<string, unknown> | undefined;
    return {
      id: ++this.idCounter,
      timestamp: new Date().toISOString(),
      method: (config.method || 'GET').toUpperCase(),
      url: this.buildUrl(config),
      params: this.safeParams(config),
      status: response.status,
      statusText: response.statusText,
      responseCode: (data?.code as string) ?? null,
      duration: this.getDuration(config),
      success: data?.code === '200',
      errorMessage: null,
    };
  }

  private buildUrl(config?: InternalAxiosRequestConfig): string {
    if (!config) return 'unknown';
    const base = config.baseURL || '';
    const path = config.url || '';
    return `${base}${path}`;
  }

  private safeParams(config?: InternalAxiosRequestConfig): Record<string, unknown> {
    if (!config?.params) return {};
    return { ...(config.params as Record<string, unknown>) };
  }

  private getDuration(config?: InternalAxiosRequestConfig): number {
    const start = (config as unknown as Record<string, unknown>)?._startTime as number;
    return start ? Date.now() - start : 0;
  }

  private push(entry: ApiLogEntry): void {
    this.logs.unshift(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(0, this.maxLogs);
    }

    // 同时输出到 console（开发环境）
    if (import.meta.env.DEV) {
      const icon = entry.success ? '\u2705' : '\u274c';
      console.groupCollapsed(
        `${icon} [API] ${entry.method} ${entry.url} — ${entry.duration}ms`
      );
      console.log('Params:', entry.params);
      console.log('Status:', entry.status, entry.statusText);
      console.log('Response Code:', entry.responseCode);
      if (entry.errorMessage) console.error('Error:', entry.errorMessage);
      console.groupEnd();
    }

    this.notify();
  }
}

/** 全局唯一日志实例 */
export const apiLogger = new ApiLogger();
