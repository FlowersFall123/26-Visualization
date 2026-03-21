import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { dashboardThemes, siheyuanParts } from '@/data/dashboardNarrative'

export const useDashboardStore = defineStore('dashboard', () => {
  // 当前主题
  const activeTheme = ref('composition')
  
  // 当前选中的建筑部件
  const activePart = ref('tingyuan')
  
  // 当前地图阶段
  const activeMapStage = ref('origin')
  
  // 悬停的部件
  const hoveredPart = ref<string | null>(null)
  
  // 获取当前主题信息
  const currentTheme = computed(() => 
    dashboardThemes.find(t => t.id === activeTheme.value)
  )
  
  // 获取当前选中的建筑信息
  const currentPart = computed(() =>
    siheyuanParts.find(p => p.id === activePart.value)
  )
  
  // 设置主题
  const setTheme = (themeId: string) => {
    activeTheme.value = themeId
  }
  
  // 设置当前建筑
  const setPart = (partId: string) => {
    activePart.value = partId
  }
  
  // 设置地图阶段
  const setMapStage = (stage: string) => {
    activeMapStage.value = stage
  }
  
  // 设置悬停部件
  const setHoveredPart = (partId: string | null) => {
    hoveredPart.value = partId
  }
  
  return {
    activeTheme,
    activePart,
    activeMapStage,
    hoveredPart,
    currentTheme,
    currentPart,
    setTheme,
    setPart,
    setMapStage,
    setHoveredPart,
  }
})
