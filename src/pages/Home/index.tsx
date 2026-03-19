import React, { useEffect, useState } from 'react';
import {
  CloudOutlined,
  EnvironmentOutlined,
  StarOutlined,
  ClockCircleOutlined,
  HomeOutlined,
} from '@ant-design/icons';
import RegionSelector from '../../components/RegionSelector';
import WeatherCard from '../../components/WeatherCard';
import ForecastList from '../../components/ForecastList';
import FavoriteList from '../../components/FavoriteList';
import FavoriteButton from '../../components/FavoriteButton';
import ApiLogPanel from '../../components/ApiLogPanel';
import WeatherBackground from '../../components/WeatherBackground';
import { useWeather } from '../../hooks';
import { searchLocation } from '../../api';
import type { CurrentLocation } from '../../context';
import './index.css';

/** 热门城市快速入口 */
const QUICK_CITIES = [
  { name: '北京', emoji: '🏛️' },
  { name: '上海', emoji: '🌃' },
  { name: '广州', emoji: '🌸' },
  { name: '深圳', emoji: '🏙️' },
  { name: '杭州', emoji: '🏯' },
  { name: '成都', emoji: '🐼' },
  { name: '武汉', emoji: '🌉' },
  { name: '西安', emoji: '🏰' },
];

/** 实时时钟 Hook */
function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

/** 格式化日期显示 */
function formatClockDate(date: Date) {
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekDay = weekDays[date.getDay()];
  return `${month}月${day}日 ${weekDay}`;
}

const Home: React.FC = () => {
  const { state, selectLocation, goHome } = useWeather();
  const now = useClock();
  const hasWeather = !!(state.currentWeather && state.currentLocation);

  /** 点击热门城市 */
  const handleQuickCity = async (cityName: string) => {
    try {
      const results = await searchLocation(cityName);
      if (results.length > 0) {
        const loc = results[0];
        const location: CurrentLocation = {
          locationId: loc.locationId,
          name: loc.name,
          province: loc.adm1,
          city: loc.adm2,
        };
        await selectLocation(location);
      }
    } catch (err) {
      console.error('加载城市失败:', err);
    }
  };

  return (
    <div className="home-root">
      {/* 动态背景 */}
      <WeatherBackground />

      {/* 顶部导航 */}
      <header className="home-header">
        <div className="home-header-left">
          <div
            className={`home-logo ${hasWeather ? 'home-logo-clickable' : ''}`}
            onClick={hasWeather ? goHome : undefined}
            title={hasWeather ? '返回主页' : undefined}
          >
            {hasWeather ? <HomeOutlined /> : <CloudOutlined />}
          </div>
          <span
            className={`home-title ${hasWeather ? 'home-title-clickable' : ''}`}
            onClick={hasWeather ? goHome : undefined}
          >
            天气平台
          </span>
        </div>
        <div className="home-header-right">
          <RegionSelector />
          <FavoriteButton />
          <ApiLogPanel />
        </div>
      </header>

      {/* 主内容 */}
      <main className="home-main">
        {!hasWeather && !state.loading ? (
          /* ===== 空状态 - 沉浸式欢迎页 ===== */
          <div className="welcome-container">
            {/* 实时时钟 */}
            <div className="welcome-clock">
              <div className="clock-time">
                {now.getHours().toString().padStart(2, '0')}
                <span className="clock-colon">:</span>
                {now.getMinutes().toString().padStart(2, '0')}
              </div>
              <div className="clock-date">
                <ClockCircleOutlined />
                <span>{formatClockDate(now)}</span>
              </div>
            </div>

            {/* 欢迎标题 */}
            <div className="welcome-hero">
              <div className="welcome-icon-wrapper">
                <CloudOutlined className="welcome-icon" />
                <div className="welcome-icon-ring" />
              </div>
              <h1 className="welcome-title">探索天气世界</h1>
              <p className="welcome-subtitle">
                选择一个城市，即刻查看实时天气、未来预报与更多气象数据
              </p>
            </div>

            {/* 热门城市快速入口 */}
            <div className="quick-cities">
              <div className="quick-cities-header">
                <EnvironmentOutlined />
                <span>热门城市</span>
              </div>
              <div className="quick-cities-grid">
                {QUICK_CITIES.map((city) => (
                  <button
                    key={city.name}
                    className="quick-city-btn"
                    onClick={() => handleQuickCity(city.name)}
                  >
                    <span className="quick-city-emoji">{city.emoji}</span>
                    <span className="quick-city-name">{city.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 收藏入口 */}
            <div className="welcome-favorites">
              <div className="welcome-favorites-header">
                <StarOutlined />
                <span>我的收藏</span>
              </div>
              <FavoriteList />
            </div>
          </div>
        ) : (
          /* ===== 有数据 - Dashboard 布局 ===== */
          <div className="dashboard-container">
            <div className="dashboard-main">
              {/* 返回主页按钮 */}
              <button className="back-home-btn" onClick={goHome}>
                <HomeOutlined />
                <span>返回主页</span>
              </button>
              <WeatherCard />
              <ForecastList />
            </div>
            <aside className="dashboard-aside">
              {/* 时钟迷你版 */}
              <div className="mini-clock">
                <div className="mini-clock-time">
                  {now.getHours().toString().padStart(2, '0')}
                  <span className="clock-colon">:</span>
                  {now.getMinutes().toString().padStart(2, '0')}
                </div>
                <div className="mini-clock-date">{formatClockDate(now)}</div>
              </div>
              <FavoriteList />
              {/* 热门城市小版 */}
              <div className="sidebar-quick-cities">
                <div className="quick-cities-header">
                  <EnvironmentOutlined />
                  <span>快速切换</span>
                </div>
                <div className="sidebar-cities-list">
                  {QUICK_CITIES.slice(0, 4).map((city) => (
                    <button
                      key={city.name}
                      className="sidebar-city-btn"
                      onClick={() => handleQuickCity(city.name)}
                    >
                      <span>{city.emoji}</span>
                      <span>{city.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
