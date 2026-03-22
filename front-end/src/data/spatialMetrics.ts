/**
 * 空间秩序数据
 * 参考：《北京四合院》马炳坚（1999）、空间句法（Space Syntax）可达性分析
 * 典型三进四合院：进深约60m，面宽约20m，正房台基高出庭院0.45-0.6m
 */

// 空间私密度热力图
export const privacyHeatmapData = [
  [2,0,9],[1,0,7],[3,0,7],
  [0,2,7],[4,2,7],
  [2,2,4],[1,2,3],[3,2,3],
  [2,4,3],[1,4,2],[3,4,2],
  [2,3,2],[4,4,1],
]

export const privacyXAxis = ['西侧','西中','中轴','东中','东侧']
export const privacyYAxis = ['北（正房）','内院北','中心庭院','内院南','南（倒座）']

// 空间等级雷达
export const spaceRadarData = [
  { name: '正房',     value: [10, 9, 9, 2, 8, 10] },
  { name: '东厢房',   value: [7,  7, 7, 4, 6,  6] },
  { name: '西厢房',   value: [6,  7, 7, 4, 6,  5] },
  { name: '倒座房',   value: [4,  3, 2, 7, 5,  3] },
  { name: '中心庭院', value: [9,  4, 3, 9, 9,  9] },
]

export const spaceRadarIndicators = [
  { name: '礼序地位',   max: 10 },
  { name: '私密程度',   max: 10 },
  { name: '家庭核心性', max: 10 },
  { name: '公共开放性', max: 10 },
  { name: '日照采光',   max: 10 },
  { name: '文化象征',   max: 10 },
]

// 桑基图：动线与访问流向
export const sankeyData = {
  nodes: [
    { name: '院门' },{ name: '外院' },{ name: '影壁' },
    { name: '垂花门' },{ name: '中心庭院' },
    { name: '正房' },{ name: '东厢房' },{ name: '西厢房' },{ name: '倒座房' },
  ],
  links: [
    { source: '院门',  target: '外院',   value: 10 },
    { source: '外院',  target: '影壁',   value: 4  },
    { source: '外院',  target: '倒座房', value: 3  },
    { source: '外院',  target: '垂花门', value: 7  },
    { source: '垂花门',target: '中心庭院',value: 7 },
    { source: '中心庭院',target: '正房',  value: 3 },
    { source: '中心庭院',target: '东厢房',value: 2 },
    { source: '中心庭院',target: '西厢房',value: 2 },
  ],
}

// 漏斗图：空间私密层级（基于Space Syntax可达性）
export const funnelData = [
  { value: 100, name: '街道公共空间' },
  { value: 72,  name: '院门外院' },
  { value: 55,  name: '影壁过渡' },
  { value: 38,  name: '垂花门内院' },
  { value: 22,  name: '中心庭院' },
  { value: 10,  name: '正房内部' },
]

// 横向条形图：空间等级
export const spaceRankData = [
  { name: '正房',     rank: 10, privacy: 9, openness: 2 },
  { name: '中心庭院', rank: 9,  privacy: 4, openness: 9 },
  { name: '垂花门',   rank: 8,  privacy: 7, openness: 4 },
  { name: '院门',     rank: 8,  privacy: 1, openness: 10 },
  { name: '东厢房',   rank: 7,  privacy: 7, openness: 4 },
  { name: '西厢房',   rank: 6,  privacy: 7, openness: 4 },
  { name: '倒座房',   rank: 4,  privacy: 3, openness: 7 },
]
