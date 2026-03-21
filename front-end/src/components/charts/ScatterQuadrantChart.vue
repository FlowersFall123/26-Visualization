<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { ScatterChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, ScatterChart, GridComponent, TooltipComponent])

const props = defineProps({
  title:  { type: String, default: '' },
  data:   { type: Array,  required: true },
  xLabel: { type: String, default: '功能性' },
  yLabel: { type: String, default: '审美性' },
  height: { type: Number, default: 360 },
})

const option = computed(() => ({
  backgroundColor: 'transparent',
  title: props.title ? {
    text: props.title,
    textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
    top: 8, left: 12,
  } : undefined,
  tooltip: {
    ...BASE_TOOLTIP,
    formatter: (p) => `${p.data[3]}<br/>${props.xLabel}：${p.data[0]}<br/>${props.yLabel}：${p.data[1]}`,
  },
  grid: { top: props.title ? 52 : 24, right: 24, bottom: 50, left: 50 },
  xAxis: {
    type: 'value', name: props.xLabel, min: 0, max: 10, nameLocation: 'end',
    nameTextStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    splitLine: { lineStyle: { color: '#EAE4D8' } },
    axisLine: { lineStyle: { color: '#D9D2C5' } },
  },
  yAxis: {
    type: 'value', name: props.yLabel, min: 0, max: 10, nameLocation: 'end',
    nameTextStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    splitLine: { lineStyle: { color: '#EAE4D8' } },
    axisLine: { lineStyle: { color: '#D9D2C5' } },
  },
  series: [{
    type: 'scatter',
    data: props.data.map(d => [d.x, d.y, d.size || 30, d.name]),
    symbolSize: (d) => Math.sqrt(d[2]) * 2.8,
    itemStyle: { color: (p) => COLOR_PALETTE[p.dataIndex % COLOR_PALETTE.length], opacity: 0.8 },
    label: { show: true, formatter: (p) => p.data[3], color: '#1F2326', fontFamily: 'serif', fontSize: 10, position: 'top' },
  }],
}))
</script>
