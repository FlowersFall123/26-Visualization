// 旭日图：四合院构成层级（4层结构）
export const sunburstData = {
  name: '四合院',
  value: 100,
  children: [
    {
      name: '居住主体',
      value: 35,
      children: [
        { name: '正房', value: 12, desc: '长辈起居·礼序之首' },
        { name: '东厢房', value: 10, desc: '长子居所·家族延续' },
        { name: '西厢房', value: 10, desc: '次子女儿·家庭组织' },
        { name: '倒座房', value: 3, desc: '客房书房·功能多元' },
      ],
    },
    {
      name: '入口边界',
      value: 15,
      children: [
        { name: '大门', value: 5, desc: '身份象征·礼仪门面' },
        { name: '影壁', value: 5, desc: '视线遮挡·吉祥寓意' },
        { name: '垂花门', value: 5, desc: '内外分界·礼制分层' },
      ],
    },
    {
      name: '院落核心',
      value: 30,
      children: [
        { name: '中心庭院', value: 20, desc: '采光通风·生活中心' },
        { name: '游廊连通', value: 10, desc: '空间过渡·动线组织' },
      ],
    },
    {
      name: '秩序结构',
      value: 20,
      children: [
        { name: '中轴对称', value: 8, desc: '空间秩序·礼制表达' },
        { name: '主次分区', value: 7, desc: '尊卑有序·等级递进' },
        { name: '内外有别', value: 5, desc: '私密保护·家族隐私' },
      ],
    },
  ],
}
