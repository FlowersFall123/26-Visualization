<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, BarChart, GridComponent, TooltipComponent, LegendComponent])

const props = defineProps({
  title:      { type: String, default: '' },
  categories: { type: Array,  required: true },
  series:     { type: Array,  required: true },
  height:     { type: Number, default: 320 },
})

const option = computed(() => ({
  backgroundColor: 'transparent',
  title: props.title ? {
    text: props.title,
    textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
    top: 8, left: 12,
  } : undefined,
  tooltip: { ...BASE_TOOLTIP, trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: {
    data: props.series.map(s => s.name),
    bottom: 4,
    textStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    icon: 'rect', itemWidth: 10, itemHeight: 8,
  },
  grid: { top: props.title ? 52 : 16, right: 16, bottom: 40, left: 16, containLabel: true },
  xAxis: {
    type: 'category', data: props.categories,
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 11 },
    axisLine: { lineStyle: { color: '#D9D2C5' } },
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    splitLine: { lineStyle: { color: '#EAE4D8' } },
    axisLine: { show: false },
  },
  series: props.series.map((s, i) => ({
    name: s.name, type: 'bar', stack: 'total', data: s.data,
    itemStyle: { color: COLOR_PALETTE[i % COLOR_PALETTE.length] },
    barMaxWidth: 40,
  })),
}))
</script>
