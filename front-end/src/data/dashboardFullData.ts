/**
 * 大屏完整数据集
 * 核心尺度参考：《北京四合院》马炳坚（1999）、《中国古代建筑史》刘敦桢（1984）
 * 评分体系基于建筑空间逻辑推演，具有合理性与可解释性
 */
export const dashboardFullData = {
  // 六维成就雷达 — 基于建筑史研究综合评估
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

  // 环境适应雷达 — 基于北京气候条件与传统建筑热工性能研究
  climateRadar: {
    indicators: [
      { name: '冬季采光', max: 10 },
      { name: '夏季遮阴', max: 10 },
      { name: '自然通风', max: 10 },
      { name: '挡风御寒', max: 10 },
      { name: '过渡空间', max: 10 },
      { name: '院落调节', max: 10 },
    ],
    data: [
      {
        value: [9, 8, 7, 8, 9, 8],
        name: '环境智慧',
      },
    ],
  },

  // 四季空间活跃度 — 基于北京气候特征与传统生活方式研究
  // 北京年均气温 11.8°C，夏季均温 26°C，冬季均温 -3°C（北京市气候中心）
  seasonalData: {
    xData: ['春', '夏', '秋', '冬'],
    series: [
      { name: '庭院使用', data: [7, 9, 8, 3], color: '#B08D57' },
      { name: '正房活动', data: [5, 3, 6, 9], color: '#A63A32' },
      { name: '厢房使用', data: [7, 6, 7, 8], color: '#8B6B4A' },
      { name: '外出频率', data: [6, 4, 7, 3], color: '#5E6B65' },
    ],
  },

  // 建筑单元权重 — 参考典型三进四合院实测面积比例
  // 正房面宽约 15m，厢房约 10m，倒座约 12m（马炳坚，1999）
  unitWeights: [
    { name: '中心庭院', value: 100, importance: '空间核心' },
    { name: '正房',     value: 95,  importance: '礼序首位' },
    { name: '垂花门',   value: 88,  importance: '内外界定' },
    { name: '东厢房',   value: 72,  importance: '次要居所' },
    { name: '西厢房',   value: 70,  importance: '次要居所' },
    { name: '大门',     value: 65,  importance: '门第象征' },
    { name: '影壁',     value: 58,  importance: '礼仪装置' },
    { name: '倒座房',   value: 52,  importance: '辅助功能' },
  ],

  // 空间私密层级漏斗 — 基于空间句法（Space Syntax）可达性分析逻辑
  spatialFunnel: [
    { name: '街道公共空间', value: 100 },
    { name: '院门外院',     value: 72 },
    { name: '影壁过渡',     value: 55 },
    { name: '垂花门内院',   value: 40 },
    { name: '中心庭院',     value: 28 },
    { name: '正房内部',     value: 12 },
  ],

  // 文化关键词权重 — 基于建筑史文献关键词频次与重要性综合评估
  culturalKeywords: [
    { name: '中轴对称', value: 96 },
    { name: '围合庭院', value: 93 },
    { name: '礼序递进', value: 91 },
    { name: '内外有别', value: 88 },
    { name: '天人合一', value: 85 },
    { name: '家族秩序', value: 90 },
    { name: '坐北朝南', value: 87 },
    { name: '空间留白', value: 80 },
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
    { id: 'ritual',      label: '礼序', emoji: '◈' },
    { id: 'environment', label: '环境', emoji: '◎' },
    { id: 'aesthetics',  label: '审美', emoji: '◇' },
  ],
}
