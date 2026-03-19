import React from 'react';
import { Card, Skeleton, Empty } from 'antd';
import { useWeather } from '../../hooks';
import { getWeatherIconUrl, formatDate } from '../../utils';
import './index.css';

const ForecastList: React.FC = () => {
  const { state } = useWeather();
  const { forecast, loading, currentLocation } = state;

  // 加载骨架屏
  if (loading) {
    return (
      <Card className="forecast-card" title="未来天气" bordered={false}>
        <Skeleton active paragraph={{ rows: 3 }} />
      </Card>
    );
  }

  // 无数据
  if (!currentLocation) {
    return null;
  }

  if (forecast.length === 0) {
    return (
      <Card className="forecast-card" title="未来天气" bordered={false}>
        <Empty description="暂无预报数据" />
      </Card>
    );
  }

  return (
    <Card className="forecast-card" title="未来天气" bordered={false}>
      <div className="forecast-list">
        {forecast.map((day) => (
          <div key={day.fxDate} className="forecast-item">
            <div className="forecast-date">{formatDate(day.fxDate)}</div>
            <div className="forecast-icon-group">
              <img
                className="forecast-icon"
                src={getWeatherIconUrl(day.iconDay)}
                alt={day.textDay}
                width={32}
                height={32}
              />
              <span className="forecast-text">{day.textDay}</span>
            </div>
            <div className="forecast-temp">
              <span className="forecast-temp-high">{day.tempMax}°</span>
              <span className="forecast-temp-divider">/</span>
              <span className="forecast-temp-low">{day.tempMin}°</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ForecastList;
