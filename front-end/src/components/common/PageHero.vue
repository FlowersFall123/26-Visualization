<template>
  <div
    class="relative py-12 px-8 md:px-16 overflow-hidden"
    style="background: linear-gradient(135deg, #2F3437 0%, #1F2326 100%);"
  >
    <!-- 装饰中轴线 -->
    <div class="absolute left-1/2 top-0 bottom-0 w-px opacity-10"
         style="background: linear-gradient(to bottom, transparent, #B08D57, transparent);"
    />
    <!-- 角落装饰 -->
    <div class="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-gold/30" />
    <div class="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/30" />
    <div class="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-gold/30" />
    <div class="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-gold/30" />

    <div class="relative z-10 max-w-4xl">
      <!-- 系列标签 -->
      <div v-if="series" class="mb-3">
        <span class="tag-gold font-mono text-[11px] tracking-widest">{{ series }}</span>
      </div>
      <!-- 主标题 -->
      <h1 class="text-3xl md:text-4xl font-display text-paper tracking-widest mb-2">
        {{ title }}
      </h1>
      <!-- 副标题 -->
      <p v-if="subtitle" class="text-base text-[#C4B89A] font-sans tracking-wider mb-4">
        {{ subtitle }}
      </p>
      <!-- 描述 -->
      <p v-if="description" class="text-sm text-[#9E8E7A] leading-relaxed max-w-2xl">
        {{ description }}
      </p>
      <!-- slot扩展 -->
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  series?: string
  description?: string
}>()
</script>
