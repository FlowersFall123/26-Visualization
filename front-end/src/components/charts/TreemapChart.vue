<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { TreemapChart } from 'echarts/charts'
import { TooltipComponent, TitleComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, TreemapChart, TooltipComponent, TitleComponent])

const props = defineProps({
  title:  { type: String, default: '' },
  data:   { type: Array,  required: true },
  height: { type: Number, default: 320 },
})

const option = computed(() => ({
  backgroundColor: 'transparent',
  title: props.title ? {
    text: props.title,
    textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
    top: 8, left: 12,
  } : undefined,
  tooltip: { ...BASE_TOOLTIP, formatter: (p) => `${p.name}：${p.value}` },
  series: [{
    type: 'treemap',
    top: props.title ? 48 : 12, bottom: 12, left: 12, right: 12,
    data: props.data,
    roam: false, nodeClick: false,
    breadcrumb: { show: false },
    label: { show: true, color: '#F5F0E6', fontFamily: 'serif', fontSize: 12 },
    upperLabel: { show: true, height: 22, color: '#F5F0E6', fontFamily: 'serif', fontSize: 11, backgroundColor: 'rgba(0,0,0,0.3)' },
    levels: [
      { itemStyle: { borderColor: '#F5F0E6', borderWidth: 2, gapWidth: 2 } },
      { colorSaturation: [0.4, 0.7], itemStyle: { borderWidth: 1, gapWidth: 1 } },
    ],
    color: COLOR_PALETTE,
  }],
}))
</script>
