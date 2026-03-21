<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, TitleComponent } from 'echarts/components'
import { BASE_TOOLTIP, BASE_GRID, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, BarChart, GridComponent, TooltipComponent, TitleComponent])

const props = defineProps({
  title:      { type: String,  default: '' },
  data:       { type: Array,   required: true },
  color:      { type: String,  default: '#B08D57' },
  horizontal: { type: Boolean, default: true },
  height:     { type: Number,  default: 320 },
})

const option = computed(() => {
  const names  = props.data.map(d => d.name)
  const values = props.data.map(d => d.value)
  const isH    = props.horizontal
  return {
    backgroundColor: 'transparent',
    title: props.title ? {
      text: props.title,
      textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
      top: 8, left: 12,
    } : undefined,
    tooltip: { ...BASE_TOOLTIP, trigger: 'axis' },
    grid: { ...BASE_GRID, top: props.title ? 48 : 12 },
    xAxis: isH
      ? { type: 'value',    axisLine: { show: false }, splitLine: { lineStyle: { color: '#EAE4D8' } }, axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 11 } }
      : { type: 'category', data: names, axisLine: { lineStyle: { color: '#D9D2C5' } }, axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 11 } },
    yAxis: isH
      ? { type: 'category', data: names, axisLine: { show: false }, axisTick: { show: false }, axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 11 } }
      : { type: 'value', axisLine: { show: false }, splitLine: { lineStyle: { color: '#EAE4D8' } }, axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 11 } },
    series: [{
      type: 'bar',
      data: values,
      itemStyle: { color: props.color, borderRadius: isH ? [0, 2, 2, 0] : [2, 2, 0, 0] },
      barMaxWidth: 28,
      label: { show: true, position: isH ? 'right' : 'top', color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    }],
  }
})
</script>
