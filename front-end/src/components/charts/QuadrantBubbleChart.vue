<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { ScatterChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, TitleComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, ScatterChart, GridComponent, TooltipComponent, TitleComponent])

const props = defineProps({
  title:  { type: String, default: '' },
  data:   { type: Array,  required: true },
  labels: { type: Array,  required: true },
  height: { type: Number, default: 420 },
})

const option = computed(() => {
  // 准备数据：[x, y, size, name]
  const scatterData = props.data.map(d => [d.x, d.y, d.size, d.name])

  // 四象限标签的 graphic 配置
  const graphics = props.labels.map((label, idx) => ({
    type: 'text',
    left: `${label.x * 10}%`,
    top: `${(10 - label.y) * 10}%`,
    style: {
      text: label.name,
      fontSize: 13,
      fontWeight: 'bold',
      fill: COLOR_PALETTE[idx % COLOR_PALETTE.length],
      opacity: 0.3,
      textAlign: 'center',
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
        if (!p.data) return ''
        const [x, y, size, name] = p.data
        return `<strong>${name}</strong><br/>功能性：${x}<br/>审美性：${y}<br/>综合重要性：${size}`
      },
    },
    grid: {
      top: props.title ? 60 : 40,
      right: 60,
      bottom: 60,
      left: 70,
      containLabel: false,
    },
    xAxis: {
      type: 'value',
      name: '功能性',
      nameLocation: 'middle',
      nameGap: 40,
      nameTextStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 12, fontWeight: 'bold' },
      min: 0,
      max: 10,
      splitNumber: 5,
      axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
      axisLine: { lineStyle: { color: '#D9D2C5', width: 1.5 } },
      splitLine: { lineStyle: { color: '#EAE4D8', type: 'dashed' } },
      // 中心线
      markLine: {
        data: [{ xAxis: 5 }],
        lineStyle: { color: '#B08D57', width: 1.5, type: 'dashed', opacity: 0.6 },
        label: { show: false },
      },
    },
    yAxis: {
      type: 'value',
      name: '审美性',
      nameLocation: 'middle',
      nameGap: 40,
      nameTextStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 12, fontWeight: 'bold' },
      min: 0,
      max: 10,
      splitNumber: 5,
      axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
      axisLine: { lineStyle: { color: '#D9D2C5', width: 1.5 } },
      splitLine: { lineStyle: { color: '#EAE4D8', type: 'dashed' } },
      // 中心线
      markLine: {
        data: [{ yAxis: 5 }],
        lineStyle: { color: '#B08D57', width: 1.5, type: 'dashed', opacity: 0.6 },
        label: { show: false },
      },
    },
    series: [{
      type: 'scatter',
      data: scatterData,
      symbolSize: (d) => Math.sqrt(d[2]) * 1.8,
      itemStyle: {
        color: (p) => COLOR_PALETTE[p.dataIndex % COLOR_PALETTE.length],
        opacity: 0.75,
        borderColor: '#F5F0E6',
        borderWidth: 1.5,
      },
      emphasis: {
        itemStyle: {
          opacity: 1,
          borderWidth: 2.5,
          shadowBlur: 12,
          shadowColor: 'rgba(0,0,0,0.2)',
        },
      },
      label: {
        show: true,
        formatter: (p) => p.data[3],
        position: 'right',
        color: '#1F2326',
        fontFamily: 'serif',
        fontSize: 10,
        offset: [8, 0],
      },
    }],
    // 四象限标签
    graphic: {
      elements: graphics,
    },
  }
})
</script>
