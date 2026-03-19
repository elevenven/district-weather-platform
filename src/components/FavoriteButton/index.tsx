import React from 'react';
import { Button, Tooltip } from 'antd';
import { StarOutlined, StarFilled } from '@ant-design/icons';
import { useWeather, useFavorites } from '../../hooks';
import type { FavoriteLocation } from '../../types';

const FavoriteButton: React.FC = () => {
  const { state } = useWeather();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { currentLocation } = state;

  if (!currentLocation || !currentLocation.locationId) {
    return null;
  }

  const favorited = isFavorite(currentLocation.locationId);

  const handleToggle = () => {
    if (favorited) {
      removeFavorite(currentLocation.locationId);
    } else {
      const fav: FavoriteLocation = {
        locationId: currentLocation.locationId,
        name: currentLocation.name,
        province: currentLocation.province,
        city: currentLocation.city,
        fullPath: `${currentLocation.province} / ${currentLocation.city} / ${currentLocation.name}`,
      };
      addFavorite(fav);
    }
  };

  return (
    <Tooltip title={favorited ? '取消收藏' : '添加收藏'}>
      <Button
        type="text"
        size="large"
        icon={
          favorited ? (
            <StarFilled style={{ color: '#fbbf24', fontSize: 20 }} />
          ) : (
            <StarOutlined style={{ color: '#64748b', fontSize: 20 }} />
          )
        }
        onClick={handleToggle}
        aria-label={favorited ? '取消收藏' : '添加收藏'}
      />
    </Tooltip>
  );
};

export default FavoriteButton;
