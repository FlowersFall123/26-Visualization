<template>
  <div class="db-panel">
    <div class="db-panel__header">
      <span class="db-panel__icon">▽</span>
      <h3 class="db-panel__title">空间层级漏斗</h3>
      <span class="db-panel__subtitle">SPATIAL HIERARCHY</span>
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
import { FunnelChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'

use([CanvasRenderer, FunnelChart, TooltipComponent, LegendComponent])

const levels = [
  { name: '四合院整体', value: 100, color: '#A63A32' },
  { name: '外院 / 内院', value: 85,  color: '#B08D57' },
  { name: '主要建筑单元', value: 70, color: '#8B6B4A' },
  { name: '功能分区',   value: 55,  color: '#5E6B65' },
  { name: '具体活动空间', value: 40, color: '#4A5E58' },
]

const option = shallowRef(({
  backgroundColor: 'transparent',
  tooltip: {
    backgroundColor: 'rgba(13,17,23,0.92)',
    borderColor: '#B08D57',
    borderWidth: 1,
    textStyle: { color: '#E8D5A3', fontFamily: '"Noto Serif SC", serif', fontSize: 12 },
    trigger: 'item',
    formatter: '{b}: {c}%',
  },
  series: [{
    type: 'funnel',
    left: '8%',
    width: '84%',
    top: 8,
    bottom: 8,
    min: 30,
    max: 100,
    minSize: '30%',
    maxSize: '100%',
    sort: 'descending',
    gap: 3,
    data: levels.map(l => ({ name: l.name, value: l.value })),
    itemStyle: {
      color: (params) => levels[params.dataIndex]?.color || '#B08D57',
      borderColor: 'rgba(13,17,23,0.6)',
      borderWidth: 1,
      opacity: 0.88,
    },
    label: {
      show: true,
      position: 'inside',
      color: '#F5F0E6',
      fontFamily: '"Noto Serif SC", serif',
      fontSize: 11,
      formatter: '{b}',
    },
    labelLine: { show: false },
    emphasis: {
      itemStyle: { opacity: 1 },
      label: { fontSize: 12, fontWeight: 'bold' },
    },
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
  border-top: 2px solid rgba(139,107,74,0.6);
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
  color: #8B6B4A;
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
