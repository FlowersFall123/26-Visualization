<template>
  <MainLayout>
    <PageHero
      title="审美与文化"
      subtitle="秩序之美 · 留白之道 · 东方意境"
      series="AESTHETICS AND CULTURE"
      description="四合院的美不在夸张展示，而在结构秩序、节制留白与庭院意境所形成的东方审美表达。每一处设计，都是文化基因的物化呈现。"
    />
    <div class="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <DataNote :text="pageDescriptions.aesthetics" />
      <div class="flex items-center gap-3">
        <span class="text-xs text-ink-light">审美维度：</span>
        <SegmentControl :options="viewOptions" v-model="activeView" />
      </div>

      <!-- 秩序与对称 -->
      <section v-if="activeView === 'order'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="审美特征六维分析" subtitle="秩序感·对称性·层次感·含蓄性·围合感·自然融合" note="示意性评分"  >
          <RadarChart :indicators="aestheticRadarIndicators" :series="aestheticRadarData" :height="320" />
        </ChartPanel>
        <ChartPanel title="核心审美元素权重" subtitle="各建筑美学元素重要性评估"  >
          <BarChart :data="aestheticElementsData" :horizontal="true" color="#B08D57" :height="320" />
        </ChartPanel>
      </section>

      <!-- 文化意涵 -->
      <section v-if="activeView === 'culture'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="建筑元素→文化意涵" subtitle="从空间构件到美学价值的映射（桑基图）" note="流量代表影响权重"  >
          <SankeyChart :nodes="aestheticSankeyData.nodes" :links="aestheticSankeyData.links" :height="380" />
        </ChartPanel>
        <div class="space-y-4">
          <NarrativePanel
            title="含蓄之美"
            lead="四合院的美，从不在第一眼就全部呈现。"
            body="高墙之内，影壁遮挡，垂花门半掩——这种层层递进、欲说还休的空间组织，正是中国传统美学『含蓄』原则的最佳诠释。越深入，越美。"
          />
          <NarrativePanel
            title="留白之道"
            lead="庭院的空，是四合院最重要的设计语言。"
            body="建筑围合的中心，不是建筑，而是天空。这片留白，让光与影、风与雨、花与树都成为居住体验的一部分。『计白当黑』，四合院将中国绘画的留白美学，转化成了可以居住的空间哲学。"
          />
        </div>
      </section>

      <!-- 功能与审美平衡 -->
      <section v-if="activeView === 'balance'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="功能性 × 审美性象限分布" subtitle="四象限分析：核心空间·仪式意象·边界辅助·实用支撑" note="气泡大小代表综合重要性"  >
          <QuadrantBubbleChart
            :data="quadrantBubbleData"
            :labels="quadrantLabels"
            :height="420"
          />
        </ChartPanel>
        <div class="space-y-4">
          <NarrativePanel
            title="文化关键词"
            lead="四合院美学的核心词汇。"
          >
            <div class="flex flex-wrap gap-2 mt-2">
              <span
                v-for="kw in keywordBubbleData"
                :key="kw.name"
                class="tag-gold font-sans"
                :style="{ fontSize: Math.max(10, kw.value / 10) + 'px', opacity: 0.6 + kw.value / 250 }"
              >{{ kw.name }}</span>
            </div>
          </NarrativePanel>
          <NarrativePanel
            title="东方审美的物化"
            lead="四合院是东方美学理念在建筑中的完整实践。"
            body="对称而不单调，秩序而不刻板，围合而不压抑，留白而不空洞——四合院以建筑的语言，诠释了中国传统美学中『中和』的最高境界。"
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
import SankeyChart from '@/components/charts/SankeyChart.vue'
import QuadrantBubbleChart from '@/components/charts/QuadrantBubbleChart.vue'
import {
  aestheticRadarData, aestheticRadarIndicators,
  aestheticElementsData, aestheticSankeyData,
  keywordBubbleData,
} from '@/data/aestheticMetrics'
import { quadrantBubbleData, quadrantLabels } from '@/data/quadrantBubbleData'
import { pageDescriptions } from '@/data/pageDescriptions'

const activeView = ref('order')
const viewOptions = [
  { label: '秩序与对称', value: 'order' },
  { label: '文化意涵', value: 'culture' },
  { label: '功能与审美', value: 'balance' },
]
</script>
