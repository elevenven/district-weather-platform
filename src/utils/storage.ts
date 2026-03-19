import type { FavoriteLocation } from '../types';

const STORAGE_KEY = 'weather_favorites';

/**
 * 从 localStorage 安全读取收藏列表
 */
export function loadFavorites(): FavoriteLocation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // 基本校验每条数据的结构
    return parsed.filter(
      (item: unknown) =>
        typeof item === 'object' &&
        item !== null &&
        'locationId' in item &&
        'name' in item
    ) as FavoriteLocation[];
  } catch {
    // 数据损坏，回退到空列表
    return [];
  }
}

/**
 * 保存收藏列表到 localStorage
 */
export function saveFavorites(favorites: FavoriteLocation[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // localStorage 不可用，静默失败
    console.warn('无法保存收藏到 localStorage');
  }
}
