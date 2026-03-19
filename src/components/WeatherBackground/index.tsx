import React from 'react';
import './index.css';

/** 纯 CSS 动态天气背景 —— 星空 + 流星 + 浮云 */
const WeatherBackground: React.FC = () => {
  return (
    <div className="weather-bg">
      {/* 星星层 */}
      <div className="stars stars-sm" />
      <div className="stars stars-md" />
      <div className="stars stars-lg" />

      {/* 流星 */}
      <div className="meteors">
        <span className="meteor meteor-1" />
        <span className="meteor meteor-2" />
        <span className="meteor meteor-3" />
      </div>

      {/* 浮动光斑 */}
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />
    </div>
  );
};

export default WeatherBackground;
