<template>
  <div class="flex min-h-screen bg-paper" :style="{ '--sidebar-width': sidebarOpen ? '224px' : '56px' }">
    <!-- 侧边导航 -->
    <aside
      class="sidebar-shell fixed left-0 top-0 h-full z-40 flex flex-col"
      :class="sidebarOpen ? 'w-56' : 'w-14'"
      style="background:linear-gradient(180deg, #F5F0E6 0%, #F0EAD8 100%); border-right:1px solid #D9D2C5; contain: layout style paint; backface-visibility: hidden; transform: translateZ(0);"
      @mouseenter="handleSidebarEnter"
      @mouseleave="handleSidebarLeave"
    >
      <!-- Logo区域 -->
      <div class="flex items-center gap-2 px-3 py-5 border-b border-[#D9D2C5] flex-shrink-0">
        <div class="w-8 h-8 flex-shrink-0 flex items-center justify-center"
             style="background:linear-gradient(135deg, #A63A32 0%, #8B3A2A 100%);">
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
            <span class="nav-emoji flex-shrink-0" style="width:20px; text-align:center;">{{ item.emoji }}</span>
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
      <div class="h-px bg-gradient-to-r from-transparent via-[#D9D2C5] to-transparent my-2" />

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
import { onBeforeUnmount, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { storeToRefs } from 'pinia'

const store = useAppStore()
const { sidebarOpen } = storeToRefs(store)
const { setSidebarOpen } = store
const route = useRoute()

const OPEN_DELAY_MS = 100
const CLOSE_DELAY_MS = 160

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

// 路由变化时自动关闭侧边栏
watch(() => route.path, () => {
  clearAllTimers()
  setSidebarOpen(false)
})

onBeforeUnmount(() => {
  clearAllTimers()
})

const navItems = [
  { id: 'home',         label: '总　览',     path: '/',             emoji: '⊙' },
  { id: 'dashboard',    label: '成就大屏',   path: '/dashboard',    emoji: '▦' },
  { id: 'architecture', label: '建筑构成',   path: '/architecture', emoji: '◫' },
  { id: 'spatial',      label: '空间秩序',   path: '/spatial',      emoji: '⊞' },
  { id: 'climate',      label: '环境智慧',   path: '/climate',      emoji: '◎' },
  { id: 'family',       label: '生活与家族', path: '/family',       emoji: '◈' },
  { id: 'aesthetics',   label: '审美与文化', path: '/aesthetics',   emoji: '◇' },
  { id: 'summary',      label: '综合总结',   path: '/summary',      emoji: '◆' },
]
</script>

<style scoped>
.nav-emoji {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  line-height: 1;
  transition: transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.nav-link {
  @apply flex items-center gap-3 px-3 py-2.5 text-ink-light font-sans text-sm;
  position: relative;
  overflow: hidden;
  transition: all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.nav-link::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, #A63A32 0%, #8B3A2A 100%);
  transform: scaleY(0);
  transform-origin: center;
  transition: transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.nav-link:hover {
  @apply text-ink;
  background: linear-gradient(90deg, rgba(166,58,50,0.08) 0%, transparent 100%);
}

.nav-link:hover::before {
  transform: scaleY(1);
}

.nav-link:hover .nav-emoji {
  transform: scale(1.15);
}

.nav-link-active {
  @apply flex items-center gap-3 px-3 py-2.5 text-ink font-semibold;
  position: relative;
  background: linear-gradient(90deg, rgba(166,58,50,0.15) 0%, transparent 100%);
  transition: all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.nav-link-active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, #A63A32 0%, #8B3A2A 100%);
  transform: scaleY(1);
  box-shadow: 4px 0 12px rgba(166, 58, 50, 0.3);
}

.nav-link-active .nav-emoji {
  transform: scale(1.2);
}

.sidebar-shell {
  overflow: hidden;
  will-change: width;
  transition: width 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 500ms ease;
}

.sidebar-shell:hover {
  box-shadow: 12px 0 48px rgba(166, 58, 50, 0.15);
}

main {
  will-change: margin-left;
  transition: margin-left 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.sidebar-copy,
.sidebar-label {
  max-width: 0;
  opacity: 0;
  transform: translateX(-18px) scaleX(0.88);
  transition:
    max-width 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94),
    opacity 280ms cubic-bezier(0.34, 1.56, 0.64, 1),
    transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
  transform-origin: left;
}

.sidebar-copy-open {
  max-width: 140px;
  opacity: 1;
  transform: translateX(0) scaleX(1);
  transition-delay: 80ms, 200ms, 80ms;
}

.sidebar-label-open {
  max-width: 96px;
  opacity: 1;
  transform: translateX(0) scaleX(1);
  transition-delay: 120ms, 240ms, 120ms;
}
</style>
