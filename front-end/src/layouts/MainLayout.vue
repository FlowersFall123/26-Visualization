<template>
  <div class="flex min-h-screen bg-paper" :style="{ '--sidebar-width': sidebarOpen ? '224px' : '56px' }">
    <!-- 侧边导航 -->
    <aside
      class="sidebar-shell fixed left-0 top-0 h-full z-40 flex flex-col"
      :class="sidebarOpen ? 'w-56' : 'w-14'"
      style="background:#F0EAD8; border-right:1px solid #D9D2C5; contain: layout style paint; backface-visibility: hidden; transform: translateZ(0);"
      @mouseenter="handleSidebarEnter"
      @mouseleave="handleSidebarLeave"
    >
      <!-- Logo区域 -->
      <div class="flex items-center gap-2 px-3 py-5 border-b border-[#D9D2C5] flex-shrink-0">
        <div class="w-8 h-8 flex-shrink-0 flex items-center justify-center"
             style="background:#A63A32;">
          <span class="text-[#F5F0E6] text-xs font-display">院</span>
        </div>
        <div
          class="sidebar-copy overflow-hidden"
          :class="{ 'sidebar-copy-open': sidebarOpen }"

        >
          <p class="text-xs font-display text-ink leading-tight whitespace-nowrap">北京四合院</p>
          <p class="text-[10px] text-ink-light whitespace-nowrap">中华传统建筑</p>
        </div>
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
            <span
              class="sidebar-label truncate text-xs"
              :class="{ 'sidebar-label-open': sidebarOpen }"

            >
              {{ item.label }}
            </span>
          </button>
        </RouterLink>
      </nav>

      <!-- 分割线 -->
      <div class="h-px bg-[#D9D2C5] my-2" />

    </aside>

    <!-- 主内容区 -->
    <main
      class="flex-1 min-h-screen"
      style="contain: layout style paint; backface-visibility: hidden; transform: translateZ(0); padding-left: 0;"
      :style="{ marginLeft: sidebarOpen ? '224px' : '56px' }"
    >
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { storeToRefs } from 'pinia'

const store = useAppStore()
const { sidebarOpen } = storeToRefs(store)
const { setSidebarOpen } = store

const OPEN_DELAY_MS = 80
const CLOSE_DELAY_MS = 140

let openTimer: ReturnType<typeof setTimeout> | null = null
let closeTimer: ReturnType<typeof setTimeout> | null = null

function clearTimer(timer: ReturnType<typeof setTimeout> | null) {
  if (timer) {
    clearTimeout(timer)
  }
}

function clearAllTimers() {
  clearTimer(openTimer)
  clearTimer(closeTimer)
  openTimer = null
  closeTimer = null
}

function handleSidebarEnter() {
  clearTimer(closeTimer)
  closeTimer = null

  if (sidebarOpen.value) {
    return
  }

  clearTimer(openTimer)
  openTimer = setTimeout(() => {
    setSidebarOpen(true)
    openTimer = null
  }, OPEN_DELAY_MS)
}

function handleSidebarLeave() {
  clearTimer(openTimer)
  openTimer = null
  clearTimer(closeTimer)
  closeTimer = setTimeout(() => {
    setSidebarOpen(false)
    closeTimer = null
  }, CLOSE_DELAY_MS)
}

onBeforeUnmount(() => {
  clearAllTimers()
})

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

.sidebar-shell {
  overflow: hidden;
  will-change: width;
  transition: width 420ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 420ms ease;
}

.sidebar-shell:hover {
  box-shadow: 10px 0 30px rgba(77, 58, 39, 0.08);
}

main {
  will-change: margin-left;
  transition: margin-left 420ms cubic-bezier(0.16, 1, 0.3, 1);
}

.sidebar-copy,
.sidebar-label {
  max-width: 0;
  opacity: 0;
  transform: translateX(-14px) scale(0.98);
  transition:
    max-width 420ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity 220ms ease,
    transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
}

.sidebar-copy-open {
  max-width: 140px;
  opacity: 1;
  transform: translateX(0) scale(1);
  transition-delay: 40ms, 130ms, 40ms;
}

.sidebar-label-open {
  max-width: 96px;
  opacity: 1;
  transform: translateX(0) scale(1);
  transition-delay: 70ms, 160ms, 70ms;
}
</style>
