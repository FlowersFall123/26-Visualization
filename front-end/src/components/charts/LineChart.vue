<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent, LegendComponent])

const props = defineProps({
  title:  { type: String, default: '' },
  xData:  { type: Array,  required: true },
  series: { type: Array,  required: true },
  height: { type: Number, default: 300 },
})

const option = computed(() => ({
  backgroundColor: 'transparent',
  title: props.title ? {
    text: props.title,
    textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
    top: 8, left: 12,
  } : undefined,
  tooltip: { ...BASE_TOOLTIP, trigger: 'axis' },
  legend: {
    data: props.series.map(s => s.name),
    bottom: 4,
    textStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    icon: 'circle', itemWidth: 8, itemHeight: 8,
  },
  grid: { top: props.title ? 52 : 16, right: 16, bottom: 40, left: 16, containLabel: true },
  xAxis: {
    type: 'category', data: props.xData,
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    axisLine: { lineStyle: { color: '#D9D2C5' } },
    axisTick: { show: false },
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    splitLine: { lineStyle: { color: '#EAE4D8' } },
    axisLine: { show: false },
  },
  series: props.series.map((s, i) => ({
    name: s.name, type: 'line', data: s.data,
    smooth: true, symbol: 'circle', symbolSize: 5,
    itemStyle: { color: COLOR_PALETTE[i % COLOR_PALETTE.length] },
    lineStyle: { color: COLOR_PALETTE[i % COLOR_PALETTE.length], width: 2 },
    areaStyle: s.area ? { color: COLOR_PALETTE[i % COLOR_PALETTE.length] + '22' } : undefined,
  })),
}))
</script>
