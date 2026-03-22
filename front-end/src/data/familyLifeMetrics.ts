/**
 * 家族生活数据
 * 参考：《北京四合院》马炳坚（1999）、《礼记》家庭礼制记载
 */

// 玫瑰图：庭院活动类型占比
export const roseData = [
  { value: 22, name: '家庭会客' },
  { value: 18, name: '日常起居' },
  { value: 15, name: '儿童玩耍' },
  { value: 14, name: '祭祀礼仪' },
  { value: 12, name: '休憩观景' },
  { value: 10, name: '通行穿越' },
  { value: 9,  name: '手工劳作' },
]

// 关系图：家庭成员与空间映射
export const familyGraphData = {
  nodes: [
    { id: 'grandfather', name: '祖父', category: 0, symbolSize: 48, x: 300, y: 80  },
    { id: 'grandmother', name: '祖母', category: 0, symbolSize: 44, x: 420, y: 80  },
    { id: 'father',      name: '父亲', category: 1, symbolSize: 40, x: 180, y: 200 },
    { id: 'mother',      name: '母亲', category: 1, symbolSize: 38, x: 300, y: 200 },
    { id: 'son1',        name: '长子', category: 2, symbolSize: 32, x: 120, y: 320 },
    { id: 'son2',        name: '次子', category: 2, symbolSize: 30, x: 240, y: 340 },
    { id: 'daughter',    name: '女儿', category: 2, symbolSize: 28, x: 360, y: 340 },
    { id: 'servant',     name: '仆役', category: 3, symbolSize: 24, x: 480, y: 300 },
    { id: 'zhengfang',   name: '正房', category: 4, symbolSize: 52, x: 360, y: 180 },
    { id: 'dongxiang',   name: '东厢', category: 4, symbolSize: 40, x: 520, y: 260 },
    { id: 'xixiang',     name: '西厢', category: 4, symbolSize: 38, x: 80,  y: 260 },
    { id: 'daozuo',      name: '倒座', category: 4, symbolSize: 34, x: 300, y: 420 },
    { id: 'tingyuan',    name: '庭院', category: 5, symbolSize: 56, x: 300, y: 300 },
  ],
  links: [
    { source: 'grandfather', target: 'zhengfang', value: 10 },
    { source: 'grandmother', target: 'zhengfang', value: 10 },
    { source: 'father',      target: 'xixiang',   value: 7  },
    { source: 'mother',      target: 'xixiang',   value: 7  },
    { source: 'son1',        target: 'dongxiang', value: 5  },
    { source: 'son2',        target: 'xixiang',   value: 4  },
    { source: 'daughter',    target: 'zhengfang', value: 4  },
    { source: 'servant',     target: 'daozuo',    value: 3  },
    { source: 'grandfather', target: 'tingyuan',  value: 6  },
    { source: 'father',      target: 'tingyuan',  value: 6  },
    { source: 'son1',        target: 'tingyuan',  value: 7  },
    { source: 'son2',        target: 'tingyuan',  value: 7  },
    { source: 'daughter',    target: 'tingyuan',  value: 5  },
    { source: 'servant',     target: 'tingyuan',  value: 4  },
  ],
  categories: [
    { name: '祖辈' }, { name: '父辈' }, { name: '子辈' },
    { name: '仆役' }, { name: '居住空间' }, { name: '公共空间' },
  ],
}

// 平行坐标图：不同角色活动特征
export const parallelData = [
  [9, 10, 6, 2, 8], // 祖父
  [8,  9, 7, 2, 7], // 祖母
  [7,  7, 8, 5, 8], // 父亲
  [7,  8, 7, 3, 7], // 母亲
  [5,  5, 9, 7, 9], // 长子
  [5,  5, 8, 7, 9], // 次子
  [8,  8, 6, 1, 7], // 女儿
  [2,  3, 5, 6, 8], // 仆役
]

export const parallelAxisLabels = ['居所私密度', '礼制约束度', '庭院使用率', '对外联系度', '日均活动时长']
export const parallelRoles = ['祖父', '祖母', '父亲', '母亲', '长子', '次子', '女儿', '仆役']

// 桑基图：角色与空间使用
export const familySankeyData = {
  nodes: [
    { name: '祖父母' }, { name: '父母辈' }, { name: '子女辈' }, { name: '仆役' },
    { name: '正房' }, { name: '东厢房' }, { name: '西厢房' }, { name: '倒座房' }, { name: '庭院' },
  ],
  links: [
    { source: '祖父母', target: '正房',   value: 8 },
    { source: '祖父母', target: '庭院',   value: 5 },
    { source: '父母辈', target: '西厢房', value: 6 },
    { source: '父母辈', target: '庭院',   value: 5 },
    { source: '父母辈', target: '正房',   value: 2 },
    { source: '子女辈', target: '东厢房', value: 5 },
    { source: '子女辈', target: '西厢房', value: 3 },
    { source: '子女辈', target: '庭院',   value: 7 },
    { source: '仆役',   target: '倒座房', value: 6 },
    { source: '仆役',   target: '庭院',   value: 3 },
  ],
}

// 一日生活节奏时间轴
export const dailySchedule = [
  { time: '05:00', activity: '晨起洒扫', roles: ['仆役'],         space: '庭院' },
  { time: '06:00', activity: '梳洗起居', roles: ['全家'],         space: '各居室' },
  { time: '07:00', activity: '晨省问安', roles: ['子辈'],         space: '正房' },
  { time: '08:00', activity: '早餐共聚', roles: ['全家'],         space: '正房' },
  { time: '09:00', activity: '读书习字', roles: ['子辈'],         space: '书房/倒座' },
  { time: '10:00', activity: '家务治理', roles: ['父辈', '仆役'], space: '各处' },
  { time: '12:00', activity: '午餐休憩', roles: ['全家'],         space: '正房/厢房' },
  { time: '14:00', activity: '庭院嬉戏', roles: ['子辈'],         space: '庭院' },
  { time: '16:00', activity: '会客待友', roles: ['父辈', '祖辈'], space: '正房/外院' },
  { time: '18:00', activity: '晚餐祭礼', roles: ['全家'],         space: '正房' },
  { time: '20:00', activity: '夜读灯火', roles: ['子辈'],         space: '厢房' },
  { time: '22:00', activity: '就寝安歇', roles: ['全家'],         space: '各居室' },
]
