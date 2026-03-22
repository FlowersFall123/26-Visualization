<template>
  <MainLayout>
    <PageHero
      title="建筑构成"
      subtitle="围合结构 · 空间单元 · 功能层级"
      series="ARCHITECTURAL COMPOSITION"
      description="四合院由不同功能的建筑单元共同围合成院，以庭院为中心组织居住生活。每一部件既有实用功能，又承载礼制意涵。"
    />
    <div class="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <DataNote :text="pageDescriptions.architecture" />

      <!-- 切换控制 -->
      <div class="flex items-center gap-3">
        <span class="text-xs text-ink-light">视图切换：</span>
        <SegmentControl :options="viewOptions" v-model="activeView" />
      </div>

      <!-- 平面结构视图 -->
      <section v-if="activeView === 'plan'" class="grid md:grid-cols-2 gap-6">
        <div class="card overflow-hidden">
          <div class="px-5 py-4 border-b border-[#D9D2C5]">
            <h3 class="section-title text-base">四合院平面结构</h3>
            <p class="text-xs text-ink-light mt-0.5">点击热点查看部件说明</p>
          </div>
          <SiheyuanModelViewer style="height:300px;" :active-hotspot="activeHotspot" @hotspot-click="onHotspotClick" />
          <div class="px-5 py-3 flex flex-wrap gap-2">
            <button v-for="p in architectureParts" :key="p.id"
              @click="activeHotspot = activeHotspot === p.id ? '' : p.id"
              class="text-xs py-1 px-2.5 border transition-colors font-sans"
              :style="activeHotspot === p.id
                ? 'border-color:#A63A32;color:#A63A32;background:rgba(166,58,50,0.05)'
                : 'border-color:#D9D2C5;color:#6E6255'"
            >{{ p.name }}</button>
          </div>
        </div>

        <div class="space-y-4">
          <div v-if="activePartDetail" class="card p-5 border-l-2" style="border-left-color:#A63A32;">
            <h4 class="font-display text-base text-ink">{{ activePartDetail.chineseName }}</h4>
            <p class="text-xs text-ink-light mt-1 mb-2">{{ activePartDetail.position }}</p>
            <p class="text-sm text-ink leading-relaxed mb-3">{{ activePartDetail.function }}</p>
            <div class="flex flex-wrap gap-1 mb-3">
              <span v-for="t in activePartDetail.tags" :key="t" class="tag-gold text-[10px]">{{ t }}</span>
            </div>
            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <span class="text-xs text-ink-light w-16">礼序地位</span>
                <div class="flex-1 h-1 bg-paper-alt rounded">
                  <div class="h-full rounded" style="background:#A63A32;transition:width 0.5s;" :style="{ width: activePartDetail.importance * 10 + '%' }" />
                </div>
                <span class="text-xs font-mono text-ink-light">{{ activePartDetail.importance }}/10</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-ink-light w-16">私密程度</span>
                <div class="flex-1 h-1 bg-paper-alt rounded">
                  <div class="h-full rounded" style="background:#B08D57;transition:width 0.5s;" :style="{ width: activePartDetail.privacy * 10 + '%' }" />
                </div>
                <span class="text-xs font-mono text-ink-light">{{ activePartDetail.privacy }}/10</span>
              </div>
            </div>
          </div>
          <div v-else class="card p-5 flex items-center justify-center" style="min-height:200px;">
            <p class="text-ink-light text-sm">点击左侧热点或按钮查看部件详情</p>
          </div>

          <NarrativePanel
            title="围合之法"
            lead="四合院以庭院为核，四面建筑围合而成。"
            body="正房居北朝南，地位最尊；厢房分列东西，次第有序；倒座居南朝北，功能最杂。四者共同围合出中央庭院，这既是通风采光的自然空间，也是家族共同生活的精神中心。"
          />
        </div>
      </section>

      <!-- 功能占比视图 -->
      <section v-if="activeView === 'func'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="空间功能占比" subtitle="各建筑单元相对面积权重（示意）" note="数值为相对权重，非实测面积"  >
          <TreemapChart :data="treemapData" :height="320" />
        </ChartPanel>
        <ChartPanel title="各单元功能权重比较" subtitle="礼序地位与功能重要性对比"  >
          <BarChart
            :data="architectureParts.map(p => ({ name: p.name, value: p.importance }))"
            :horizontal="true"
            color="#A63A32"
            :height="320"
          />
        </ChartPanel>
      </section>

      <!-- 部件层级视图 -->
      <section v-if="activeView === 'hier'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="四合院构成层级" subtitle="四层递进结构：总体→分类→构件→功能"  >
          <SunburstChart :data="sunburstData" :height="380" />
        </ChartPanel>
        <ChartPanel title="空间私密度对比" subtitle="各建筑单元私密程度示意评分"  >
          <BarChart
            :data="architectureParts.map(p => ({ name: p.name, value: p.privacy }))"
            :horizontal="true"
            color="#5E6B65"
            :height="320"
          />
        </ChartPanel>
      </section>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import PageHero from '@/components/common/PageHero.vue'
import ChartPanel from '@/components/common/ChartPanel.vue'
import NarrativePanel from '@/components/common/NarrativePanel.vue'
import DataNote from '@/components/common/DataNote.vue'
import SegmentControl from '@/components/common/SegmentControl.vue'
import SiheyuanModelViewer from '@/components/model/SiheyuanModelViewer.vue'
import BarChart from '@/components/charts/BarChart.vue'
import TreemapChart from '@/components/charts/TreemapChart.vue'
import SunburstChart from '@/components/charts/SunburstChart.vue'
import { architectureParts } from '@/data/architectureParts'
import { sunburstData } from '@/data/sunburstData'
import { pageDescriptions } from '@/data/pageDescriptions'

const activeView = ref('plan')
const activeHotspot = ref('zhengfang')

const viewOptions = [
  { label: '平面结构', value: 'plan' },
  { label: '功能占比', value: 'func' },
  { label: '部件层级', value: 'hier' },
]

const activePartDetail = computed(() =>
  activeHotspot.value ? architectureParts.find(p => p.id === activeHotspot.value) : null
)

function onHotspotClick(id: string) {
  activeHotspot.value = activeHotspot.value === id ? '' : id
}

const treemapData = architectureParts.map(p => ({ name: p.name, value: p.area }))
</script>
