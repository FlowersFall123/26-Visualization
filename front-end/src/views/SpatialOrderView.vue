<template>
  <MainLayout>
    <PageHero
      title="空间秩序"
      subtitle="中轴礼制 · 主次有别 · 内外递进"
      series="SPATIAL ORDER"
      description="四合院不是简单地把房屋围起来，而是通过空间分配将礼序文化具体化、可见化。尊卑有序的布局，是儒家伦理在建筑语言中的直接表达。"
    />
    <div class="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <DataNote :text="pageDescriptions.spatial" />

      <div class="flex items-center gap-3">
        <span class="text-xs text-ink-light">分析视角：</span>
        <SegmentControl :options="viewOptions" v-model="activeView" />
      </div>

      <!-- 主次关系 -->
      <section v-if="activeView === 'rank'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="空间等级层级" subtitle="从院门到正房的空间递进漏斗" note="数值为相对通达性权重"  >
          <FunnelChart :data="funnelData" :height="360" />
        </ChartPanel>
        <ChartPanel title="各空间综合评估" subtitle="礼序地位、私密性与开放性的多维比较"  >
          <RadarChart :indicators="spaceRadarIndicators" :series="spaceRadarData" :height="360" />
        </ChartPanel>
      </section>

      <!-- 私密程度 -->
      <section v-if="activeView === 'privacy'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="院落私密度热力图" subtitle="各区域私密程度空间分布（北→南，西→东）" note="颜色越深代表私密度越高"  >
          <HeatmapChart
            :data="privacyHeatmapData"
            :x-labels="privacyXAxis"
            :y-labels="privacyYAxis"
            min-color="#EAE4D8"
            max-color="#A63A32"
            :height="280"
          />
        </ChartPanel>
        <ChartPanel title="空间等级排序" subtitle="各建筑单元礼序地位对比"  >
          <BarChart
            :data="spaceRankData.map(d => ({ name: d.name, value: d.rank }))"
            :horizontal="true"
            color="#8B6B4A"
            :height="280"
          />
        </ChartPanel>
      </section>

      <!-- 动线分析 -->
      <section v-if="activeView === 'flow'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="访问动线桑基图" subtitle="从院门到各空间的路径与通达关系" note="流量宽度代表通达频率"  >
          <SankeyChart
            :nodes="sankeyData.nodes"
            :links="sankeyData.links"
            :height="360"
          />
        </ChartPanel>
        <div class="space-y-4">
          <NarrativePanel
            title="内外有别"
            lead="垂花门是四合院中最重要的礼仪分界。"
            body="进入院门，经过影壁，穿过垂花门，才真正进入家族内院。这一层层的空间递进，不仅是物理上的过渡，更是礼制上的隔断。『大门不出，二门不迈』中的『二门』，正是垂花门。每一道门，都标志着身份的切换与礼制的约束。"
          />
          <NarrativePanel
            title="中轴统摄全局"
            lead="四合院的一切布局，都服从于南北中轴线。"
            body="从大门到正房，中轴线贯穿始终。正房位于中轴线北端最高处，是礼序之顶。庭院对称展开，东西厢房相互映照。这种中轴统摄的格局，是中国传统建筑秩序美的核心表达。"
          />
        </div>
      </section>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import PageHero from '@/components/common/PageHero.vue'
import ChartPanel from '@/components/common/ChartPanel.vue'
import NarrativePanel from '@/components/common/NarrativePanel.vue'
import DataNote from '@/components/common/DataNote.vue'
import SegmentControl from '@/components/common/SegmentControl.vue'
import RadarChart from '@/components/charts/RadarChart.vue'
import BarChart from '@/components/charts/BarChart.vue'
import FunnelChart from '@/components/charts/FunnelChart.vue'
import HeatmapChart from '@/components/charts/HeatmapChart.vue'
import SankeyChart from '@/components/charts/SankeyChart.vue'
import {
  privacyHeatmapData, privacyXAxis, privacyYAxis,
  spaceRadarData, spaceRadarIndicators,
  sankeyData, funnelData, spaceRankData,
} from '@/data/spatialMetrics'
import { pageDescriptions } from '@/data/pageDescriptions'

const activeView = ref('rank')
const viewOptions = [
  { label: '主次关系', value: 'rank' },
  { label: '私密程度', value: 'privacy' },
  { label: '动线分析', value: 'flow' },
]
</script>
