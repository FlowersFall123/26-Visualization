<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { GraphChart } from 'echarts/charts'
import { TooltipComponent, TitleComponent, LegendComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, GraphChart, TooltipComponent, TitleComponent, LegendComponent])

const props = defineProps({
  title:      { type: String, default: '' },
  nodes:      { type: Array,  required: true },
  links:      { type: Array,  required: true },
  categories: { type: Array,  default: () => [] },
  height:     { type: Number, default: 400 },
})

const option = computed(() => ({
  backgroundColor: 'transparent',
  title: props.title ? {
    text: props.title,
    textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
    top: 8, left: 12,
  } : undefined,
  tooltip: { ...BASE_TOOLTIP, trigger: 'item' },
  legend: props.categories.length ? {
    data: props.categories.map(c => c.name),
    bottom: 4,
    textStyle: { color: '#6E6255', fontFamily: 'serif', fontSize: 10 },
    icon: 'circle', itemWidth: 8, itemHeight: 8,
  } : undefined,
  series: [{
    type: 'graph',
    layout: 'force',
    roam: true,
    data: props.nodes.map((n, i) => ({
      ...n,
      itemStyle: { color: COLOR_PALETTE[(n.category !== undefined ? n.category : i) % COLOR_PALETTE.length] },
    })),
    links: props.links,
    categories: props.categories,
    force: { repulsion: 160, gravity: 0.08, edgeLength: [60, 140] },
    label: { show: true, position: 'right', color: '#1F2326', fontFamily: 'serif', fontSize: 10 },
    lineStyle: { color: '#D9D2C5', width: 1.5, curveness: 0.2, opacity: 0.6 },
    emphasis: { focus: 'adjacency', lineStyle: { width: 3 } },
  }],
}))
</script>
