/** 省级数据 */
export interface Province {
  code: string;
  name: string;
  children: City[];
}

/** 市级数据 */
export interface City {
  code: string;
  name: string;
  children: District[];
}

/** 区/县级数据 */
export interface District {
  code: string;
  name: string;
}

/** 级联选择器选项格式 */
export interface CascaderRegionOption {
  value: string;
  label: string;
  children?: CascaderRegionOption[];
}
