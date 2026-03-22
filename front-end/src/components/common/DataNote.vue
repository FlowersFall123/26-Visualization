<template>
  <div class="flex items-start gap-2 px-3 py-2 rounded-sm"
       style="background:#EAE4D8; border-left: 2px solid #B08D57;">
    <span class="text-gold text-sm flex-shrink-0 mt-0.5">⚑</span>
    <p class="text-[11px] text-ink-light leading-relaxed my-auto">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ text: string }>()
</script>
