<template>
  <div class="db-panel">
    <div class="db-panel__header">
      <span class="db-panel__icon">◎</span>
      <h3 class="db-panel__title">六维成就雷达</h3>
      <span class="db-panel__subtitle">ACHIEVEMENT RADAR</span>
    </div>
    <div class="db-panel__body">
      <v-chart :option="option" autoresize style="width:100%;height:100%;" />
    </div>
    <div class="db-panel__footer">
      <span v-for="dim in dims" :key="dim.name" class="db-panel__dim-tag">
        {{ dim.name }} <em>{{ dim.score }}</em>
      </span>
    </div>
  </div>
</template>

<script setup>
import { shallowRef } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { RadarChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'

use([CanvasRenderer, RadarChart, TitleComponent, TooltipComponent, LegendComponent])

const dims = [
  { name: '空间组织', score: 9 },
  { name: '礼序表达', score: 10 },
  { name: '居住舒适', score: 8 },
  { name: '私密性', score: 9 },
  { name: '审美营造', score: 9 },
  { name: '文化象征', score: 10 },
]

const option = shallowRef(({
  backgroundColor: 'transparent',
  tooltip: {
    backgroundColor: 'rgba(13,17,23,0.92)',
    borderColor: '#B08D57',
    borderWidth: 1,
    textStyle: { color: '#E8D5A3', fontFamily: '"Noto Serif SC", serif', fontSize: 12 },
    extraCssText: 'border-radius:2px;box-shadow:0 4px 20px rgba(0,0,0,0.4);',
    trigger: 'item',
  },
  radar: {
    indicator: dims.map(d => ({ name: d.name, max: 10 })),
    shape: 'polygon',
    radius: '65%',
    center: ['50%', '52%'],
    splitNumber: 5,
    axisName: {
      color: 'rgba(176,141,87,0.85)',
      fontFamily: '"Noto Serif SC", serif',
      fontSize: 11,
    },
    splitLine: { lineStyle: { color: 'rgba(176,141,87,0.15)', width: 1 } },
    splitArea: {
      areaStyle: {
        color: [
          'rgba(176,141,87,0.04)', 'rgba(166,58,50,0.04)',
          'rgba(176,141,87,0.04)', 'rgba(94,107,101,0.04)',
          'rgba(176,141,87,0.04)',
        ],
      },
    },
    axisLine: { lineStyle: { color: 'rgba(176,141,87,0.2)' } },
  },
  series: [{
    type: 'radar',
    data: [{
      name: '四合院成就',
      value: dims.map(d => d.score),
      itemStyle: { color: '#B08D57' },
      areaStyle: {
        color: {
          type: 'radial', x: 0.5, y: 0.5, r: 0.8,
          colorStops: [
            { offset: 0, color: 'rgba(166,58,50,0.55)' },
            { offset: 1, color: 'rgba(176,141,87,0.12)' },
          ],
        },
      },
      lineStyle: { color: '#B08D57', width: 2 },
      symbol: 'circle',
      symbolSize: 6,
      label: {
        show: true,
        color: '#E8D5A3',
        fontFamily: '"Courier New", monospace',
        fontSize: 11,
        fontWeight: 'bold',
        formatter: (p) => p.value,
      },
    }],
  }],
}))
</script>

<style scoped>
.db-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(160deg, rgba(13,17,23,0.9) 0%, rgba(20,26,32,0.85) 100%);
  border: 1px solid rgba(176,141,87,0.2);
  border-top: 2px solid rgba(166,58,50,0.6);
  padding: 10px 12px 8px;
  gap: 6px;
  position: relative;
  overflow: hidden;
}
.db-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 30%, rgba(176,141,87,0.06) 0%, transparent 70%);
  pointer-events: none;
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
  color: #A63A32;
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
.db-panel__footer {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  flex-shrink: 0;
  padding-top: 4px;
  border-top: 1px solid rgba(176,141,87,0.1);
}
.db-panel__dim-tag {
  font-size: 10px;
  color: rgba(176,141,87,0.6);
  font-family: 'Noto Serif SC', serif;
  letter-spacing: 0.06em;
}
.db-panel__dim-tag em {
  font-style: normal;
  color: #A63A32;
  font-family: 'Courier New', monospace;
  margin-left: 2px;
}
</style>
