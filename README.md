# 天气平台

一个精确到区/县级的中国天气查询 Web 平台，支持省市区三级联动选择和地区收藏功能。

## 功能

- 省 → 市 → 区 三级联动地区选择，支持搜索
- 实时天气展示（温度、体感温度、湿度、风力、天气状况）
- 3 日天气预报
- 地区收藏（本地持久化存储）
- 响应式设计（桌面端 + 移动端）

## 技术栈

- React 18 + TypeScript
- Vite
- Ant Design 5
- 和风天气 (QWeather) API

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Key

前往 [和风天气开发平台](https://dev.qweather.com/) 注册并获取免费 API Key。

在项目根目录创建 `.env` 文件：

```bash
cp .env.example .env
```

编辑 `.env`，填入你的 API Key：

```
VITE_QWEATHER_API_KEY=your_actual_api_key
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 构建生产版本

```bash
npm run build
```

构建产物位于 `dist/` 目录，可部署到任意静态托管服务。

## 项目结构

```
src/
├── api/              # API 请求封装
├── components/       # UI 组件
│   ├── WeatherCard/  # 天气信息卡片
│   ├── RegionSelector/ # 地区选择器
│   ├── FavoriteList/ # 收藏列表
│   ├── ForecastList/ # 天气预报列表
│   └── FavoriteButton/ # 收藏按钮
├── hooks/            # 自定义 hooks
├── context/          # React Context 状态管理
├── data/             # 静态数据（行政区划）
├── types/            # TypeScript 类型定义
├── utils/            # 工具函数
├── pages/            # 页面组件
├── App.tsx
└── main.tsx
```

## 注意事项

- 和风天气免费版有每日请求次数限制，应用内置了 30 分钟的请求缓存
- 收藏数据保存在浏览器 localStorage 中，清除浏览器数据会丢失收藏
- 行政区划数据为静态数据，包含主要城市和地区
