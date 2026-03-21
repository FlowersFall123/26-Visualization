<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { FunnelChart } from 'echarts/charts'
import { TooltipComponent, TitleComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, FunnelChart, TooltipComponent, TitleComponent])

const props = defineProps({
  title:  { type: String, default: '' },
  data:   { type: Array,  required: true },
  height: { type: Number, default: 360 },
})

const option = computed(() => ({
  backgroundColor: 'transparent',
  title: props.title ? {
    text: props.title,
    textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
    top: 8, left: 'center',
  } : undefined,
  tooltip: { ...BASE_TOOLTIP, trigger: 'item', formatter: '{b}：{c}' },
  series: [{
    type: 'funnel',
    top: props.title ? 48 : 20, bottom: 20, left: '15%', width: '70%',
    minSize: '10%', maxSize: '100%',
    sort: 'descending', gap: 3,
    data: props.data.map((d, i) => ({ ...d, itemStyle: { color: COLOR_PALETTE[i % COLOR_PALETTE.length] } })),
    label: { show: true, position: 'inside', color: '#F5F0E6', fontFamily: 'serif', fontSize: 11 },
    emphasis: { label: { fontSize: 13 } },
  }],
}))
</script>
