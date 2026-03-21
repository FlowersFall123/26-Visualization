// 雷达图：环境适应维度
export const climateRadarData = [
  {
    name: '四合院综合',
    value: [9, 8, 7, 8, 9, 8],
  },
]

export const climateRadarIndicators = [
  { name: '冬季采光', max: 10 },
  { name: '夏季遮阴', max: 10 },
  { name: '自然通风', max: 10 },
  { name: '挡风御寒', max: 10 },
  { name: '过渡空间', max: 10 },
  { name: '院落调节', max: 10 },
]

// 折线图：四季日照体验（满分10，示意值）
export const sunlightData = {
  months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  courtyard:  [6,   6.5,  7.5,  8,    8.5,  9,    8.5,  8,    7.5,  7,    6.5,  6  ],
  mainRoom:   [5,   5.5,  6.5,  7,    7,    6,    5.5,  6,    6.5,  6.5,  5.5,  5  ],
  sideRoom:   [4,   4.5,  5.5,  6,    6.5,  6,    5.5,  5.5,  5.5,  5,    4.5,  4  ],
  southRoom:  [3,   3.5,  4,    5,    6,    6.5,  6,    5.5,  4.5,  4,    3.5,  3  ],
}

// 堆叠柱状图：设计策略对舒适度贡献
export const comfortContribData = {
  seasons: ['春', '夏', '秋', '冬'],
  eaves:      [6, 8, 5, 3],
  courtyard:  [7, 8, 7, 5],
  enclosure:  [5, 6, 6, 9],
  orientation:[8, 7, 8, 9],
  corridor:   [6, 7, 6, 5],
}

// 面积图：四季空间使用重心
export const spaceUsageData = {
  seasons: ['春', '夏', '秋', '冬'],
  courtyard:  [60, 80, 55, 20],
  indoor:     [30, 15, 35, 70],
  corridor:   [10, 5,  10, 10],
}

// 热力图：院落舒适度分布（夏季示意）
export const comfortHeatmapData = [
  [0,0,5],[1,0,4],[2,0,6],[3,0,4],[4,0,5],
  [0,1,5],[1,1,7],[2,1,8],[3,1,7],[4,1,5],
  [0,2,4],[1,2,7],[2,2,9],[3,2,7],[4,2,4],
  [0,3,5],[1,3,7],[2,3,8],[3,3,7],[4,3,5],
  [0,4,3],[1,4,4],[2,4,5],[3,4,4],[4,4,3],
]

export const comfortXLabels = ['西侧', '西中', '中央', '东中', '东侧']
export const comfortYLabels = ['北房区', '内院北', '庭院', '内院南', '南房区']
