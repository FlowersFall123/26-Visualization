export interface ArchPart {
  id: string
  name: string
  chineseName: string
  position: string
  function: string
  importance: number
  area: number
  privacy: number
  tags: string[]
  hotspot?: { x: number; y: number }
}

export const architectureParts: ArchPart[] = [
  {
    id: 'zhengfang',
    name: '正房',
    chineseName: '正房（北房）',
    position: '院落北侧，坐北朝南',
    function: '家族长辈居所，礼仪核心空间，地位最为尊贵',
    importance: 10,
    area: 28,
    privacy: 9,
    tags: ['尊位', '礼序', '长辈', '朝南'],
    hotspot: { x: 50, y: 18 },
  },
  {
    id: 'dongxiang',
    name: '东厢房',
    chineseName: '东厢房',
    position: '院落东侧',
    function: '长子或晚辈居所，地位仅次于正房',
    importance: 7,
    area: 18,
    privacy: 7,
    tags: ['长子', '晚辈', '东侧'],
    hotspot: { x: 80, y: 50 },
  },
  {
    id: 'xixiang',
    name: '西厢房',
    chineseName: '西厢房',
    position: '院落西侧',
    function: '次子或女儿居所，与东厢房对称布局',
    importance: 6,
    area: 18,
    privacy: 7,
    tags: ['次子', '女儿', '西侧'],
    hotspot: { x: 20, y: 50 },
  },
  {
    id: 'daozuo',
    name: '倒座房',
    chineseName: '倒座房（南房）',
    position: '院落南侧，朝北',
    function: '客房、书房或仆役居所，地位较低',
    importance: 4,
    area: 16,
    privacy: 3,
    tags: ['客房', '书房', '朝北', '外向'],
    hotspot: { x: 50, y: 82 },
  },
  {
    id: 'tingyuan',
    name: '庭院',
    chineseName: '中心庭院',
    position: '四栋建筑围合中心',
    function: '家族公共活动核心，采光通风，庭院生活场所',
    importance: 9,
    area: 30,
    privacy: 5,
    tags: ['公共', '围合', '采光', '通风', '庭院生活'],
    hotspot: { x: 50, y: 50 },
  },
  {
    id: 'damen',
    name: '大门',
    chineseName: '院门（广亮大门）',
    position: '院落东南角',
    function: '唯一对外出入口，体现家族地位与礼仪',
    importance: 8,
    area: 3,
    privacy: 1,
    tags: ['门面', '礼仪', '等级', '出入'],
    hotspot: { x: 72, y: 88 },
  },
  {
    id: 'yingbi',
    name: '影壁',
    chineseName: '影壁（照壁）',
    position: '大门内侧正对',
    function: '遮挡视线，寓意吉祥，引导动线',
    importance: 6,
    area: 2,
    privacy: 4,
    tags: ['遮蔽', '吉祥', '装饰', '动线'],
    hotspot: { x: 62, y: 78 },
  },
  {
    id: 'chuihua',
    name: '垂花门',
    chineseName: '垂花门（内院门）',
    position: '外院与内院之间',
    function: '内外有别的空间分界，礼仪性极强，"大门不出，二门不迈"',
    importance: 9,
    area: 2,
    privacy: 8,
    tags: ['内外', '分界', '礼制', '女性'],
    hotspot: { x: 50, y: 62 },
  },
]

export const sunburstData = {
  name: '四合院',
  children: [
    {
      name: '居住建筑',
      value: 0,
      children: [
        { name: '正房', value: 28 },
        { name: '东厢房', value: 18 },
        { name: '西厢房', value: 18 },
        { name: '倒座房', value: 16 },
      ],
    },
    {
      name: '院落空间',
      value: 0,
      children: [
        { name: '中心庭院', value: 30 },
        { name: '外院', value: 8 },
      ],
    },
    {
      name: '门户构件',
      value: 0,
      children: [
        { name: '广亮大门', value: 3 },
        { name: '垂花门', value: 2 },
        { name: '影壁', value: 2 },
        { name: '抄手游廊', value: 4 },
      ],
    },
  ],
}
