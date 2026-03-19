import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';

/**
 * 获取收藏状态和操作方法
 */
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
