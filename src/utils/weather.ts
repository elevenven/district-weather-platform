/**
 * 获取和风天气图标 URL
 * @param iconCode 天气图标代码
 */
export function getWeatherIconUrl(iconCode: string): string {
  return `https://icons.qweather.com/assets/icons/${iconCode}.svg`;
}

/**
 * 格式化日期为中文显示
 * @param dateStr yyyy-MM-dd 格式
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const isSameDay = (d1: Date, d2: Date) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  if (isSameDay(date, today)) return '今天';
  if (isSameDay(date, tomorrow)) return '明天';

  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return `${date.getMonth() + 1}/${date.getDate()} ${weekDays[date.getDay()]}`;
}

/**
 * 格式化观测时间
 */
export function formatObsTime(obsTime: string): string {
  try {
    const date = new Date(obsTime);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes} 更新`;
  } catch {
    return obsTime;
  }
}
