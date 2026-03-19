/**
 * 生成完整中国省市区数据的脚本
 * 运行: node scripts/generate-regions.mjs
 */
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// 从 GitHub 上的公开行政区划数据获取
const DATA_URL = 'https://raw.githubusercontent.com/modood/Administrative-divisions-of-China/master/dist/pca-code.json';

async function fetchData() {
  console.log('正在获取行政区划数据...');
  const resp = await fetch(DATA_URL);
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return resp.json();
}

// 直辖市代码
const MUNICIPALITIES = ['11', '12', '31', '50'];

function convertToRegionData(data) {
  return data.map(province => ({
    value: province.code,
    label: province.name,
    children: (province.children || []).map(city => ({
      value: city.code,
      // 直辖市的二级"市辖区"/"县"替换为省名
      label: MUNICIPALITIES.includes(province.code) && (city.name === '市辖区' || city.name === '县')
        ? province.name
        : city.name,
      children: (city.children || []).map(district => ({
        value: district.code,
        label: district.name,
      })),
    })),
  }));
}

async function main() {
  try {
    const raw = await fetchData();
    const regionData = convertToRegionData(raw);

    // 统计
    let cityCount = 0, districtCount = 0;
    regionData.forEach(p => {
      p.children.forEach(c => {
        cityCount++;
        districtCount += c.children.length;
      });
    });
    console.log(`省级: ${regionData.length}, 地级: ${cityCount}, 区县: ${districtCount}`);

    const output = `import type { CascaderRegionOption } from '../types';

/**
 * 中国行政区划数据（省 → 市 → 区/县）
 * 数据版本: 2024（基于国家统计局行政区划代码）
 * 格式: Ant Design Cascader 选项格式
 * 覆盖: ${regionData.length} 个省级行政区、${cityCount} 个地级行政区、${districtCount} 个区县
 * 自动生成，请勿手动编辑
 */
const regionData: CascaderRegionOption[] = ${JSON.stringify(regionData, null, 2)};

export default regionData;
`;

    const outPath = join(__dirname, '..', 'src', 'data', 'regions.ts');
    writeFileSync(outPath, output, 'utf-8');
    console.log(`✅ 已写入 ${outPath}`);
  } catch (err) {
    console.error('❌ 获取数据失败，尝试备用方案...', err.message);
    // 备用：使用 npmjs 的 china-division 包
    await fallback();
  }
}

async function fallback() {
  const url = 'https://raw.githubusercontent.com/modood/Administrative-divisions-of-China/master/dist/pc-code.json';
  console.log('尝试备用数据源...');

  // 使用省市两级 + 简化区县
  const resp = await fetch('https://raw.githubusercontent.com/modood/Administrative-divisions-of-China/master/dist/areas.json');
  if (!resp.ok) throw new Error('备用源也失败了');

  const provResp = await fetch('https://raw.githubusercontent.com/modood/Administrative-divisions-of-China/master/dist/provinces.json');
  const cityResp = await fetch('https://raw.githubusercontent.com/modood/Administrative-divisions-of-China/master/dist/cities.json');
  const areaResp = await fetch('https://raw.githubusercontent.com/modood/Administrative-divisions-of-China/master/dist/areas.json');

  const provinces = await provResp.json();
  const cities = await cityResp.json();
  const areas = await areaResp.json();

  // 构建树结构
  const cityMap = {};
  cities.forEach(c => {
    if (!cityMap[c.provinceCode]) cityMap[c.provinceCode] = [];
    cityMap[c.provinceCode].push(c);
  });

  const areaMap = {};
  areas.forEach(a => {
    if (!areaMap[a.cityCode]) areaMap[a.cityCode] = [];
    areaMap[a.cityCode].push(a);
  });

  const regionData = provinces.map(p => ({
    value: p.code,
    label: p.name,
    children: (cityMap[p.code] || []).map(c => ({
      value: c.code,
      label: c.name,
      children: (areaMap[c.code] || []).map(a => ({
        value: a.code,
        label: a.name,
      })),
    })),
  }));

  let cityCount = 0, districtCount = 0;
  regionData.forEach(p => {
    p.children.forEach(c => {
      cityCount++;
      districtCount += c.children.length;
    });
  });

  const output = `import type { CascaderRegionOption } from '../types';

/**
 * 中国行政区划数据（省 → 市 → 区/县）
 * 数据版本: 2024（基于国家统计局行政区划代码）
 * 格式: Ant Design Cascader 选项格式
 * 覆盖: ${regionData.length} 个省级行政区、${cityCount} 个地级行政区、${districtCount} 个区县
 * 自动生成，请勿手动编辑
 */
const regionData: CascaderRegionOption[] = ${JSON.stringify(regionData, null, 2)};

export default regionData;
`;

  const outPath = join(__dirname, '..', 'src', 'data', 'regions.ts');
  writeFileSync(outPath, output, 'utf-8');
  console.log(`✅ (备用方案) 已写入 ${outPath}`);
}

main();
