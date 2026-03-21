<template>
  <div class="flex min-h-screen bg-paper" :style="{ '--sidebar-width': sidebarOpen ? '224px' : '56px' }">
    <!-- 侧边导航 -->
    <aside
      class="fixed left-0 top-0 h-full z-40 flex flex-col"
      :class="sidebarOpen ? 'w-56' : 'w-14'"
      style="background:#F0EAD8; border-right:1px solid #D9D2C5; contain: layout style paint; backface-visibility: hidden; transform: translateZ(0); transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);"
    >
      <!-- Logo区域 -->
      <div class="flex items-center gap-2 px-3 py-5 border-b border-[#D9D2C5] flex-shrink-0">
        <div class="w-8 h-8 flex-shrink-0 flex items-center justify-center"
             style="background:#A63A32;">
          <span class="text-[#F5F0E6] text-xs font-display">院</span>
        </div>
        <Transition name="fade" mode="out-in">
          <div v-if="sidebarOpen" class="overflow-hidden">
            <p class="text-xs font-display text-ink leading-tight">北京四合院</p>
            <p class="text-[10px] text-ink-light">中华传统建筑</p>
          </div>
        </Transition>
      </div>

      <!-- 导航列表 -->
      <nav class="flex-1 py-4 overflow-y-auto">
        <RouterLink
          v-for="item in navItems"
          :key="item.id"
          :to="item.path"
          custom
          v-slot="{ isActive, navigate }"
        >
          <button
            @click="navigate"
            :class="isActive ? 'nav-link-active' : 'nav-link'"
            class="w-full text-left"
            :title="item.label"
          >
            <span class="flex-shrink-0 text-base" style="width:20px; text-align:center;">{{ item.emoji }}</span>
            <span v-if="sidebarOpen" class="truncate text-xs">{{ item.label }}</span>
          </button>
        </RouterLink>
      </nav>

      <!-- 分割线 -->
      <div class="h-px bg-[#D9D2C5] my-2" />

      <!-- 大屏快捷键 -->
      <RouterLink
        to="/dashboard"
        custom
        v-slot="{ isActive, navigate }"
      >
        <button
          @click="navigate"
          :class="isActive ? 'nav-link-active' : 'nav-link'"
          class="w-full text-left mx-2 mb-2 px-2 py-2 rounded-sm border border-[#D9D2C5] hover:border-[#A63A32] transition-colors"
          title="可视化大屏"
        >
          <span class="flex-shrink-0 text-base" style="width:20px; text-align:center;">📊</span>
          <span v-if="sidebarOpen" class="truncate text-xs font-semibold">大屏展示</span>
        </button>
      </RouterLink>

      <!-- 底部折叠按钮 -->
      <button
        @click="toggleSidebar"
        class="flex items-center justify-center py-3 border-t border-[#D9D2C5] text-ink-light hover:text-ink transition-colors flex-shrink-0"
        style="backface-visibility: hidden; transform: translateZ(0);"
      >
        <span class="text-sm transition-transform duration-300" :style="{ transform: sidebarOpen ? 'rotateZ(0deg)' : 'rotateZ(180deg)' }">◀</span>
      </button>
    </aside>

    <!-- 主内容区 -->
    <main
      class="flex-1 min-h-screen"
      style="contain: layout style paint; backface-visibility: hidden; transform: translateZ(0); padding-left: 0;"
      :style="{ marginLeft: sidebarOpen ? '224px' : '56px', transition: 'none' }"
    >
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { storeToRefs } from 'pinia'

const store = useAppStore()
const { sidebarOpen } = storeToRefs(store)
const { toggleSidebar } = store

const navItems = [
  { id: 'home',         label: '总　览',     path: '/',             emoji: '⊙' },
  { id: 'architecture', label: '建筑构成',   path: '/architecture', emoji: '◫' },
  { id: 'spatial',      label: '空间秩序',   path: '/spatial',      emoji: '⊞' },
  { id: 'climate',      label: '环境智慧',   path: '/climate',      emoji: '◎' },
  { id: 'family',       label: '生活与家族', path: '/family',       emoji: '◈' },
  { id: 'aesthetics',   label: '审美与文化', path: '/aesthetics',   emoji: '◇' },
  { id: 'summary',      label: '综合总结',   path: '/summary',      emoji: '◆' },
]
</script>

<style scoped>
.nav-link {
  @apply flex items-center gap-2 px-3 py-2 text-ink-light hover:text-ink hover:bg-[#E9DFCF] transition-colors;
}

.nav-link-active {
  @apply flex items-center gap-2 px-3 py-2 text-ink font-semibold bg-[#E9DFCF] border-l-2 border-[#A63A32];
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
