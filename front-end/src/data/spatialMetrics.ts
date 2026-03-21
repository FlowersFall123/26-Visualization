// 空间私密度数据（热力图用）
export const privacyHeatmapData = [
  // [col, row, value] — 网格坐标对应院落区域
  // 行0=北，行4=南；列0=西，列4=东
  [2, 0, 9], // 正房 - 极高私密
  [1, 0, 8], [3, 0, 8],
  [0, 2, 7], // 西厢房 - 高私密
  [4, 2, 7], // 东厢房 - 高私密
  [2, 2, 5], // 庭院中心 - 半公共
  [1, 2, 4], [3, 2, 4],
  [2, 4, 3], // 倒座房 - 半公共
  [1, 4, 2], [3, 4, 2],
  [2, 3, 2], // 外院 - 公共
  [4, 4, 1], // 大门 - 公共
]

export const privacyXAxis = ['西侧', '西中', '中轴', '东中', '东侧']
export const privacyYAxis = ['北（正房）', '内院北', '中心庭院', '内院南', '南（倒座）']

// 空间等级雷达数据
export const spaceRadarData = [
  {
    name: '正房',
    value: [10, 9, 9, 8, 7, 10],
  },
  {
    name: '东厢房',
    value: [7, 6, 7, 5, 6, 6],
  },
  {
    name: '西厢房',
    value: [6, 6, 7, 5, 6, 5],
  },
  {
    name: '倒座房',
    value: [4, 3, 2, 7, 4, 3],
  },
  {
    name: '中心庭院',
    value: [9, 5, 3, 9, 8, 9],
  },
]

export const spaceRadarIndicators = [
  { name: '礼序地位', max: 10 },
  { name: '私密程度', max: 10 },
  { name: '家庭核心性', max: 10 },
  { name: '公共开放性', max: 10 },
  { name: '日照采光', max: 10 },
  { name: '文化象征', max: 10 },
]

// 桑基图：动线与访问流向
export const sankeyData = {
  nodes: [
    { name: '院门' },
    { name: '外院' },
    { name: '影壁' },
    { name: '垂花门' },
    { name: '中心庭院' },
    { name: '正房' },
    { name: '东厢房' },
    { name: '西厢房' },
    { name: '倒座房' },
  ],
  links: [
    { source: '院门', target: '外院', value: 10 },
    { source: '外院', target: '影壁', value: 4 },
    { source: '外院', target: '倒座房', value: 3 },
    { source: '外院', target: '垂花门', value: 7 },
    { source: '垂花门', target: '中心庭院', value: 7 },
    { source: '中心庭院', target: '正房', value: 3 },
    { source: '中心庭院', target: '东厢房', value: 2 },
    { source: '中心庭院', target: '西厢房', value: 2 },
  ],
}

// 漏斗图：空间递进层级
export const funnelData = [
  { value: 100, name: '街道公共空间' },
  { value: 75, name: '院门外院' },
  { value: 55, name: '影壁过渡' },
  { value: 40, name: '垂花门内院' },
  { value: 25, name: '中心庭院' },
  { value: 10, name: '正房内部' },
]

// 横向条形图：空间等级
export const spaceRankData = [
  { name: '正房', rank: 10, privacy: 9, openness: 2 },
  { name: '中心庭院', rank: 9, privacy: 5, openness: 8 },
  { name: '垂花门', rank: 8, privacy: 7, openness: 4 },
  { name: '院门', rank: 8, privacy: 1, openness: 10 },
  { name: '东厢房', rank: 7, privacy: 7, openness: 3 },
  { name: '西厢房', rank: 6, privacy: 7, openness: 3 },
  { name: '倒座房', rank: 4, privacy: 3, openness: 7 },
]
