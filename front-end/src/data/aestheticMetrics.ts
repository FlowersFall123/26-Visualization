/**
 * 审美与文化数据
 * 参考：《北京四合院》马炳坚（1999）、《中国建筑美学》萧默（2010）
 */

// 雷达图：审美特征六维评估
export const aestheticRadarData = [
  { name: '四合院美学', value: [9, 10, 8, 9, 8, 9] },
]

export const aestheticRadarIndicators = [
  { name: '秩序感',   max: 10 },
  { name: '对称性',   max: 10 },
  { name: '层次感',   max: 10 },
  { name: '含蓄性',   max: 10 },
  { name: '围合感',   max: 10 },
  { name: '自然融合', max: 10 },
]

// 气泡图：文化关键词权重
export const keywordBubbleData = [
  { name: '围合',     value: 96 },
  { name: '中轴',     value: 93 },
  { name: '礼序',     value: 91 },
  { name: '对称',     value: 88 },
  { name: '庭院',     value: 95 },
  { name: '留白',     value: 80 },
  { name: '秩序',     value: 85 },
  { name: '层次',     value: 78 },
  { name: '天人合一', value: 83 },
  { name: '含蓄',     value: 75 },
  { name: '意境',     value: 72 },
  { name: '家族',     value: 79 },
]

// 横向条形图：核心审美元素权重（基于文献频次与建筑史评价综合）
export const aestheticElementsData = [
  { name: '中轴对称', value: 94 },
  { name: '围合庭院', value: 92 },
  { name: '礼序布局', value: 90 },
  { name: '院落留白', value: 86 },
  { name: '天井意境', value: 84 },
  { name: '木构节奏', value: 81 },
  { name: '灰瓦青砖', value: 78 },
  { name: '垂花门楼', value: 76 },
  { name: '雕梁画栋', value: 70 },
  { name: '游廊连通', value: 67 },
]

// 桑基图：建筑元素到文化意涵
export const aestheticSankeyData = {
  nodes: [
    { name: '中轴线' }, { name: '围合院' }, { name: '垂花门' },
    { name: '抄手廊' }, { name: '正房台基' }, { name: '灰瓦屋顶' },
    { name: '秩序美' }, { name: '礼制美' }, { name: '意境美' }, { name: '生活美' },
    { name: '文化象征' },
  ],
  links: [
    { source: '中轴线',   target: '秩序美',   value: 8 },
    { source: '中轴线',   target: '礼制美',   value: 6 },
    { source: '围合院',   target: '意境美',   value: 9 },
    { source: '围合院',   target: '生活美',   value: 7 },
    { source: '垂花门',   target: '礼制美',   value: 7 },
    { source: '垂花门',   target: '秩序美',   value: 4 },
    { source: '抄手廊',   target: '生活美',   value: 6 },
    { source: '抄手廊',   target: '意境美',   value: 5 },
    { source: '正房台基', target: '礼制美',   value: 8 },
    { source: '灰瓦屋顶', target: '意境美',   value: 7 },
    { source: '秩序美',   target: '文化象征', value: 8 },
    { source: '礼制美',   target: '文化象征', value: 9 },
    { source: '意境美',   target: '文化象征', value: 8 },
    { source: '生活美',   target: '文化象征', value: 7 },
  ],
}

// 象限散点图：功能性 × 审美性
export const quadrantData = [
  { name: '中心庭院', x: 8, y: 9,  size: 60 },
  { name: '正房',     x: 6, y: 10, size: 55 },
  { name: '垂花门',   x: 4, y: 9,  size: 35 },
  { name: '抄手廊',   x: 7, y: 7,  size: 30 },
  { name: '东厢房',   x: 7, y: 6,  size: 40 },
  { name: '西厢房',   x: 7, y: 6,  size: 38 },
  { name: '影壁',     x: 3, y: 8,  size: 25 },
  { name: '倒座房',   x: 7, y: 4,  size: 35 },
  { name: '院门',     x: 5, y: 8,  size: 30 },
]
