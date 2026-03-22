<template>
  <MainLayout>
    <PageHero
      title="生活与家族"
      subtitle="院落生活 · 家族组织 · 礼序日常"
      series="FAMILY AND LIFE"
      description="四合院既是建筑空间，也是家族生活的组织框架。建筑布局深刻影响日常生活秩序，每一个居住角色都在空间中找到自己的位置。"
    />
    <div class="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <DataNote :text="pageDescriptions.family" />
      <div class="flex items-center gap-3">
        <span class="text-xs text-ink-light">分析视角：</span>
        <SegmentControl :options="viewOptions" v-model="activeView" />
      </div>

      <!-- 人物角色 -->
      <section v-if="activeView === 'roles'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="家庭成员与空间关系图" subtitle="角色节点与居住空间的关联网络" note="连线粗细代表关联强度"  >
          <GraphChart :nodes="familyGraphData.nodes" :links="familyGraphData.links" :categories="familyGraphData.categories" :height="400" />
        </ChartPanel>
        <ChartPanel title="角色与空间使用流向" subtitle="各家庭角色对不同空间的使用分布" note="流量宽度代表使用频率"  >
          <SankeyChart :nodes="familySankeyData.nodes" :links="familySankeyData.links" :height="400" />
        </ChartPanel>
      </section>

      <!-- 日常活动 -->
      <section v-if="activeView === 'daily'" class="space-y-6">
        <ChartPanel title="一日生活节奏" subtitle="四合院家庭一日活动时间分布示意"  >
          <div class="overflow-x-auto pb-2">
            <div class="flex items-stretch gap-0 min-w-max">
              <div v-for="(item, i) in dailySchedule" :key="i" class="flex flex-col items-center" style="width:68px;">
                <div class="text-[10px] font-mono text-ink-light mb-1 text-center">{{ item.time }}</div>
                <div class="w-full flex flex-col items-center justify-center p-1 text-center"
                     style="min-height:84px; border:1px solid #D9D2C5;"
                     :style="{ background: i % 2 === 0 ? '#F5F0E6' : '#EAE4D8' }">
                  <p class="text-[10px] text-ink font-sans leading-snug">{{ item.activity }}</p>
                  <p class="text-[9px] text-ink-light mt-1">{{ item.space }}</p>
                </div>
              </div>
            </div>
          </div>
        </ChartPanel>
        <div class="grid md:grid-cols-2 gap-6">
          <ChartPanel title="庭院活动类型分布" subtitle="院落空间承载的生活活动占比"  >
            <RoseChart :data="roseData" :height="320" />
          </ChartPanel>
          <NarrativePanel
            title="院落即生活"
            lead="庭院是四合院家庭生活的精神核心。"
            body="会客、嬉戏、祭祀、劳作、赏花——庭院不只是采光通风的物理空间，更是家族情感与日常记忆的凝聚之所。清晨洒扫庭除，傍晚乘凉闲话，四季更迭，院中总有生活的气息流动。"
          />
        </div>
      </section>

      <!-- 空间特征 -->
      <section v-if="activeView === 'space'" class="grid md:grid-cols-2 gap-6">
        <ChartPanel title="不同角色活动空间特征" subtitle="5个维度对比：长辈·晚辈·客人·家仆" note="所有维度归一化到 0-10 范围"  >
          <ParallelAxisChart
            :roles="parallelFamilyData.roles"
            :data="parallelFamilyData.data"
            :dimensions="parallelFamilyData.dimensions"
            :height="340"
          />
        </ChartPanel>
        <NarrativePanel
          title="礼序即生活"
          lead="在四合院里，住在哪里，就意味着你是谁。"
          body="正房住祖辈，西厢住父母，东厢住长子，倒座给仆役与客人——这种居住分配并非随意，而是将儒家伦理秩序落实到每一间房、每一道门。空间的安排，就是身份的宣示。"
        />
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
import GraphChart from '@/components/charts/GraphChart.vue'
import SankeyChart from '@/components/charts/SankeyChart.vue'
import RoseChart from '@/components/charts/RoseChart.vue'
import ParallelAxisChart from '@/components/charts/ParallelAxisChart.vue'
import {
  roseData, familyGraphData, familySankeyData,
  dailySchedule,
} from '@/data/familyLifeMetrics'
import { parallelFamilyData } from '@/data/parallelFamilyData'
import { pageDescriptions } from '@/data/pageDescriptions'

const activeView = ref('roles')
const viewOptions = [
  { label: '人物角色', value: 'roles' },
  { label: '日常活动', value: 'daily' },
  { label: '空间使用', value: 'space' },
]
</script>
