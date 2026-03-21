<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import { PolarComponent, TooltipComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, BarChart, PolarComponent, TooltipComponent])

const props = defineProps({
  title:  { type: String, default: '' },
  data:   { type: Array,  required: true },
  height: { type: Number, default: 340 },
})

const option = computed(() => ({
  backgroundColor: 'transparent',
  title: props.title ? {
    text: props.title,
    textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
    top: 8, left: 'center',
  } : undefined,
  tooltip: { ...BASE_TOOLTIP, trigger: 'item', formatter: '{b}：{c}' },
  angleAxis: {
    type: 'category',
    data: props.data.map(d => d.name),
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    axisLine: { lineStyle: { color: '#D9D2C5' } },
  },
  radiusAxis: {
    axisLabel: { color: '#6E6255', fontFamily: 'serif', fontSize: 9 },
    splitLine: { lineStyle: { color: '#EAE4D8' } },
  },
  polar: { radius: '70%', center: ['50%', '55%'] },
  series: [{
    type: 'bar',
    data: props.data.map((d, i) => ({ value: d.value, itemStyle: { color: COLOR_PALETTE[i % COLOR_PALETTE.length] } })),
    coordinateSystem: 'polar',
    roundCap: true,
  }],
}))
</script>
