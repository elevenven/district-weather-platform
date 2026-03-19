import React from 'react';
import { Card, List, Button, Empty, Tooltip } from 'antd';
import { DeleteOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { useFavorites, useWeather } from '../../hooks';
import type { FavoriteLocation } from '../../types';
import type { CurrentLocation } from '../../context';
import './index.css';

const FavoriteList: React.FC = () => {
  const { favorites, removeFavorite } = useFavorites();
  const { selectLocation, state } = useWeather();

  const handleClick = (fav: FavoriteLocation) => {
    const location: CurrentLocation = {
      locationId: fav.locationId,
      name: fav.name,
      province: fav.province,
      city: fav.city,
    };
    selectLocation(location);
  };

  const handleDelete = (e: React.MouseEvent, locationId: string) => {
    e.stopPropagation();
    removeFavorite(locationId);
  };

  return (
    <Card
      className="favorite-card"
      title="收藏地区"
      bordered={false}
      size="small"
    >
      {favorites.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="暂无收藏，选择地区后点击星标收藏"
          className="favorite-empty"
        />
      ) : (
        <List
          dataSource={favorites}
          split={false}
          renderItem={(fav) => {
            const isActive = state.currentLocation?.locationId === fav.locationId;
            return (
              <List.Item
                className={`favorite-item ${isActive ? 'favorite-item-active' : ''}`}
                onClick={() => handleClick(fav)}
                extra={
                  <Tooltip title="删除收藏">
                    <Button
                      type="text"
                      size="small"
                      icon={<DeleteOutlined />}
                      className="favorite-delete-btn"
                      onClick={(e) => handleDelete(e, fav.locationId)}
                      aria-label={`删除收藏 ${fav.name}`}
                    />
                  </Tooltip>
                }
              >
                <List.Item.Meta
                  avatar={<EnvironmentOutlined className="favorite-item-icon" />}
                  title={fav.name}
                  description={`${fav.province} / ${fav.city}`}
                />
              </List.Item>
            );
          }}
        />
      )}
    </Card>
  );
};

export default FavoriteList;
