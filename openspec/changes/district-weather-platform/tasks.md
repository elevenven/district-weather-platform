## 1. Project Setup

- [x] 1.1 Initialize React + TypeScript project using Vite (`npm create vite@latest` with react-ts template)
- [x] 1.2 Install dependencies: antd, axios, @ant-design/icons
- [x] 1.3 Set up project directory structure (api/, components/, hooks/, context/, data/, types/, utils/, pages/)
- [x] 1.4 Configure environment variables support (VITE_QWEATHER_API_KEY) with `.env.example` file
- [x] 1.5 Set up Ant Design and global styles (CSS reset, font, theme configuration)

## 2. Static Data & Type Definitions

- [x] 2.1 Create TypeScript type definitions for weather data (CurrentWeather, DailyForecast, Location, FavoriteLocation)
- [x] 2.2 Create TypeScript type definitions for QWeather API response structures
- [x] 2.3 Create TypeScript type definitions for region data (Province, City, District tree structure)
- [x] 2.4 Add China administrative region static JSON data (province → city → district with codes and names)

## 3. Weather API Integration

- [x] 3.1 Create API abstraction layer with axios instance (base URL, timeout 10s, API key injection via interceptor)
- [x] 3.2 Implement `fetchCurrentWeather(locationId)` function calling QWeather Now API
- [x] 3.3 Implement `fetchWeatherForecast(locationId)` function calling QWeather 3-day Forecast API
- [x] 3.4 Implement `searchLocation(keyword)` function calling QWeather City Lookup API
- [x] 3.5 Implement in-memory request cache with configurable TTL (default 30 minutes)
- [x] 3.6 Add error handling: structured error types, timeout handling, network error handling

## 4. State Management (Context)

- [x] 4.1 Create WeatherContext with useReducer for managing current location, weather data, loading/error states
- [x] 4.2 Create FavoritesContext for managing favorites list with localStorage read/write
- [x] 4.3 Create custom hooks: `useWeather()`, `useFavorites()` for component consumption
- [x] 4.4 Implement localStorage persistence helper with corruption-safe read/write and fallback

## 5. Region Selector Component

- [x] 5.1 Build RegionSelector component using Ant Design Cascader with province/city/district data
- [x] 5.2 Implement search/filter functionality within the Cascader (showSearch prop with custom filter)
- [x] 5.3 Connect region selection to WeatherContext — trigger weather fetch on district selection
- [x] 5.4 Display full region path as current selection label (e.g., "北京市 / 北京市 / 海淀区")

## 6. Weather Display Components

- [x] 6.1 Build WeatherCard component showing current weather (temperature, feels-like, condition icon, humidity, wind, update time)
- [x] 6.2 Build ForecastList component showing 3-day forecast (date, high/low temp, condition icon, description)
- [x] 6.3 Add loading skeleton state for WeatherCard and ForecastList
- [x] 6.4 Add error state with retry button for failed weather fetches
- [x] 6.5 Implement responsive layout: side-by-side on desktop (≥768px), stacked on mobile (<768px)

## 7. Favorites Feature

- [x] 7.1 Build FavoriteButton component (star icon toggle) that adds/removes current location from favorites
- [x] 7.2 Build FavoriteList sidebar/panel component displaying all saved locations
- [x] 7.3 Implement click-to-switch: clicking a favorite loads its weather and updates region selector
- [x] 7.4 Show empty state hint when no favorites exist ("暂无收藏，点击 ⭐ 收藏常用地区")
- [x] 7.5 Implement delete action on each favorite list item

## 8. Page Assembly & API Key Setup

- [x] 8.1 Build Home page composing RegionSelector, WeatherCard, ForecastList, FavoriteList, and FavoriteButton
- [x] 8.2 Build API Key configuration prompt page (shown when VITE_QWEATHER_API_KEY is not set)
- [x] 8.3 Implement default region logic: load 北京 weather on first visit with no saved data
- [x] 8.4 Add page header with app title and branding

## 9. Polish & Finalization

- [x] 9.1 Add weather condition icons/illustrations mapping (QWeather icon codes to visual assets)
- [x] 9.2 Test responsive layout on various screen sizes
- [x] 9.3 Add loading transitions and micro-interactions for better UX
- [x] 9.4 Create README.md with setup instructions (API key configuration, development, build)
