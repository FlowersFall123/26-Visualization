// 大屏主题与叙事数据
export const dashboardThemes = [
  {
    id: 'composition',
    label: '构成',
    emoji: '🏛️',
    description: '四合院的空间构成与建筑组成',
  },
  {
    id: 'ritual',
    label: '礼序',
    emoji: '📐',
    description: '中轴对称与礼制秩序',
  },
  {
    id: 'life',
    label: '生活',
    emoji: '👨‍👩‍👧‍👦',
    description: '家族生活与空间承载',
  },
  {
    id: 'environment',
    label: '环境',
    emoji: '🌤️',
    description: '环境适应与气候智慧',
  },
  {
    id: 'aesthetics',
    label: '审美',
    emoji: '✨',
    description: '对称、留白、围合、层次',
  },
  {
    id: 'heritage',
    label: '脉络',
    emoji: '🗺️',
    description: '形成与传播的文化脉络',
  },
]

// 建筑部件数据
export const siheyuanParts = [
  {
    id: 'zhengfang',
    name: '正房',
    function: '长辈起居、家庭中心',
    status: '全院主位',
    meaning: '尊长有序、礼序核心',
    position: { x: 150, y: 50 },
    importance: 100,
    functionalScore: 8,
    aestheticScore: 9,
  },
  {
    id: 'dongxiang',
    name: '东厢房',
    function: '晚辈起居、日常生活',
    status: '次要居住',
    meaning: '家族秩序、代际分明',
    position: { x: 230, y: 150 },
    importance: 70,
    functionalScore: 7,
    aestheticScore: 6,
  },
  {
    id: 'xixiang',
    name: '西厢房',
    function: '晚辈起居、日常生活',
    status: '次要居住',
    meaning: '对称秩序、平衡布局',
    position: { x: 70, y: 150 },
    importance: 70,
    functionalScore: 7,
    aestheticScore: 6,
  },
  {
    id: 'daozuo',
    name: '倒座房',
    function: '仆人住所、杂物储藏',
    status: '辅助空间',
    meaning: '身份有别、功能分工',
    position: { x: 150, y: 250 },
    importance: 55,
    functionalScore: 6,
    aestheticScore: 4,
  },
  {
    id: 'damen',
    name: '大门',
    function: '出入转换、身份象征',
    status: '边界标志',
    meaning: '内外有别、礼仪门第',
    position: { x: 150, y: 280 },
    importance: 58,
    functionalScore: 5,
    aestheticScore: 7,
  },
  {
    id: 'yingbi',
    name: '影壁',
    function: '遮挡视线、风水象征',
    status: '仪式装置',
    meaning: '隐私保护、文化寓意',
    position: { x: 150, y: 290 },
    importance: 60,
    functionalScore: 4,
    aestheticScore: 8,
  },
  {
    id: 'tingyuan',
    name: '中心庭院',
    function: '采光通风、家族活动',
    status: '空间核心',
    meaning: '天人合一、生活中心',
    position: { x: 150, y: 150 },
    importance: 100,
    functionalScore: 7,
    aestheticScore: 10,
  },
]

// 六维成就评估数据
export const achievementRadarData = {
  categories: ['空间组织', '礼序表达', '家族承载', '环境适应', '居住舒适', '审美营造'],
  values: [85, 90, 88, 82, 80, 92],
}

// 环境适应数据
export const environmentRadarData = {
  categories: ['采光', '通风', '挡风', '遮阴', '灰空间', '院落微气候'],
  values: [88, 85, 80, 82, 78, 86],
}

// 四季使用变化数据
export const seasonalData = {
  seasons: ['春', '夏', '秋', '冬'],
  series: [
    { name: '院落活动强度', data: [7, 9, 8, 5] },
    { name: '廊下停留强度', data: [6, 8, 7, 6] },
    { name: '室内活动比重', data: [5, 4, 6, 8] },
  ],
}

// 文化关键词
export const culturalKeywords = [
  { name: '围合', weight: 95 },
  { name: '中轴', weight: 92 },
  { name: '礼序', weight: 90 },
  { name: '家族', weight: 88 },
  { name: '庭院', weight: 85 },
  { name: '留白', weight: 82 },
  { name: '私密', weight: 80 },
  { name: '天人合一', weight: 88 },
  { name: '对称', weight: 90 },
  { name: '秩序', weight: 92 },
]

// 四大成就摘要
export const achievementSummary = [
  {
    title: '空间组织成就',
    icon: '🏛️',
    description: '以中轴为骨，四面围合，形成明确的空间等级与功能分区',
    color: '#B08D57',
  },
  {
    title: '礼序文化表达',
    icon: '📐',
    description: '通过建筑布局体现尊卑有序、内外有别的传统礼制',
    color: '#A63A32',
  },
  {
    title: '家族生活承载',
    icon: '👨‍👩‍👧‍👦',
    description: '多代同堂、各得其所，承载完整的家族生活与代际关系',
    color: '#8B6B4A',
  },
  {
    title: '环境适应与审美',
    icon: '🌿',
    description: '顺应气候、采光通风，融合实用与美学的东方智慧',
    color: '#5E6B65',
  },
]
