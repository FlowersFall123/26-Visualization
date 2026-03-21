// 大屏核心指标数据
export const dashboardMetrics = {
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
        areaStyle: { color: 'rgba(166, 58, 50, 0.3)' },
        lineStyle: { color: '#A63A32', width: 2 },
      },
    ],
  },

  // 核心指标卡片
  kpiCards: [
    { label: '空间组织', value: '9/10', desc: '中轴对称·主次分明', color: '#A63A32' },
    { label: '礼序表达', value: '10/10', desc: '尊卑有序·等级递进', color: '#B08D57' },
    { label: '环境适应', value: '8/10', desc: '采光通风·四时宜居', color: '#8B6B4A' },
    { label: '审美营造', value: '9/10', desc: '留白克制·东方意蕴', color: '#5E6B65' },
  ],

  // 环境智慧数据
  climateData: {
    xData: ['春', '夏', '秋', '冬'],
    series: [
      { name: '采光指数', data: [7, 9, 8, 6], color: '#B08D57' },
      { name: '通风指数', data: [6, 9, 8, 5], color: '#5E6B65' },
      { name: '温度舒适度', data: [8, 6, 9, 7], color: '#A63A32' },
    ],
  },

  // 总结卡片
  summaryCards: [
    {
      title: '空间组织成就',
      content: '以庭院为核心，四面建筑围合，形成完整的空间秩序体系。中轴对称、主次分明的布局，体现了中国古代建筑的最高智慧。',
      icon: '🏛️',
    },
    {
      title: '礼序文化表达',
      content: '正房、厢房、倒座的等级递进，体现了儒家伦理的空间化表达。每一个建筑单元都承载着家族秩序和社会地位的象征。',
      icon: '📜',
    },
    {
      title: '环境适应智慧',
      content: '通过朝向、开口、围合等设计，实现了四时宜居的环境调适。充分利用自然光、风、热，展现了古代建筑的生态智慧。',
      icon: '🌿',
    },
    {
      title: '东方审美营造',
      content: '对称而不单调，秩序而不刻板，留白而不空洞。四合院以建筑的语言，诠释了中国传统美学中"中和"的最高境界。',
      icon: '✨',
    },
  ],
}
