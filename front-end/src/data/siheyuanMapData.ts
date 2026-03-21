// 四合院形成与传播脉络地图数据

export const mapStages = [
  {
    id: 'origin',
    label: '院落传统背景',
    description: '北方院落传统的深厚土壤',
    regions: [
      { name: '关中', opacity: 0.3, highlight: false },
      { name: '山西', opacity: 0.3, highlight: false },
      { name: '华北北部', opacity: 0.3, highlight: false },
    ],
  },
  {
    id: 'formation',
    label: '华北空间形成',
    description: '华北地区空间组织、中轴观念逐渐清晰',
    regions: [
      { name: '关中', opacity: 0.2, highlight: false },
      { name: '山西', opacity: 0.4, highlight: true },
      { name: '河北', opacity: 0.4, highlight: true },
      { name: '华北北部', opacity: 0.5, highlight: true },
    ],
  },
  {
    id: 'maturity',
    label: '北京成熟中心',
    description: '北京作为四合院成熟中心与文化高峰',
    regions: [
      { name: '北京', opacity: 1, highlight: true, isCore: true },
      { name: '山西', opacity: 0.3, highlight: false },
      { name: '河北', opacity: 0.3, highlight: false },
      { name: '华北北部', opacity: 0.3, highlight: false },
    ],
  },
  {
    id: 'spread',
    label: '周边扩展传播',
    description: '四合院建筑理念向周边地区的传播与演变',
    regions: [
      { name: '北京', opacity: 1, highlight: true, isCore: true },
      { name: '天津', opacity: 0.6, highlight: true },
      { name: '河北', opacity: 0.5, highlight: true },
      { name: '山西', opacity: 0.4, highlight: true },
      { name: '山东北部', opacity: 0.3, highlight: false },
      { name: '陕西关中', opacity: 0.2, highlight: false },
    ],
  },
]

// 地图节点数据（经纬度）
export const mapNodes = [
  {
    name: '北京',
    coord: [116.4074, 39.9042],
    value: 100,
    stage: ['maturity', 'spread'],
    isCore: true,
    description: '四合院成熟中心与文化高峰',
  },
  {
    name: '天津',
    coord: [117.2010, 39.0842],
    value: 72,
    stage: ['spread'],
    description: '四合院传播与演变',
  },
  {
    name: '河北',
    coord: [114.5149, 38.0428],
    value: 65,
    stage: ['formation', 'spread'],
    description: '华北空间形成与传播',
  },
  {
    name: '山西',
    coord: [112.5489, 37.8706],
    value: 70,
    stage: ['formation', 'spread'],
    description: '院落传统与空间形成',
  },
  {
    name: '山东北部',
    coord: [117.1205, 36.6519],
    value: 45,
    stage: ['spread'],
    description: '传播影响范围',
  },
  {
    name: '陕西关中',
    coord: [108.9398, 34.3416],
    value: 55,
    stage: ['origin', 'formation'],
    description: '院落传统的深厚根源',
  },
]

// 地图路径数据（传播线）
export const mapPaths = [
  {
    from: '陕西关中',
    to: '山西',
    stage: ['formation'],
    intensity: 0.6,
  },
  {
    from: '山西',
    to: '河北',
    stage: ['formation'],
    intensity: 0.7,
  },
  {
    from: '河北',
    to: '北京',
    stage: ['maturity'],
    intensity: 0.9,
  },
  {
    from: '北京',
    to: '天津',
    stage: ['spread'],
    intensity: 0.7,
  },
  {
    from: '北京',
    to: '山东北部',
    stage: ['spread'],
    intensity: 0.5,
  },
]

// 地图说明文本
export const mapNarrative = {
  origin: {
    title: '院落传统背景',
    text: '四合院的形成并非凭空而来，而是植根于北方悠久的院落建筑传统。关中、山西等地的传统院落建筑，为四合院的发展奠定了深厚的文化与技术基础。',
  },
  formation: {
    title: '华北空间形成',
    text: '在华北地区，特别是山西、河北等地，院落建筑逐渐演化出更加明确的空间组织、中轴对称与礼序秩序。这一时期，四合院的基本形态逐渐清晰。',
  },
  maturity: {
    title: '北京成熟中心',
    text: '北京作为多个朝代的政治中心，汇聚了全国的建筑智慧。在这里，四合院达到了建筑形态、空间秩序、文化内涵的完美统一，成为中国传统民居的典范。',
  },
  spread: {
    title: '周边扩展传播',
    text: '北京四合院的成熟形态向周边地区传播，天津、河北、山西等地都出现了四合院建筑的身影。虽然各地有所演变，但北京四合院的核心理念得以延续与传承。',
  },
}
