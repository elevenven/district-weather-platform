import React, { createContext, useCallback, useState, useEffect } from 'react';
import type { FavoriteLocation } from '../types';
import { loadFavorites, saveFavorites } from '../utils';

/** Favorites Context 类型 */
interface FavoritesContextType {
  favorites: FavoriteLocation[];
  /** 添加收藏 */
  addFavorite: (location: FavoriteLocation) => void;
  /** 删除收藏 */
  removeFavorite: (locationId: string) => void;
  /** 判断是否已收藏 */
  isFavorite: (locationId: string) => boolean;
}

export const FavoritesContext = createContext<FavoritesContextType | null>(null);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<FavoriteLocation[]>(() => loadFavorites());

  // 当收藏列表变化时同步到 localStorage
  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const addFavorite = useCallback((location: FavoriteLocation) => {
    setFavorites((prev) => {
      // 避免重复添加
      if (prev.some((f) => f.locationId === location.locationId)) {
        return prev;
      }
      return [...prev, location];
    });
  }, []);

  const removeFavorite = useCallback((locationId: string) => {
    setFavorites((prev) => prev.filter((f) => f.locationId !== locationId));
  }, []);

  const isFavorite = useCallback(
    (locationId: string) => {
      return favorites.some((f) => f.locationId === locationId);
    },
    [favorites]
  );

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};
