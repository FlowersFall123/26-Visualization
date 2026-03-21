<!-- Parallel Chart -->
<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { ParallelChart } from 'echarts/charts'
import { ParallelComponent, TooltipComponent } from 'echarts/components'

use([CanvasRenderer, ParallelChart, ParallelComponent, TooltipComponent])

const props = defineProps({
  data: { type: Object, required: true },
  height: { type: Number, default: 300 },
})

const option = computed(() => ({
  backgroundColor: 'transparent',
  tooltip: { trigger: 'item', backgroundColor: 'rgba(20, 24, 27, 0.9)', borderColor: '#2A2F33', textStyle: { color: '#F3EBDD' } },
  parallel: {
    left: 60,
    right: 20,
    bottom: 40,
    top: 20,
    parallelAxisDefault: {
      type: 'value',
      nameTextStyle: { color: '#B9AE9C', fontSize: 10 },
      axisLine: { lineStyle: { color: '#2A2F33' } },
      splitLine: { lineStyle: { color: '#2A2F33' } },
      axisLabel: { color: '#B9AE9C', fontSize: 9 },
    },
  },
  parallelAxis: props.data.dimensions.map((dim: string) => ({ name: dim, min: 0, max: 10 })),
  series: [{
    type: 'parallel',
    data: props.data.series.map((s: any) => s.data),
    lineStyle: { width: 1.5, opacity: 0.6 },
    itemStyle: { opacity: 0.8 },
  }],
}))
</script>
