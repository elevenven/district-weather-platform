import React, { useCallback } from 'react';
import { Cascader } from 'antd';
import { EnvironmentOutlined } from '@ant-design/icons';
import regionData from '../../data/regions';
import { useWeather } from '../../hooks';
import { searchLocation } from '../../api';
import type { CurrentLocation } from '../../context';
import type { CascaderRegionOption } from '../../types';
import './index.css';

/**
 * 从级联选择器值中找到对应的 label 路径
 */
function findLabels(
  options: CascaderRegionOption[],
  values: string[]
): string[] {
  const labels: string[] = [];
  let currentOptions = options;

  for (const val of values) {
    const found = currentOptions.find((opt) => opt.value === val);
    if (found) {
      labels.push(found.label);
      currentOptions = found.children || [];
    }
  }

  return labels;
}

const RegionSelector: React.FC = () => {
  const { state, selectLocation } = useWeather();

  const handleChange = useCallback(
    async (value: (string | number)[]) => {
      if (!value || value.length < 3) return;

      const [provinceCode, cityCode, districtCode] = value as string[];
      const labels = findLabels(regionData, [provinceCode, cityCode, districtCode]);
      const [province, city, district] = labels;

      // 使用和风天气 API 搜索获取 locationId
      try {
        const results = await searchLocation(district);
        // 简化省市名称用于匹配（去掉省/市/自治区/壮族/回族等后缀）
        const simplifyName = (name: string) =>
          name.replace(/(省|市|自治区|壮族|回族|维吾尔|特别行政区)$/g, '').replace(/(壮族|回族|维吾尔族)/g, '');
        const simpleProvince = simplifyName(province);
        const simpleCity = simplifyName(city);
        // 找到匹配省市的结果
        const matched = results.find(
          (r) => r.adm1.includes(simpleProvince) || r.adm2.includes(simpleCity)
        );

        const locationId = matched?.locationId || districtCode;
        const location: CurrentLocation = {
          locationId,
          name: district,
          province,
          city,
          cascaderValue: [provinceCode, cityCode, districtCode],
        };

        await selectLocation(location);
      } catch {
        // 如果搜索失败，使用行政区划代码作为 fallback
        const location: CurrentLocation = {
          locationId: districtCode,
          name: district,
          province,
          city,
          cascaderValue: [provinceCode, cityCode, districtCode],
        };
        await selectLocation(location);
      }
    },
    [selectLocation]
  );

  const filter = (inputValue: string, path: { label: string }[]) => {
    return path.some((option) =>
      option.label.toLowerCase().includes(inputValue.toLowerCase())
    );
  };

  const displayRender = (labels: string[]) => {
    return labels.join(' / ');
  };

  return (
    <div className="region-selector">
      <EnvironmentOutlined className="region-selector-icon" />
      <Cascader
        options={regionData}
        onChange={handleChange}
        placeholder="请选择省/市/区"
        showSearch={{ filter }}
        displayRender={displayRender}
        value={state.currentLocation?.cascaderValue}
        expandTrigger="hover"
        size="large"
        style={{ width: '100%' }}
        allowClear={false}
        notFoundContent="未找到匹配地区"
      />
    </div>
  );
};

export default RegionSelector;
