<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { HeatmapChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, VisualMapComponent } from 'echarts/components'
import { BASE_TOOLTIP } from '@/data/chartConfigs'

use([CanvasRenderer, HeatmapChart, GridComponent, TooltipComponent, VisualMapComponent])

const props = defineProps({
  title:    { type: String, default: '' },
  data:     { type: Array,  required: true },
  xLabels:  { type: Array,  required: true },
  yLabels:  { type: Array,  required: true },
  minColor: { type: String, default: '#EAE4D8' },
  maxColor: { type: String, default: '#A63A32' },
  height:   { type: Number, default: 280 },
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
    formatter: (p) => `${props.yLabels[p.data[1]]} / ${props.xLabels[p.data[0]]}：${p.data[2]}`,
  },
  grid: { top: props.title ? 52 : 16, right: 80, bottom: 40, left: 60 },
  xAxis: {
    type: 'category', data: props.xLabels,
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    axisLine: { lineStyle: { color: '#D9D2C5' } },
    splitArea: { show: true, areaStyle: { color: ['#F5F0E6', '#EAE4D8'] } },
  },
  yAxis: {
    type: 'category', data: props.yLabels,
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    axisLine: { lineStyle: { color: '#D9D2C5' } },
    splitArea: { show: true, areaStyle: { color: ['#F5F0E6', '#EAE4D8'] } },
  },
  visualMap: {
    min: 0, max: 10, calculable: true, orient: 'vertical', right: 8, top: 'center',
    inRange: { color: [props.minColor, props.maxColor] },
    textStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
  },
  series: [{
    type: 'heatmap', data: props.data,
    label: { show: true, color: '#6E6255', fontSize: 9 },
    emphasis: { itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.2)' } },
  }],
}))
</script>
