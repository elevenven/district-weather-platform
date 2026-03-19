/** 当前天气数据 */
export interface CurrentWeather {
  /** 温度 (°C) */
  temp: string;
  /** 体感温度 (°C) */
  feelsLike: string;
  /** 天气状况文字 */
  text: string;
  /** 天气图标代码 */
  icon: string;
  /** 相对湿度 (%) */
  humidity: string;
  /** 风向 */
  windDir: string;
  /** 风力等级 */
  windScale: string;
  /** 风速 (km/h) */
  windSpeed: string;
  /** 数据更新时间 */
  obsTime: string;
}

/** 每日天气预报 */
export interface DailyForecast {
  /** 预报日期 (yyyy-MM-dd) */
  fxDate: string;
  /** 最高温度 (°C) */
  tempMax: string;
  /** 最低温度 (°C) */
  tempMin: string;
  /** 白天天气状况 */
  textDay: string;
  /** 夜间天气状况 */
  textNight: string;
  /** 白天天气图标代码 */
  iconDay: string;
  /** 夜间天气图标代码 */
  iconNight: string;
}

/** 位置信息 */
export interface Location {
  /** 位置 ID */
  locationId: string;
  /** 名称（区/县名） */
  name: string;
  /** 上级行政区划1（省） */
  adm1: string;
  /** 上级行政区划2（市） */
  adm2: string;
  /** 国家 */
  country: string;
}

/** 收藏的位置 */
export interface FavoriteLocation {
  /** 位置 ID（和风天气 LocationID） */
  locationId: string;
  /** 名称（区/县名） */
  name: string;
  /** 省 */
  province: string;
  /** 市 */
  city: string;
  /** 完整路径展示 */
  fullPath: string;
}
