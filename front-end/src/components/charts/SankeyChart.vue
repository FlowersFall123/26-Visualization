<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { SankeyChart } from 'echarts/charts'
import { TooltipComponent, TitleComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, SankeyChart, TooltipComponent, TitleComponent])

const props = defineProps({
  title:  { type: String, default: '' },
  nodes:  { type: Array,  required: true },
  links:  { type: Array,  required: true },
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
    ...BASE_TOOLTIP, trigger: 'item',
    formatter: (p) => p.data.source ? `${p.data.source} → ${p.data.target}：${p.data.value}` : p.name,
  },
  series: [{
    type: 'sankey',
    top: props.title ? 48 : 20, bottom: 20, left: 20, right: 120,
    data: props.nodes,
    links: props.links,
    nodeWidth: 14, nodeGap: 10, nodeAlign: 'left',
    emphasis: { focus: 'adjacency' },
    lineStyle: { color: 'gradient', curveness: 0.5, opacity: 0.35 },
    itemStyle: { borderWidth: 0 },
    label: { color: '#1F2326', fontFamily: 'serif', fontSize: 11 },
    color: COLOR_PALETTE,
  }],
}))
</script>
