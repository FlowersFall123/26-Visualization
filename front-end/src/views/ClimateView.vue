<template>
  <MainLayout>
    <PageHero
      title="环境智慧"
      subtitle="因地制宜 · 气候适应 · 天人合一"
      series="ENVIRONMENTAL WISDOM"
      description="四合院的成熟，不仅在于形式稳定，更在于其长期回应气候环境与生活经验的居住智慧。朝向、围合、屋檐，每一个设计都在回应自然。"
    />
    <div class="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <DataNote :text="pageDescriptions.climate" />

      <div class="flex items-center gap-3">
        <span class="text-xs text-ink-light">分析维度：</span>
        <SegmentControl :options="viewOptions" v-model="activeView" />
      </div>

      <!-- 朝向与采光 -->
      <section v-if="activeView === 'light'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="环境适应六维分析" subtitle="冬季采光 / 夏季遮阴 / 通风 / 挡风 / 过渡空间 / 院落调节" note="示意性评分"  >
          <RadarChart :indicators="climateRadarIndicators" :series="climateRadarData" :height="320" />
        </ChartPanel>
        <ChartPanel title="四季日照体验变化" subtitle="各主要空间全年日照得热量示意折线" note="纵轴为相对日照强度（示意）"  >
          <LineChart
            :x-data="sunlightData.months"
            :series="[
              { name: '中心庭院', data: sunlightData.courtyard, area: true },
              { name: '正房', data: sunlightData.mainRoom, area: false },
              { name: '厢房', data: sunlightData.sideRoom, area: false },
              { name: '倒座房', data: sunlightData.southRoom, area: false },
            ]"
            :height="320"
          />
        </ChartPanel>
      </section>

      <!-- 通风与遮阴 -->
      <section v-if="activeView === 'wind'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="设计策略对居住舒适度的贡献" subtitle="屋檐 / 庭院 / 围合 / 朝向 / 游廊 — 四季对比" note="堆叠高度代表综合舒适度贡献"  >
          <StackedBarChart
            :categories="comfortContribData.seasons"
            :series="[
              { name: '屋檐遮阴', data: comfortContribData.eaves },
              { name: '庭院调节', data: comfortContribData.courtyard },
              { name: '围合挡风', data: comfortContribData.enclosure },
              { name: '朝向优化', data: comfortContribData.orientation },
              { name: '游廊过渡', data: comfortContribData.corridor },
            ]"
            :height="320"
          />
        </ChartPanel>
        <div class="space-y-4">
          <NarrativePanel
            title="深檐遮阳"
            lead="北京四合院的屋檐挑出深远，这是应对夏季暴晒的关键策略。"
            body="夏至时，高悬的太阳角度使深檐可以完全遮蔽正房前廊；而冬至时，低斜的阳光能穿过檐下直射进室内。这一看似简单的设计，精准地回应了北京的季节性日照规律。"
          />
          <NarrativePanel
            title="围合挡风"
            lead="四面围合的建筑布局，天然形成防风屏障。"
            body="北京冬季盛行西北风，四合院四面建筑的围合结构，将院落内部与外部寒风有效隔绝。庭院内形成相对静风区，即便在严冬，晴日里院中仍可享受温暖阳光。"
          />
        </div>
      </section>

      <!-- 季节变化 -->
      <section v-if="activeView === 'season'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="四季空间使用重心变化" subtitle="庭院 / 室内 / 游廊 使用比例季节性变化" note="数值为相对使用强度（示意）"  >
          <StackedBarChart
            :categories="spaceUsageData.seasons"
            :series="[
              { name: '庭院活动', data: spaceUsageData.courtyard },
              { name: '室内居住', data: spaceUsageData.indoor },
              { name: '游廊过渡', data: spaceUsageData.corridor },
            ]"
            :height="300"
          />
        </ChartPanel>
        <ChartPanel title="院落舒适度分布（夏季示意）" subtitle="各区域体感舒适度热力分布" note="颜色越深代表舒适度越高"  >
          <HeatmapChart
            :data="comfortHeatmapData"
            :x-labels="comfortXLabels"
            :y-labels="comfortYLabels"
            min-color="#F5F0E6"
            max-color="#A63A32"
            :height="280"
          />
        </ChartPanel>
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
import LineChart from '@/components/charts/LineChart.vue'
import StackedBarChart from '@/components/charts/StackedBarChart.vue'
import HeatmapChart from '@/components/charts/HeatmapChart.vue'
import {
  climateRadarData, climateRadarIndicators,
  sunlightData, comfortContribData, spaceUsageData,
  comfortHeatmapData, comfortXLabels, comfortYLabels,
} from '@/data/climateMetrics'
import { pageDescriptions } from '@/data/pageDescriptions'

const activeView = ref('light')
const viewOptions = [
  { label: '采光朝向', value: 'light' },
  { label: '通风遮阴', value: 'wind' },
  { label: '季节变化', value: 'season' },
]
</script>
