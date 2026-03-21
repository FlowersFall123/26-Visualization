<template>
  <div class="card section-block">
    <div v-if="title" class="flex items-center gap-3 mb-4">
      <div class="w-0.5 h-5 flex-shrink-0" style="background:#A63A32" />
      <h3 class="section-title">{{ title }}</h3>
    </div>
    <p v-if="lead" class="text-sm text-ink leading-relaxed mb-3 font-medium">{{ lead }}</p>
    <p v-if="body" class="text-sm text-ink-light leading-relaxed">{{ body }}</p>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  lead?: string
  body?: string
}>()
</script>
