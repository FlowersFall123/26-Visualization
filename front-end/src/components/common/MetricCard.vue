<template>
  <div class="metric-card">
    <div class="flex items-start justify-between">
      <span class="text-xs text-ink-light font-mono tracking-wider uppercase">{{ label }}</span>
      <span v-if="tag" class="tag-gold text-[10px]">{{ tag }}</span>
    </div>
    <div class="flex items-baseline gap-2 mt-1">
      <span class="stat-number">{{ value }}</span>
      <span v-if="unit" class="text-xs text-ink-light">{{ unit }}</span>
    </div>
    <p v-if="desc" class="text-xs text-ink-light leading-relaxed mt-1">{{ desc }}</p>
    <div v-if="progress !== undefined" class="mt-2">
      <div class="h-0.5 bg-paper-alt rounded-full overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-700"
          :style="{ width: progress + '%', background: color || '#A63A32' }"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
  unit?: string
  desc?: string
  tag?: string
  progress?: number
  color?: string
}>()
</script>
