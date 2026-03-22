<template>
  <div class="db-panel">
    <div class="db-panel__header">
      <span class="db-panel__icon">◆</span>
      <h3 class="db-panel__title">建筑单元礼序权重</h3>
      <span class="db-panel__subtitle">UNIT IMPORTANCE</span>
    </div>
    <div class="db-panel__body">
      <v-chart :option="option" autoresize style="width:100%;height:100%;" />
    </div>
  </div>
</template>

<script setup>
import { shallowRef } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'

use([CanvasRenderer, BarChart, GridComponent, TooltipComponent, LegendComponent])

const units = [
  { name: '中心庭院', importance: 10, privacy: 5, color: '#B08D57' },
  { name: '正房',     importance: 9,  privacy: 9, color: '#A63A32' },
  { name: '垂花门',   importance: 9,  privacy: 8, color: '#8B6B4A' },
  { name: '大门',     importance: 8,  privacy: 1, color: '#5E6B65' },
  { name: '东厢房',   importance: 7,  privacy: 7, color: '#7A4F3A' },
  { name: '西厢房',   importance: 6,  privacy: 7, color: '#9B8B6E' },
  { name: '影壁',     importance: 6,  privacy: 4, color: '#4A5E58' },
  { name: '倒座房',   importance: 4,  privacy: 3, color: '#6B4423' },
]

const option = shallowRef(({
  backgroundColor: 'transparent',
  tooltip: {
    backgroundColor: 'rgba(13,17,23,0.92)',
    borderColor: '#B08D57',
    borderWidth: 1,
    textStyle: { color: '#E8D5A3', fontFamily: '"Noto Serif SC", serif', fontSize: 12 },
    trigger: 'axis',
    axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(176,141,87,0.05)' } },
    formatter: (params) => {
      const name = params[0].name
      return `<span style="font-family:'Noto Serif SC',serif">${name}</span><br/>`
        + params.map(p => `<span style="color:${p.color}">●</span> ${p.seriesName}: <b>${p.value}</b>`).join('<br/>')
    },
  },
  legend: {
    data: ['礼序地位', '私密程度'],
    top: 0,
    right: 8,
    textStyle: { color: 'rgba(176,141,87,0.7)', fontFamily: '"Noto Serif SC", serif', fontSize: 10 },
    itemWidth: 10, itemHeight: 6,
  },
  grid: { top: 28, right: 16, bottom: 4, left: 56, containLabel: true },
  xAxis: {
    type: 'value',
    max: 10,
    splitLine: { lineStyle: { color: 'rgba(176,141,87,0.08)' } },
    axisLabel: { color: 'rgba(176,141,87,0.5)', fontFamily: '"Courier New", monospace', fontSize: 10 },
    axisLine: { show: false },
    axisTick: { show: false },
  },
  yAxis: {
    type: 'category',
    data: units.map(u => u.name),
    axisLine: { lineStyle: { color: 'rgba(176,141,87,0.15)' } },
    axisTick: { show: false },
    axisLabel: { color: 'rgba(176,141,87,0.8)', fontFamily: '"Noto Serif SC", serif', fontSize: 11 },
  },
  series: [
    {
      name: '礼序地位',
      type: 'bar',
      data: units.map(u => u.importance),
      barMaxWidth: 10,
      itemStyle: {
        color: {
          type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
          colorStops: [
            { offset: 0, color: 'rgba(166,58,50,0.3)' },
            { offset: 1, color: '#A63A32' },
          ],
        },
        borderRadius: [0, 2, 2, 0],
      },
      label: { show: true, position: 'right', color: '#A63A32', fontFamily: '"Courier New", monospace', fontSize: 9 },
    },
    {
      name: '私密程度',
      type: 'bar',
      data: units.map(u => u.privacy),
      barMaxWidth: 10,
      itemStyle: {
        color: {
          type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
          colorStops: [
            { offset: 0, color: 'rgba(94,107,101,0.3)' },
            { offset: 1, color: '#5E6B65' },
          ],
        },
        borderRadius: [0, 2, 2, 0],
      },
      label: { show: true, position: 'right', color: '#5E6B65', fontFamily: '"Courier New", monospace', fontSize: 9 },
    },
  ],
}))
</script>

<style scoped>
.db-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(160deg, rgba(13,17,23,0.9) 0%, rgba(20,26,32,0.85) 100%);
  border: 1px solid rgba(176,141,87,0.2);
  border-top: 2px solid rgba(176,141,87,0.6);
  padding: 10px 12px 8px;
  gap: 6px;
  position: relative;
  overflow: hidden;
}
.db-panel__header {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(176,141,87,0.12);
  padding-bottom: 6px;
}
.db-panel__icon {
  color: #B08D57;
  font-size: 14px;
  line-height: 1;
}
.db-panel__title {
  font-size: 13px;
  font-family: 'ZCOOL XiaoWei', 'Noto Serif SC', serif;
  color: #E8D5A3;
  letter-spacing: 0.12em;
  margin: 0;
}
.db-panel__subtitle {
  font-size: 9px;
  letter-spacing: 0.2em;
  color: rgba(176,141,87,0.4);
  margin-left: auto;
  font-family: 'Courier New', monospace;
}
.db-panel__body {
  flex: 1;
  min-height: 0;
}
</style>
