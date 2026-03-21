<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { RadarChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, RadarChart, TitleComponent, TooltipComponent, LegendComponent])

const props = defineProps({
  title:      { type: String,  default: '' },
  subtitle:   { type: String,  default: '' },
  indicators: { type: Array,   default: () => [] },
  series:     { type: Array,   default: () => [] },
  data:       { type: Object,  default: () => ({}) },
  height:     { type: Number,  default: 320 },
})

const option = computed(() => {
  // 支持两种数据格式：indicators/series 或 data 对象
  const indicators = props.indicators.length > 0 ? props.indicators : props.data.indicators || []
  const seriesData = props.series.length > 0 ? props.series : props.data.data || []

  return {
    backgroundColor: 'transparent',
    title: props.title ? {
      text: props.title,
      subtext: props.subtitle,
      textStyle: { color: '#F3EBDD', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
      subtextStyle: { color: '#B9AE9C', fontSize: 11 },
      top: 8, left: 'center',
    } : undefined,
    tooltip: { ...BASE_TOOLTIP, trigger: 'item' },
    legend: {
      data: seriesData.map(s => s.name),
      bottom: 4,
      textStyle: { color: '#B9AE9C', fontFamily: 'serif', fontSize: 11 },
      icon: 'circle', itemWidth: 8, itemHeight: 8,
    },
    radar: {
      indicator: indicators,
      shape: 'polygon',
      radius: '60%',
      center: ['50%', '52%'],
      splitNumber: 4,
      axisName: { color: '#B9AE9C', fontFamily: 'serif', fontSize: 11 },
      splitLine: { lineStyle: { color: '#3A4248' } },
      splitArea: { areaStyle: { color: ['rgba(176, 141, 87, 0.1)', 'rgba(166, 58, 50, 0.1)'] } },
      axisLine: { lineStyle: { color: '#3A4248' } },
    },
    series: [{
      type: 'radar',
      data: seriesData.map((s, i) => ({
        name: s.name,
        value: s.value,
        itemStyle: { color: COLOR_PALETTE[i % COLOR_PALETTE.length] },
        areaStyle: { color: COLOR_PALETTE[i % COLOR_PALETTE.length] + '33' },
        lineStyle: { color: COLOR_PALETTE[i % COLOR_PALETTE.length], width: 2 },
        symbol: 'circle', symbolSize: 5,
      })),
    }],
  }
})
</script>

