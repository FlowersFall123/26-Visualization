<template>
  <div class="db-panel">
    <div class="db-panel__header">
      <span class="db-panel__icon">◇</span>
      <h3 class="db-panel__title">四季空间活跃度变化</h3>
      <span class="db-panel__subtitle">SEASONAL ACTIVITY</span>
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
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent, LegendComponent])

const seasons = ['春', '夏', '秋', '冬']
const seriesDef = [
  { name: '庭院使用', data: [7, 9, 8, 5], color: '#B08D57' },
  { name: '正房活动', data: [6, 4, 7, 9], color: '#A63A32' },
  { name: '厢房使用', data: [8, 7, 8, 7], color: '#8B6B4A' },
  { name: '外出频率', data: [5, 3, 6, 4], color: '#5E6B65' },
]

const option = shallowRef(({
  backgroundColor: 'transparent',
  tooltip: {
    backgroundColor: 'rgba(13,17,23,0.92)',
    borderColor: '#B08D57',
    borderWidth: 1,
    textStyle: { color: '#E8D5A3', fontFamily: '"Noto Serif SC", serif', fontSize: 12 },
    trigger: 'axis',
    axisPointer: {
      type: 'line',
      lineStyle: { color: 'rgba(176,141,87,0.3)', type: 'dashed' },
    },
  },
  legend: {
    data: seriesDef.map(s => s.name),
    top: 0,
    right: 4,
    textStyle: { color: 'rgba(176,141,87,0.7)', fontFamily: '"Noto Serif SC", serif', fontSize: 10 },
    itemWidth: 12, itemHeight: 4,
    icon: 'roundRect',
  },
  grid: { top: 28, right: 12, bottom: 20, left: 32, containLabel: true },
  xAxis: {
    type: 'category',
    data: seasons,
    axisLine: { lineStyle: { color: 'rgba(176,141,87,0.2)' } },
    axisTick: { show: false },
    axisLabel: {
      color: 'rgba(176,141,87,0.8)',
      fontFamily: '"Noto Serif SC", serif',
      fontSize: 14,
      fontWeight: 'bold',
    },
    boundaryGap: false,
  },
  yAxis: {
    type: 'value',
    min: 0, max: 10,
    splitLine: { lineStyle: { color: 'rgba(176,141,87,0.08)' } },
    axisLabel: { color: 'rgba(176,141,87,0.4)', fontFamily: '"Courier New", monospace', fontSize: 10 },
    axisLine: { show: false },
    axisTick: { show: false },
  },
  series: seriesDef.map(s => ({
    name: s.name,
    type: 'line',
    data: s.data,
    smooth: true,
    symbol: 'circle',
    symbolSize: 6,
    itemStyle: { color: s.color, borderWidth: 1, borderColor: '#0D1117' },
    lineStyle: { color: s.color, width: 2 },
    areaStyle: {
      color: {
        type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [
          { offset: 0, color: s.color + '33' },
          { offset: 1, color: s.color + '00' },
        ],
      },
    },
  })),
}))
</script>

<style scoped>
.db-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(160deg, rgba(13,17,23,0.9) 0%, rgba(20,26,32,0.85) 100%);
  border: 1px solid rgba(176,141,87,0.2);
  border-top: 2px solid rgba(94,107,101,0.6);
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
  color: #5E6B65;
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
