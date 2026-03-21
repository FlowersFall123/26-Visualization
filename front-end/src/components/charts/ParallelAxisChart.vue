<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { ParallelChart } from 'echarts/charts'
import { ParallelComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, ParallelChart, ParallelComponent, TooltipComponent, LegendComponent])

const props = defineProps({
  title:       { type: String, default: '' },
  roles:       { type: Array,  required: true },
  data:        { type: Array,  required: true },
  dimensions:  { type: Array,  required: true },
  height:      { type: Number, default: 360 },
})

const option = computed(() => {
  // 确保所有数据都在 0-10 范围内
  const validData = props.data.map((row, idx) => ({
    value: row,
    name: props.roles[idx],
    lineStyle: {
      color: COLOR_PALETTE[idx % COLOR_PALETTE.length],
      width: 2.5,
      opacity: 0.85,
    },
  }))

  return {
    backgroundColor: 'transparent',
    title: props.title ? {
      text: props.title,
      textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
      top: 8, left: 12,
    } : undefined,
    tooltip: {
      ...BASE_TOOLTIP,
      trigger: 'item',
      formatter: (p) => {
        if (!p.data || !p.data.value) return ''
        const role = p.data.name
        const values = p.data.value
          .map((v, i) => `${props.dimensions[i].name}：${v}`)
          .join('<br/>')
        return `<strong>${role}</strong><br/>${values}`
      },
    },
    legend: {
      data: props.roles,
      bottom: 8,
      textStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 11 },
      icon: 'circle',
      itemWidth: 8,
      itemHeight: 8,
    },
    parallelAxis: props.dimensions.map((dim, idx) => ({
      dim: idx,
      name: dim.name,
      type: 'value',
      min: dim.min,
      max: dim.max,
      nameTextStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 10, fontWeight: 'bold' },
      axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 9 },
      axisLine: { lineStyle: { color: '#D9D2C5', width: 1 } },
      axisTick: { lineStyle: { color: '#D9D2C5' } },
      splitLine: { lineStyle: { color: '#EAE4D8', type: 'dashed' } },
    })),
    parallel: {
      top: props.title ? 52 : 24,
      bottom: 50,
      left: 80,
      right: 40,
      axisExpandable: false,
    },
    series: [{
      type: 'parallel',
      data: validData.map(d => d.value),
      lineStyle: {
        width: 2.5,
        opacity: 0.8,
      },
      itemStyle: {
        opacity: 0.8,
      },
      emphasis: {
        lineStyle: {
          width: 3.5,
          opacity: 1,
        },
      },
      smooth: true,
    }],
    // 为每条线单独设置颜色
    color: COLOR_PALETTE,
  }
})
</script>
