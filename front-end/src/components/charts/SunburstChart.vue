<template>
  <v-chart :option="option" :style="{ height: height + 'px' }" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { SunburstChart } from 'echarts/charts'
import { TooltipComponent, TitleComponent } from 'echarts/components'
import { BASE_TOOLTIP, COLOR_PALETTE } from '@/data/chartConfigs'

use([CanvasRenderer, SunburstChart, TooltipComponent, TitleComponent])

const props = defineProps({
  title:  { type: String, default: '' },
  data:   { type: Object, required: true },
  height: { type: Number, default: 380 },
})

const option = computed(() => {
  if (!props.data || !props.data.children) {
    return { backgroundColor: 'transparent' }
  }

  return {
    backgroundColor: 'transparent',
    title: props.title ? {
      text: props.title,
      textStyle: { color: '#1F2326', fontFamily: '"ZCOOL XiaoWei",serif', fontSize: 14, fontWeight: 'normal' },
      top: 8, left: 'center',
    } : undefined,
    tooltip: {
      ...BASE_TOOLTIP,
      formatter: (p) => {
        if (!p.data) return ''
        const path = p.data.name
        const desc = p.data.desc ? `<br/><span style="font-size:11px;color:#8FA89E;">${p.data.desc}</span>` : ''
        return `${path}${desc}`
      },
    },
    series: [{
      type: 'sunburst',
      data: [props.data],
      center: ['50%', '50%'],
      radius: [0, '85%'],
      sort: undefined,
      emphasis: { focus: 'ancestor' },
      label: {
        color: '#1F2326',
        fontFamily: 'serif',
        fontSize: 11,
        rotate: 'radial',
      },
      levels: [
        // 第1层：四合院（中心）
        {
          r0: 0,
          r: '15%',
          label: { rotate: 0, fontSize: 13, fontWeight: 'bold' },
          itemStyle: { borderColor: '#F5F0E6', borderWidth: 2 },
        },
        // 第2层：主要分类
        {
          r0: '15%',
          r: '40%',
          label: { rotate: 'tangential', fontSize: 11 },
          itemStyle: { borderColor: '#F5F0E6', borderWidth: 1.5 },
        },
        // 第3层：具体构件
        {
          r0: '40%',
          r: '70%',
          label: { rotate: 'tangential', fontSize: 10 },
          itemStyle: { borderColor: '#F5F0E6', borderWidth: 1 },
        },
        // 第4层：功能说明（如果有）
        {
          r0: '70%',
          r: '85%',
          label: { position: 'outside', fontSize: 9, padding: 3 },
          itemStyle: { borderColor: '#F5F0E6', borderWidth: 0.5 },
        },
      ],
      color: [
        '#A63A32', '#B08D57', '#8B6B4A', '#5E6B65',
        '#7A4F3A', '#9B8B6E', '#4A5E58', '#C4956A',
        '#6B4423', '#8FA89E', '#A67C52', '#6B7A6F',
      ],
    }],
  }
})
</script>
