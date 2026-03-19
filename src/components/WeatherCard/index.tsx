import React from 'react';
import { Skeleton, Button, Result } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { useWeather } from '../../hooks';
import { getWeatherIconUrl, formatObsTime } from '../../utils';
import './index.css';

const WeatherCard: React.FC = () => {
  const { state, retry } = useWeather();
  const { currentWeather, currentLocation, loading, error } = state;

  // 加载骨架屏
  if (loading) {
    return (
      <div className="weather-card weather-card-loading">
        <Skeleton active paragraph={{ rows: 4 }} />
      </div>
    );
  }

  // 错误状态
  if (error) {
    return (
      <div className="weather-card">
        <Result
          status="error"
          title="获取天气失败"
          subTitle={error}
          extra={
            <Button type="primary" icon={<ReloadOutlined />} onClick={retry}>
              重试
            </Button>
          }
        />
      </div>
    );
  }

  // 无数据时不渲染（由 Home 的 welcome 页面接管）
  if (!currentWeather || !currentLocation) {
    return null;
  }

  return (
    <div className="weather-card">
      <div className="weather-card-inner">
        {/* 左侧 - 温度与天气 */}
        <div className="weather-card-left">
          <div className="weather-card-location">
            <h2>{currentLocation.name}</h2>
            <span className="weather-card-region">
              {currentLocation.province} / {currentLocation.city}
            </span>
          </div>
          <div className="weather-card-temp-group">
            <img
              className="weather-card-icon"
              src={getWeatherIconUrl(currentWeather.icon)}
              alt={currentWeather.text}
              width={72}
              height={72}
            />
            <div className="weather-card-temp">
              <span className="weather-card-temp-value">{currentWeather.temp}</span>
              <span className="weather-card-temp-unit">°C</span>
            </div>
          </div>
          <div className="weather-card-condition">{currentWeather.text}</div>
          <span className="weather-card-update-time">
            更新于 {formatObsTime(currentWeather.obsTime)}
          </span>
        </div>

        {/* 右侧 - 详情网格 */}
        <div className="weather-card-right">
          <div className="weather-detail-grid">
            <div className="weather-detail-item">
              <span className="detail-icon">🌡️</span>
              <div className="detail-content">
                <span className="detail-label">体感温度</span>
                <span className="detail-value">{currentWeather.feelsLike}°C</span>
              </div>
            </div>
            <div className="weather-detail-item">
              <span className="detail-icon">💧</span>
              <div className="detail-content">
                <span className="detail-label">湿度</span>
                <span className="detail-value">{currentWeather.humidity}%</span>
              </div>
            </div>
            <div className="weather-detail-item">
              <span className="detail-icon">🌬️</span>
              <div className="detail-content">
                <span className="detail-label">风向</span>
                <span className="detail-value">{currentWeather.windDir}</span>
              </div>
            </div>
            <div className="weather-detail-item">
              <span className="detail-icon">🍃</span>
              <div className="detail-content">
                <span className="detail-label">风力</span>
                <span className="detail-value">{currentWeather.windScale}级</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
