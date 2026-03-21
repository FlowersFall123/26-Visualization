<!-- Keyword Bubble Chart -->
<template>
  <div class="keyword-bubble-container">
    <div class="bubble-wrapper">
      <span
        v-for="keyword in keywords"
        :key="keyword.name"
        class="keyword-bubble"
        :style="getBubbleStyle(keyword)"
      >
        {{ keyword.name }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  data: { type: Array, required: true },
  height: { type: Number, default: 300 },
})

const keywords = computed(() => props.data)

const getBubbleStyle = (keyword: any) => {
  const size = Math.max(10, keyword.weight / 10)
  const opacity = 0.5 + keyword.weight / 200
  return {
    fontSize: size + 'px',
    opacity,
  }
}
</script>

<style scoped lang="postcss">
.keyword-bubble-container {
  @apply w-full h-full flex items-center justify-center;
}

.bubble-wrapper {
  @apply flex flex-wrap gap-3 items-center justify-center;
}

.keyword-bubble {
  @apply px-3 py-1 rounded-full border border-[#B08D57];
  @apply text-[#B08D57] font-mono tracking-wider;
  @apply transition-all duration-300 cursor-default;
  
  &:hover {
    @apply border-[#F3EBDD] text-[#F3EBDD] bg-[#B08D57]/10;
  }
}
</style>
