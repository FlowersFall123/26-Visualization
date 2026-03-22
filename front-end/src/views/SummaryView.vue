<template>
  <MainLayout>
    <PageHero
      title="综合总结"
      subtitle="建筑成就 · 文化遗产 · 历史价值"
      series="COMPREHENSIVE SUMMARY"
      description="四合院不是普通民居的简单组合，而是中国古代建筑在空间组织、家庭伦理、环境适应与东方审美层面的综合成就。"
    />
    <div class="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <DataNote :text="pageDescriptions.summary" />

      <!-- 四大成就 -->
      <section>
        <h2 class="section-title mb-6">四大建筑成就维度</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="ach in achievements" :key="ach.id"
               class="card p-5 border-t-2" :style="{ borderTopColor: ach.color }">
            <p class="text-xs font-mono tracking-widest mb-2" :style="{ color: ach.color }">{{ ach.en }}</p>
            <h3 class="font-display text-base text-ink mb-2">{{ ach.title }}</h3>
            <p class="text-xs text-ink-light leading-relaxed">{{ ach.desc }}</p>
            <div class="mt-3 flex items-center gap-2">
              <div class="flex-1 h-1 bg-paper-alt rounded">
                <div class="h-full rounded transition-all duration-700"
                     :style="{ width: ach.score * 10 + '%', background: ach.color }" />
              </div>
              <span class="text-xs font-mono text-ink-light">{{ ach.score }}/10</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 图表区 -->
      <section class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="六维综合成就雷达" subtitle="空间组织/礼序表达/环境适应/审美营造/家庭生活/文化象征" note="综合评估，基于建筑史研究" >
          <RadarChart :indicators="summaryRadarIndicators" :series="summaryRadarSeriesData" :height="320" />
        </ChartPanel>
        <ChartPanel title="各维度综合评分" subtitle="四合院建筑成就多维量化分析" >
          <BarChart :data="summaryBarData" :horizontal="true" color="#A63A32" :height="320" />
        </ChartPanel>
      </section>

      <!-- 结论 -->
      <section class="grid md:grid-cols-3 gap-6">
        <div class="md:col-span-2 space-y-4">
          <NarrativePanel
            title="建筑史的价值"
            lead="四合院是中国古代建筑智慧的民居缩影。"
            body="从汉代庭院式布局到明清成熟四合院，这一形式历经千年演变，最终在北京形成了高度完善的建筑体系。它将礼制秩序、气候适应、家族组织、审美追求融为一体，成为中国传统建筑文化的重要载体。"
          />
          <NarrativePanel
            title="文化的物化"
            lead="四合院是儒家文化最具体的居住表达。"
            body="『天圆地方』的宇宙观、『内外有别』的礼制观、『天人合一』的自然观、『含蓄克制』的美学观——四合院以建筑的方式，将这些抽象的文化理念转化为具体可居的空间体验。"
          />
        </div>
        <div class="space-y-4">
          <div class="card-dark p-6 flex flex-col gap-4">
            <p class="text-xs font-mono tracking-widest text-gold">CONCLUSION</p>
            <h3 class="font-display text-xl text-paper leading-relaxed">围合·秩序·智慧·意境</h3>
            <p class="text-sm text-[#9E8E7A] leading-relaxed">
              四合院以围合为形，以礼序为魂，以智慧为骨，以意境为神。
              它是中国古代建筑在民居层面的最高表达，也是中华文明在居住空间中留下的最深刻印记。
            </p>
            <div class="divider-gold mt-2" />
            <p class="text-xs text-[#6E5E4A] font-mono">中华优秀传统文化系列之六</p>
          </div>
          <div class="card p-5">
            <p class="text-xs text-ink-light mb-3">专题研究回顾</p>
            <div class="space-y-2">
              <RouterLink v-for="item in recapLinks" :key="item.path" :to="item.path"
                class="flex items-center gap-2 text-xs text-ink hover:text-vermilion transition-colors py-1">
                <span class="w-1.5 h-1.5 rounded-full flex-shrink-0" :style="{ background: item.color }" />
                {{ item.label }}
              </RouterLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import PageHero from '@/components/common/PageHero.vue'
import ChartPanel from '@/components/common/ChartPanel.vue'
import NarrativePanel from '@/components/common/NarrativePanel.vue'
import DataNote from '@/components/common/DataNote.vue'
import RadarChart from '@/components/charts/RadarChart.vue'
import BarChart from '@/components/charts/BarChart.vue'
import { summaryRadarIndicators } from '@/data/chartConfigs'
import { pageDescriptions } from '@/data/pageDescriptions'

const summaryRadarSeriesData = [
  { name: '四合院综合', value: [9, 8, 9, 9, 8, 9] },
]

const summaryBarData = [
  { name: '空间组织', value: 9 },
  { name: '礼序表达', value: 8 },
  { name: '环境适应', value: 9 },
  { name: '审美营造', value: 9 },
  { name: '家庭生活', value: 8 },
  { name: '文化象征', value: 9 },
]

const achievements = [
  {
    id: 1, en: 'SPACE', title: '空间组织',
    desc: '以庭院为核心，围合式布局形成完整的空间秩序体系',
    color: '#A63A32', score: 9,
  },
  {
    id: 2, en: 'ORDER', title: '礼序表达',
    desc: '通过空间分配将儒家伦理具体化，主次尊卑一目了然',
    color: '#B08D57', score: 8,
  },
  {
    id: 3, en: 'CLIMATE', title: '环境适应',
    desc: '朝向、围合、深檐等设计精准回应北京气候特征',
    color: '#5E6B65', score: 9,
  },
  {
    id: 4, en: 'CULTURE', title: '文化象征',
    desc: '凝聚中国传统宇宙观、伦理观与审美观的居住载体',
    color: '#8B6B4A', score: 9,
  },
]

const recapLinks = [
  { path: '/architecture', label: '建筑构成 — 围合结构与空间单元', color: '#B08D57' },
  { path: '/spatial',      label: '空间秩序 — 礼制逻辑与主次关系', color: '#8B6B4A' },
  { path: '/climate',      label: '环境智慧 — 气候适应与居住智慧', color: '#5E6B65' },
  { path: '/family',       label: '生活与家族 — 院落生活与家族组织', color: '#6E6255' },
  { path: '/aesthetics',   label: '审美与文化 — 东方美学与文化意涵', color: '#A63A32' },
]
</script>
