<template>
  <div class="chart-wrapper">
    <!-- 图表头部 -->
    <div class="mb-3">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="text-sm font-display text-ink tracking-wide">{{ title }}</h4>
          <p v-if="subtitle" class="text-xs text-ink-light mt-0.5">{{ subtitle }}</p>
        </div>
        <slot name="controls" />
      </div>
    </div>
    <div class="divider mb-3" />
    <!-- 图表内容 -->
    <slot />
    <!-- 图表注释 -->
    <p v-if="note" class="text-[11px] text-ink-light mt-2 leading-relaxed">{{ note }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  note?: string
}>()
</script>
