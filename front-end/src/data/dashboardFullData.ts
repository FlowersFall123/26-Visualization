// 大屏完整数据集
export const dashboardFullData = {
  // 六维成就雷达
  achievementRadar: {
    indicators: [
      { name: '空间组织', max: 10 },
      { name: '礼序表达', max: 10 },
      { name: '居住舒适', max: 10 },
      { name: '私密性', max: 10 },
      { name: '审美营造', max: 10 },
      { name: '文化象征', max: 10 },
    ],
    data: [
      {
        value: [9, 10, 8, 9, 9, 10],
        name: '四合院成就',
      },
    ],
  },

  // 环境适应雷达
  climateRadar: {
    indicators: [
      { name: '采光适应', max: 10 },
      { name: '通风效率', max: 10 },
      { name: '温度调节', max: 10 },
      { name: '湿度控制', max: 10 },
      { name: '隔音隐私', max: 10 },
      { name: '四时宜居', max: 10 },
    ],
    data: [
      {
        value: [8, 9, 7, 8, 9, 9],
        name: '环境智慧',
      },
    ],
  },

  // 四季使用变化
  seasonalData: {
    xData: ['春', '夏', '秋', '冬'],
    series: [
      { name: '庭院使用', data: [7, 9, 8, 5], color: '#B08D57' },
      { name: '正房活动', data: [6, 4, 7, 9], color: '#A63A32' },
      { name: '厢房使用', data: [8, 7, 8, 7], color: '#8B6B4A' },
      { name: '外出频率', data: [5, 3, 6, 4], color: '#5E6B65' },
    ],
  },

  // 建筑单元权重
  unitWeights: [
    { name: '正房', value: 95, importance: '极高' },
    { name: '中心庭院', value: 100, importance: '极高' },
    { name: '东厢房', value: 70, importance: '高' },
    { name: '西厢房', value: 70, importance: '高' },
    { name: '垂花门', value: 62, importance: '中高' },
    { name: '影壁', value: 60, importance: '中高' },
    { name: '倒座房', value: 55, importance: '中' },
  ],

  // 空间层级漏斗
  spatialFunnel: [
    { name: '四合院整体', value: 100 },
    { name: '外院 / 内院', value: 85 },
    { name: '主要建筑单元', value: 70 },
    { name: '功能分区', value: 55 },
    { name: '具体活动空间', value: 40 },
  ],

  // 文化关键词
  culturalKeywords: [
    { name: '中轴对称', value: 95 },
    { name: '礼序递进', value: 90 },
    { name: '围合庭院', value: 88 },
    { name: '内外有别', value: 85 },
    { name: '采光通风', value: 80 },
    { name: '东方美学', value: 92 },
    { name: '家族秩序', value: 87 },
    { name: '空间智慧', value: 83 },
  ],

  // 成就指标
  achievements: [
    {
      title: '空间组织',
      value: '9/10',
      desc: '中轴对称·主次分明·围合有序',
      color: '#A63A32',
      icon: '⊙',
    },
    {
      title: '礼序表达',
      value: '10/10',
      desc: '尊卑递进·等级明确·秩序完美',
      color: '#B08D57',
      icon: '◆',
    },
    {
      title: '环境适应',
      value: '8/10',
      desc: '四时宜居·采光通风·生态智慧',
      color: '#8B6B4A',
      icon: '◎',
    },
    {
      title: '审美营造',
      value: '9/10',
      desc: '留白克制·东方意蕴·文化象征',
      color: '#5E6B65',
      icon: '◇',
    },
  ],

  // 主题选项
  themes: [
    { id: 'composition', label: '构成', emoji: '◫' },
    { id: 'ritual', label: '礼序', emoji: '◈' },
    { id: 'environment', label: '环境', emoji: '◎' },
    { id: 'aesthetics', label: '审美', emoji: '◇' },
  ],
}
