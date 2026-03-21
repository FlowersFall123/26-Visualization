// 全局图表主题色
export const THEME_COLORS = {
  vermilion: '#A63A32',
  gold:      '#B08D57',
  wood:      '#8B6B4A',
  sage:      '#5E6B65',
  ink:       '#1F2326',
  inkLight:  '#6E6255',
  paper:     '#F5F0E6',
  paperAlt:  '#EAE4D8',
  border:    '#D9D2C5',
}

// 多系列配色序列
export const COLOR_PALETTE = [
  '#A63A32', '#B08D57', '#8B6B4A', '#5E6B65',
  '#7A4F3A', '#9B8B6E', '#4A5E58', '#C4956A',
  '#6B4423', '#8FA89E',
]

// 首页雷达图：六维成就
export const homeRadarData = [
  { name: '四合院综合', value: [9, 8, 9, 8, 9, 8] },
]

export const homeRadarIndicators = [
  { name: '空间组织', max: 10 },
  { name: '礼序表达', max: 10 },
  { name: '居住舒适', max: 10 },
  { name: '私密性', max: 10 },
  { name: '审美性', max: 10 },
  { name: '文化象征', max: 10 },
]

// 总结页雷达数据
export const summaryRadarData = [
  { name: '空间组织', value: [9, 8, 9, 8, 9, 8] },
]

export const summaryRadarIndicators = [
  { name: '空间组织', max: 10 },
  { name: '礼序表达', max: 10 },
  { name: '环境适应', max: 10 },
  { name: '审美营造', max: 10 },
  { name: '家庭生活', max: 10 },
  { name: '文化象征', max: 10 },
]

// 通用 ECharts 文字样式
export const BASE_TEXT_STYLE = {
  color: '#6E6255',
  fontFamily: '"Noto Serif SC", serif',
  fontSize: 12,
}

export const TITLE_TEXT_STYLE = {
  color: '#1F2326',
  fontFamily: '"ZCOOL XiaoWei", "Noto Serif SC", serif',
  fontSize: 15,
  fontWeight: 'normal' as const,
}

// 通用 tooltip 样式
export const BASE_TOOLTIP = {
  backgroundColor: 'rgba(47, 52, 55, 0.92)',
  borderColor: '#B08D57',
  borderWidth: 1,
  textStyle: { color: '#F5F0E6', fontFamily: '"Noto Serif SC", serif', fontSize: 12 },
  extraCssText: 'border-radius: 2px; box-shadow: 0 4px 16px rgba(0,0,0,0.2);',
}

// 通用网格
export const BASE_GRID = {
  top: 48, right: 24, bottom: 40, left: 60,
  containLabel: true,
}
