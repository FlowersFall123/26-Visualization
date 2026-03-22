<template>
  <MainLayout>
    <!-- Hero -->
    <PageHero
      title="北京四合院"
      subtitle="中华优秀传统文化系列之六 · 中国古代建筑成就"
      series="CHINESE ARCHITECTURAL HERITAGE"
      description="四合院不仅是一种住宅形式，更是中国古代礼序文化、家庭观念、环境智慧与审美追求的集中体现。围合的院落之中，藏着一个民族千年的生活哲学。"
    />

    <div class="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <!-- 数据说明 -->
      <DataNote :text="pageDescriptions.home" />

      <!-- 摘要指标卡片 -->
      <section>
        <h2 class="section-title mb-6">核心数据摘要</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="建筑单元" value="8" unit="类" desc="正房、厢房、倒座、门楼等核心构成" tag="构成" :progress="80" />
          <MetricCard label="功能分区" value="6" unit="层" desc="从街道到正房的空间递进层级" tag="秩序" :progress="60" color="#B08D57" />
          <MetricCard label="成就维度" value="6" unit="维" desc="空间·礼序·环境·审美·家族·文化" tag="综合" :progress="100" color="#5E6B65" />
          <MetricCard label="文化关键词" value="12" unit="个" desc="围合·中轴·礼序·天人合一等" tag="文化" :progress="90" color="#8B6B4A" />
        </div>
      </section>

      <!-- 主内容：3D模型 + 雷达图 -->
      <section class="grid md:grid-cols-2 gap-6">
        <!-- 3D/平面模型 -->
        <div class="card overflow-hidden">
          <div class="px-5 py-4 border-b border-[#D9D2C5]">
            <h3 class="section-title text-base">四合院空间总览</h3>
            <p class="text-xs text-ink-light mt-0.5">点击热点查看建筑单元说明</p>
          </div>
          <SiheyuanModelViewer
            style="height:320px;"
            :active-hotspot="activeHotspot"
            @hotspot-click="onHotspotClick"
          />
          <div v-if="activePartInfo" class="px-5 py-3 border-t border-[#D9D2C5] bg-paper-alt">
            <p class="text-xs font-medium text-ink">{{ activePartInfo.chineseName }}</p>
            <p class="text-xs text-ink-light mt-0.5">{{ activePartInfo.function }}</p>
            <div class="flex gap-1 mt-1 flex-wrap">
              <span v-for="t in activePartInfo.tags" :key="t" class="tag-gold text-[10px]">{{ t }}</span>
            </div>
          </div>
        </div>

        <!-- 六维成就雷达图 -->
        <ChartPanel title="建筑成就六维分析" subtitle="空间组织 / 礼序表达 / 居住舒适 / 私密性 / 审美性 / 文化象征" note="示意性评分，基于建筑史研究与空间逻辑"  >
          <RadarChart
            :indicators="homeRadarIndicators"
            :series="homeRadarData"
            :height="300"
          />
        </ChartPanel>
      </section>

      <!-- 全站导航入口 -->
      <section>
        <h2 class="section-title mb-6">专题研究导航</h2>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          <RouterLink
            v-for="item in navCards"
            :key="item.path"
            :to="item.path"
            class="card p-5 hover:shadow-card-hover transition-shadow duration-200 group block"
          >
            <div class="flex items-center gap-3 mb-2">
              <div class="w-1.5 h-6" :style="{ background: item.color }" />
              <h3 class="font-display text-base text-ink tracking-wide group-hover:text-vermilion transition-colors">{{ item.label }}</h3>
            </div>
            <p class="text-xs text-ink-light leading-relaxed">{{ item.desc }}</p>
          </RouterLink>
        </div>
      </section>

      <!-- 项目导语 -->
      <NarrativePanel
        title="研究主线"
        lead="四合院是中国古代建筑礼序逻辑的民居表达。"
        body="在北京，这种以院落为核心的围合式住宅，将儒家伦理秩序、家族生活方式、北方气候智慧与中国传统审美观念，凝固在一个方正的空间结构之中。正房、厢房、倒座围绕庭院，形成内外有别、尊卑有序的空间体系。这不只是建筑，更是一套完整的生活哲学。"
      />
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import PageHero from '@/components/common/PageHero.vue'
import MetricCard from '@/components/common/MetricCard.vue'
import ChartPanel from '@/components/common/ChartPanel.vue'
import NarrativePanel from '@/components/common/NarrativePanel.vue'
import DataNote from '@/components/common/DataNote.vue'
import SiheyuanModelViewer from '@/components/model/SiheyuanModelViewer.vue'
import RadarChart from '@/components/charts/RadarChart.vue'
import { architectureParts } from '@/data/architectureParts'
import { homeRadarData, homeRadarIndicators } from '@/data/chartConfigs'
import { pageDescriptions } from '@/data/pageDescriptions'

const activeHotspot = ref('')

const activePartInfo = computed(() =>
  activeHotspot.value ? architectureParts.find(p => p.id === activeHotspot.value) : null
)

function onHotspotClick(id: string) {
  activeHotspot.value = activeHotspot.value === id ? '' : id
}

const navCards = [
  { path: '/architecture', label: '建筑构成', desc: '围合结构、空间单元与各部件的功能权重分析', color: '#B08D57' },
  { path: '/spatial',      label: '空间秩序', desc: '中轴礼制、主次关系与私密度动线分析', color: '#8B6B4A' },
  { path: '/climate',      label: '环境智慧', desc: '朝向采光、通风遮阴与四季微气候适应', color: '#5E6B65' },
  { path: '/family',       label: '生活与家族', desc: '家族结构、居住角色与院落生活组织方式', color: '#6E6255' },
  { path: '/aesthetics',   label: '审美与文化', desc: '中轴对称、留白意境与东方审美意涵', color: '#A63A32' },
  { path: '/summary',      label: '综合总结', desc: '四大成就维度综合评估与总结性陈述', color: '#B08D57' },
]
</script>
